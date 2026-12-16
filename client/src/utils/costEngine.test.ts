import { describe, expect, it } from 'vitest'
import {
  calculateMonthlyCost,
  validateIntakeResponse,
  validateWorkload,
  type CostInput,
} from './costEngine'

const base: CostInput = {
  provider: 'OpenAI',
  model: 'GPT-4.1',
  requests: 10000,
  inputTokens: 2000,
  outputTokens: 500,
  task: 'chat',
  quality: 'good',
  cacheShare: 20,
  batchShare: 30,
}

describe('cost engine', () => {
  it('calculates current list cost from input and output tokens', () => {
    const result = calculateMonthlyCost(base)
    expect(result.currentMonthlyCost).toBeCloseTo(80, 6)
  })

  it('recommends a cheaper model for a good-enough workload', () => {
    const result = calculateMonthlyCost(base)
    expect(result.recommended.monthlyCost).toBeLessThan(result.currentMonthlyCost)
  })

  it('keeps frontier quality on a frontier model', () => {
    const result = calculateMonthlyCost({ ...base, quality: 'frontier' })
    expect(result.recommended.qualityTier).toBe('frontier')
  })

  it('does not double-count caching after a model downgrade', () => {
    const result = calculateMonthlyCost({ ...base, cacheShare: 100, batchShare: 100 })
    expect(result.levers.caching).toBeGreaterThanOrEqual(0)
    expect(result.levers.caching).toBeLessThan(result.levers.downgrade)
    expect(result.optimisedMonthlyCost).toBeLessThan(result.currentMonthlyCost)
  })

  it('returns honest zero savings for a very cheap already-efficient setup', () => {
    const result = calculateMonthlyCost({
      ...base,
      provider: 'Mistral',
      model: 'Ministral 3B',
      requests: 100,
      inputTokens: 100,
      outputTokens: 50,
      quality: 'cheapest',
    })
    expect(result.monthlySavings).toBeGreaterThanOrEqual(0)
  })

  it('does not offer negative savings', () => {
    const result = calculateMonthlyCost({ ...base, quality: 'frontier', cacheShare: 0, batchShare: 0 })
    expect(result.monthlySavings).toBeGreaterThanOrEqual(0)
  })

  it('calculates annual savings as 12 times monthly savings', () => {
    const result = calculateMonthlyCost(base)
    expect(result.annualSavings).toBeCloseTo(result.monthlySavings * 12, 6)
  })

  it('applies batch savings only to the selected batch share', () => {
    const anthropic = { ...base, provider: 'Anthropic', model: 'Claude Opus 4', task: 'classification' as const, quality: 'frontier' as const }
    const none = calculateMonthlyCost({ ...anthropic, batchShare: 0 })
    const full = calculateMonthlyCost({ ...anthropic, batchShare: 100 })
    expect(full.levers.batch).toBeGreaterThan(none.levers.batch)
  })

  it('uses the selected provider price when providers serve the same model name', () => {
    const workload = {
      ...base,
      provider: 'Together AI',
      model: 'Llama 3.3 70B',
      requests: 1000,
      inputTokens: 1000,
      outputTokens: 1000,
      quality: 'frontier' as const,
      cacheShare: 0,
      batchShare: 0,
    }

    expect(calculateMonthlyCost(workload).currentMonthlyCost).toBeCloseTo(1.76, 8)
  })
})

describe('LLM output validation', () => {
  it('accepts a complete valid workload', () => {
    expect(validateWorkload(base)).toBe(true)
  })

  it('rejects invalid percentages and unknown models', () => {
    expect(validateWorkload({ ...base, cacheShare: 101 })).toBe(false)
    expect(validateWorkload({ ...base, model: 'Unknown Model' })).toBe(false)
  })

  it('accepts multiple extracted lines with inferred fields', () => {
    const line = { ...base, inferred: ['requests', 'task'] }
    expect(validateIntakeResponse({ lines: [line, line] })).toBe(true)
  })

  it('rejects empty or invalid structured intake output', () => {
    expect(validateIntakeResponse({ lines: [] })).toBe(false)
    expect(validateIntakeResponse({ lines: [{ ...base, inferred: ['notAField'] }] })).toBe(false)
    expect(validateIntakeResponse({ lines: [{ ...base, provider: 'OpenAI', model: 'missing', inferred: [] }] })).toBe(false)
  })
})
