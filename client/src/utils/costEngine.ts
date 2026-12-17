export type QualityRequirement = 'frontier' | 'good' | 'cheapest'
export type TaskType =
  | 'chat'
  | 'classification'
  | 'summarisation'
  | 'code'
  | 'rag'
  | 'agentic'

export type CostInput = {
  provider: string
  model: string
  requests: number
  inputTokens: number
  outputTokens: number
  task: TaskType
  quality: QualityRequirement
  cacheShare: number
  batchShare: number
  routingShare?: number
}

export type InferredField =
  | 'provider'
  | 'model'
  | 'requests'
  | 'inputTokens'
  | 'outputTokens'
  | 'task'
  | 'quality'
  | 'cacheShare'
  | 'batchShare'

export type ExtractedWorkload = CostInput & {
  inferred: InferredField[]
}

export type IntakeResponse = {
  lines: ExtractedWorkload[]
}

export type ModelOption = {
  provider: string
  model: string
  qualityTier: 'frontier' | 'mid' | 'small'
  input: number
  output: number
  cacheRead?: number
  batch: number
  monthlyCost: number
  monthlySavings: number
  tradeOff: string
}

export type LeverSavings = {
  downgrade: number
  caching: number
  batch: number
  routing: number
  committed: number
}

export type CostResult = {
  inputTokenTotal: number
  outputTokenTotal: number
  currentMonthlyCost: number
  currentMonthlyListCost: number
  optimisedMonthlyCost: number
  monthlySavings: number
  annualSavings: number
  recommended: ModelOption
  alternatives: ModelOption[]
  levers: LeverSavings
  reason: string
  leverOrder: string[]
}

export type ModelPrice = {
  provider: string
  model: string
  input: number
  output: number
  cacheRead?: number
  batch: number
  qualityTier: 'frontier' | 'mid' | 'small'
  tradeOff: string
  supportedTasks: TaskType[]
}

export const modelCatalog: ModelPrice[] = [
  { provider: 'OpenAI', model: 'GPT-4.1', input: 2, output: 8, cacheRead: 0.5, batch: 1, qualityTier: 'frontier', tradeOff: 'Strongest general quality; highest list cost.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'OpenAI', model: 'GPT-4.1 mini', input: 0.4, output: 1.6, cacheRead: 0.1, batch: 1, qualityTier: 'mid', tradeOff: 'Best value for structured and conversational workloads.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'OpenAI', model: 'GPT-4.1 nano', input: 0.1, output: 0.4, cacheRead: 0.025, batch: 1, qualityTier: 'small', tradeOff: 'Lowest OpenAI cost; weaker on complex reasoning.', supportedTasks: ['chat', 'classification', 'summarisation', 'rag'] },
  { provider: 'Anthropic', model: 'Claude Opus 4', input: 15, output: 75, cacheRead: 1.5, batch: 0.5, qualityTier: 'frontier', tradeOff: 'Deep reasoning and coding; premium price.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'Anthropic', model: 'Claude Sonnet 4', input: 3, output: 15, cacheRead: 0.3, batch: 0.5, qualityTier: 'mid', tradeOff: 'Balanced quality for code and agents.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'Anthropic', model: 'Claude Haiku 4.5', input: 1, output: 5, cacheRead: 0.1, batch: 0.5, qualityTier: 'small', tradeOff: 'Fast and economical; less suitable for complex agents.', supportedTasks: ['chat', 'classification', 'summarisation', 'rag'] },
  { provider: 'Google', model: 'Gemini 2.5 Pro', input: 1.25, output: 10, cacheRead: 0.125, batch: 0.5, qualityTier: 'frontier', tradeOff: 'Strong long-context quality; higher output cost.', supportedTasks: ['chat', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'Google', model: 'Gemini 2.5 Flash', input: 0.3, output: 2.5, cacheRead: 0.03, batch: 0.5, qualityTier: 'mid', tradeOff: 'Fast and cost-effective for general workloads.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'Google', model: 'Gemini 2.5 Flash-Lite', input: 0.1, output: 0.4, cacheRead: 0.01, batch: 0.5, qualityTier: 'small', tradeOff: 'Low cost for simple, high-volume tasks.', supportedTasks: ['classification', 'summarisation', 'rag'] },
  { provider: 'Mistral', model: 'Mistral Large', input: 2, output: 6, batch: 0.5, qualityTier: 'frontier', tradeOff: 'Frontier European-hosted option; higher output cost.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'Mistral', model: 'Mistral Medium', input: 0.4, output: 2, batch: 0.5, qualityTier: 'mid', tradeOff: 'Good general balance and European hosting.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag'] },
  { provider: 'Mistral', model: 'Ministral 3B', input: 0.04, output: 0.04, batch: 0.5, qualityTier: 'small', tradeOff: 'Very low cost for simple extraction and classification.', supportedTasks: ['classification', 'summarisation', 'rag'] },
  { provider: 'DeepSeek', model: 'DeepSeek V3', input: 0.27, output: 1.1, cacheRead: 0.07, batch: 1, qualityTier: 'frontier', tradeOff: 'Strong coding and reasoning value; regional availability can vary.', supportedTasks: ['chat', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'DeepSeek', model: 'DeepSeek R1', input: 0.55, output: 2.19, cacheRead: 0.14, batch: 1, qualityTier: 'frontier', tradeOff: 'Reasoning-heavy work; slower and more expensive than V3.', supportedTasks: ['chat', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'DeepSeek', model: 'DeepSeek Coder V2 Lite', input: 0.14, output: 0.28, cacheRead: 0.035, batch: 1, qualityTier: 'small', tradeOff: 'Code-focused budget option.', supportedTasks: ['code', 'classification'] },
  { provider: 'Groq', model: 'Llama 3.3 70B', input: 0.59, output: 0.79, batch: 1, qualityTier: 'mid', tradeOff: 'Fast open-weight serving; quality varies by task.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'Groq', model: 'Llama 3.1 8B', input: 0.05, output: 0.08, batch: 1, qualityTier: 'small', tradeOff: 'Lowest-cost open-weight option; weaker complex reasoning.', supportedTasks: ['chat', 'classification', 'summarisation', 'rag'] },
  { provider: 'Together AI', model: 'Llama 3.3 70B', input: 0.88, output: 0.88, batch: 1, qualityTier: 'mid', tradeOff: 'Open-weight alternative with hosted flexibility.', supportedTasks: ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic'] },
  { provider: 'Together AI', model: 'Llama 3.1 8B', input: 0.18, output: 0.18, batch: 1, qualityTier: 'small', tradeOff: 'Budget open-weight model for simple tasks.', supportedTasks: ['chat', 'classification', 'summarisation', 'rag'] },
]

export function calculateMonthlyCost(workload: CostInput): CostResult {
  if (workload.routingShare !== undefined &&
      (!Number.isFinite(workload.routingShare) || workload.routingShare < 0 || workload.routingShare > 1)) {
    throw new Error('Routing share must be between 0 and 1.')
  }
  if (!Number.isFinite(workload.requests) || workload.requests < 0 ||
      !Number.isFinite(workload.inputTokens) || workload.inputTokens < 0 ||
      !Number.isFinite(workload.outputTokens) || workload.outputTokens < 0 ||
      workload.cacheShare < 0 || workload.cacheShare > 100 ||
      workload.batchShare < 0 || workload.batchShare > 100) {
    throw new Error('Please enter valid numbers. Percentages must be between 0 and 100.')
  }

  const current = modelCatalog.find((item) =>
    item.provider === workload.provider && item.model === workload.model,
  )
  if (!current) throw new Error(`Pricing is not available for ${workload.model}.`)
  if (!current.supportedTasks.includes(workload.task)) {
    throw new Error(`${workload.model} is not listed for ${workload.task} workloads.`)
  }

  const tierRank = (tier: ModelPrice['qualityTier']) => tier === 'frontier' ? 3 : tier === 'mid' ? 2 : 1
  const qualityFloor = workload.quality === 'frontier' ? 3 : workload.quality === 'good' ? 2 : 1

  const candidates = modelCatalog
    .filter((item) => item.supportedTasks.includes(workload.task))
    .filter((item) => tierRank(item.qualityTier) >= qualityFloor)
    .sort((a, b) => calculateListCost(workload, a) - calculateListCost(workload, b))

  const alternatives = candidates.slice(0, 3).map((item) => {
    const cost = calculateListCost(workload, item)
    return {
      provider: item.provider,
      model: item.model,
      qualityTier: item.qualityTier,
      input: item.input,
      output: item.output,
      cacheRead: item.cacheRead,
      batch: item.batch,
      monthlyCost: cost,
      monthlySavings: Math.max(0, calculateListCost(workload, current) - cost),
      tradeOff: item.tradeOff,
    }
  })

  const recommended = alternatives[0] ?? {
    provider: current.provider,
    model: current.model,
    qualityTier: current.qualityTier,
    input: current.input,
    output: current.output,
    cacheRead: current.cacheRead,
    batch: current.batch,
    monthlyCost: calculateListCost(workload, current),
    monthlySavings: 0,
    tradeOff: current.tradeOff,
  }

  const recommendedPrice = modelCatalog.find((item) =>
    item.provider === recommended.provider && item.model === recommended.model,
  ) ?? current
  const currentCost = calculateListCost(workload, current)
  const baseAfterDowngrade = calculateListCost(workload, recommendedPrice)
  const downgrade = Math.max(0, currentCost - baseAfterDowngrade)

  const repeatedInputTokens = workload.requests * workload.inputTokens * (workload.cacheShare / 100)
  const caching = recommendedPrice.cacheRead === undefined
    ? 0
    : repeatedInputTokens / 1_000_000 * Math.max(0, recommendedPrice.input - recommendedPrice.cacheRead)

  const batchEligibleCost = (workload.requests * workload.inputTokens / 1_000_000 * recommendedPrice.input +
    workload.requests * workload.outputTokens / 1_000_000 * recommendedPrice.output) *
    (workload.batchShare / 100) * (1 - recommendedPrice.batch)
  const batch = Math.max(0, batchEligibleCost)

  const routingShare = workload.routingShare ?? (workload.task === 'chat' || workload.task === 'rag' ? 0.25 : 0.4)
  const smallModel = modelCatalog
    .filter((item) => item.qualityTier === 'small' && item.supportedTasks.includes(workload.task))
    .sort((a, b) => (a.input + a.output) - (b.input + b.output))[0]
  let routing = 0
  if (smallModel) {
    const remainingCost = baseAfterDowngrade - baseAfterDowngrade * routingShare
    const routedCost = calculateListCost(workload, smallModel) * routingShare
    routing = Math.max(0, baseAfterDowngrade - (remainingCost + routedCost))
  }

  const committed = (baseAfterDowngrade - caching - batch - routing) * 0.20
  const optimisedMonthlyCost = Math.max(0, baseAfterDowngrade - caching - batch - routing - committed)
  const monthlySavings = Math.max(0, currentCost - optimisedMonthlyCost)

  return {
    inputTokenTotal: workload.requests * workload.inputTokens,
    outputTokenTotal: workload.requests * workload.outputTokens,
    currentMonthlyCost: currentCost,
    currentMonthlyListCost: currentCost,
    optimisedMonthlyCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    recommended,
    alternatives,
    levers: {
      downgrade,
      caching,
      batch,
      routing,
      committed,
    },
    reason: `${recommended.model} is the lowest-cost option at the selected quality tier for ${workload.task}.`,
    leverOrder: [
      '1. Choose the cheapest model that meets the quality tier.',
      '2. Apply prompt-caching savings only to the recommended model.',
      '3. Apply batch pricing to eligible traffic, on the post-downgrade cost.',
      '4. Route the assumed easy-request share to a small model.',
      '5. Estimate 20% committed-capacity discount last.',
    ],
  }
}

export function calculateListCost(workload: CostInput, price: ModelPrice): number {
  const inputCost = workload.requests * workload.inputTokens / 1_000_000 * price.input
  const outputCost = workload.requests * workload.outputTokens / 1_000_000 * price.output
  return inputCost + outputCost
}

export function validateWorkload(value: unknown): value is CostInput {
  if (!value || typeof value !== 'object') return false
  const item = value as Record<string, unknown>
  const tasks: TaskType[] = ['chat', 'classification', 'summarisation', 'code', 'rag', 'agentic']
  const qualities: QualityRequirement[] = ['frontier', 'good', 'cheapest']

  return typeof item.provider === 'string'
    && typeof item.model === 'string'
    && typeof item.requests === 'number' && Number.isFinite(item.requests) && item.requests >= 0
    && typeof item.inputTokens === 'number' && Number.isFinite(item.inputTokens) && item.inputTokens >= 0
    && typeof item.outputTokens === 'number' && Number.isFinite(item.outputTokens) && item.outputTokens >= 0
    && typeof item.cacheShare === 'number' && item.cacheShare >= 0 && item.cacheShare <= 100
    && typeof item.batchShare === 'number' && item.batchShare >= 0 && item.batchShare <= 100
    && (item.routingShare === undefined ||
      (typeof item.routingShare === 'number' && Number.isFinite(item.routingShare) &&
        item.routingShare >= 0 && item.routingShare <= 1))
    && tasks.includes(item.task as TaskType)
    && qualities.includes(item.quality as QualityRequirement)
    && modelCatalog.some((model) =>
      model.provider === item.provider && model.model === item.model &&
      model.supportedTasks.includes(item.task as TaskType))
}

export function validateIntakeResponse(value: unknown): value is IntakeResponse {
  if (!value || typeof value !== 'object') return false
  const response = value as Record<string, unknown>
  if (!Array.isArray(response.lines) || response.lines.length === 0 || response.lines.length > 8) {
    return false
  }

  const inferredFields: InferredField[] = [
    'provider', 'model', 'requests', 'inputTokens', 'outputTokens',
    'task', 'quality', 'cacheShare', 'batchShare',
  ]

  return response.lines.every((line) => {
    if (!validateWorkload(line) || !line || typeof line !== 'object') return false
    const extracted = line as Record<string, unknown>
    return Array.isArray(extracted.inferred)
      && extracted.inferred.every((field) => inferredFields.includes(field as InferredField))
  })
}

export function compareModels(workload: CostInput) {
  return calculateMonthlyCost(workload).alternatives
}
