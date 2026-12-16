import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import { isValidDescription, isValidIntakeResponse, server } from './intakeServer.mjs'

const workload = {
  provider: 'OpenAI',
  model: 'GPT-4.1 mini',
  requests: 40_000,
  inputTokens: 2_000,
  outputTokens: 500,
  task: 'chat',
  quality: 'good',
  cacheShare: 60,
  batchShare: 25,
  inferred: ['inputTokens', 'outputTokens', 'cacheShare', 'batchShare'],
}

test('accepts descriptions within the supported size', () => {
  assert.equal(isValidDescription('A support assistant handles 40k chats.'), true)
  assert.equal(isValidDescription('   '), false)
  assert.equal(isValidDescription('x'.repeat(3001)), false)
})

test('validates multiple lines and exact provider/model pairs', () => {
  assert.equal(isValidIntakeResponse({ lines: [workload, { ...workload, task: 'classification' }] }), true)
  assert.equal(isValidIntakeResponse({ lines: [{ ...workload, provider: 'Together AI' }] }), false)
  assert.equal(isValidIntakeResponse({ lines: [{ ...workload, inferred: ['invented'] }] }), false)
  assert.equal(isValidIntakeResponse({ lines: Array(9).fill(workload) }), false)
})

test('returns a manual-fallback response when no server key is configured', async () => {
  const savedKey = process.env.LLM_API_KEY
  delete process.env.LLM_API_KEY
  server.listen(0, '127.0.0.1')
  await new Promise((resolve) => server.once('listening', resolve))

  try {
    const address = server.address()
    const response = await fetch(`http://127.0.0.1:${address.port}/api/intake`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: 'Support bot with 40k monthly chats' }),
    })
    assert.equal(response.status, 503)
    assert.match((await response.json()).error, /manual workload form/i)
  } finally {
    if (savedKey !== undefined) process.env.LLM_API_KEY = savedKey
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
  }
})
