import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash, randomUUID } from 'node:crypto'
import { rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { isValidDescription, isValidIntakeResponse, server } from './intakeServer.mjs'
import intakeHandler from '../client/api/intake.mjs'
import rootIntakeHandler from '../api/intake.mjs'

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
  assert.equal(isValidIntakeResponse({ lines: [{ ...workload, requests: 1.5 }] }), false)
  assert.equal(isValidIntakeResponse({ lines: [{ ...workload, provider: 'Google', model: 'Gemini 2.5 Pro', task: 'classification' }] }), false)
  assert.equal(isValidIntakeResponse({ lines: [workload], extra: true }), false)
  assert.equal(isValidIntakeResponse({ lines: [{ ...workload, inferred: ['task', 'task'] }] }), false)
  assert.equal(isValidIntakeResponse({ lines: Array(9).fill(workload) }), false)
})

test('returns a manual-fallback response when no server key is configured', async () => {
  const savedKey = process.env.GEMINI_API_KEY
  delete process.env.GEMINI_API_KEY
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
    if (savedKey !== undefined) process.env.GEMINI_API_KEY = savedKey
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
  }
})

test('Vercel handler accepts its parsed request body and reports missing configuration', async () => {
  assert.equal(rootIntakeHandler, intakeHandler)
  const savedKey = process.env.GEMINI_API_KEY
  delete process.env.GEMINI_API_KEY
  const response = {
    statusCode: 0,
    headers: {},
    body: '',
    writeHead(statusCode, headers) {
      this.statusCode = statusCode
      this.headers = headers
    },
    end(body) {
      this.body = body
    },
  }

  try {
    await intakeHandler({
      method: 'POST',
      socket: { remoteAddress: 'vercel-test' },
      body: { description: 'Support bot with 40k monthly chats' },
    }, response)
    assert.equal(response.statusCode, 503)
    assert.match(JSON.parse(response.body).error, /manual workload form/i)
  } finally {
    if (savedKey !== undefined) process.env.GEMINI_API_KEY = savedKey
  }
})

test('Vercel handler uses Gemini structured output', async () => {
  const savedKey = process.env.GEMINI_API_KEY
  const savedFetch = globalThis.fetch
  const apiKey = `vercel-intake-test-${randomUUID()}`
  const geminiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent'
  const budgetName = `budget-${createHash('sha256').update(apiKey).digest('hex').slice(0, 16)}.json`
  const budgetFile = process.env.VERCEL
    ? join(tmpdir(), 'spendwise-ai-intake', budgetName)
    : new URL(`./data/${budgetName}`, import.meta.url)
  let providerRequest
  process.env.GEMINI_API_KEY = apiKey
  globalThis.fetch = async (input, options) => {
    assert.equal(String(input), geminiUrl)
    assert.equal(options.headers['x-goog-api-key'], apiKey)
    providerRequest = JSON.parse(options.body)
    return new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: JSON.stringify({ lines: [workload] }) }] } }],
    }), { status: 200, headers: { 'Content-Type': 'application/json' } })
  }
  const response = {
    statusCode: 0,
    headers: {},
    body: '',
    writeHead(statusCode, headers) {
      this.statusCode = statusCode
      this.headers = headers
    },
    end(body) {
      this.body = body
    },
  }

  try {
    await intakeHandler({
      method: 'POST',
      socket: { remoteAddress: `vercel-gemini-test-${randomUUID()}` },
      body: { description: 'Support bot with 40k monthly chats' },
    }, response)
    assert.equal(response.statusCode, 200)
    assert.deepEqual(JSON.parse(response.body), { lines: [workload] })
    assert.equal(providerRequest.generationConfig.responseMimeType, 'application/json')
    assert.ok(providerRequest.generationConfig.responseJsonSchema)
  } finally {
    globalThis.fetch = savedFetch
    if (savedKey !== undefined) process.env.GEMINI_API_KEY = savedKey
    else delete process.env.GEMINI_API_KEY
    await rm(budgetFile, { force: true })
  }
})

test('uses Gemini structured output and rejects data that violates the workload contract', async () => {
  const savedKey = process.env.GEMINI_API_KEY
  const savedFetch = globalThis.fetch
  const apiKey = `intake-test-${randomUUID()}`
  const geminiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent'
  const budgetFile = new URL(
    `./data/budget-${createHash('sha256').update(apiKey).digest('hex').slice(0, 16)}.json`,
    import.meta.url,
  )
  let providerRequest
  process.env.GEMINI_API_KEY = apiKey
  globalThis.fetch = async (input, options) => {
    if (String(input) !== geminiUrl) {
      return savedFetch(input, options)
    }

    providerRequest = JSON.parse(options.body)
    assert.equal(options.headers['x-goog-api-key'], apiKey)
    const description = providerRequest.contents[0].parts[0].text
    if (description.includes('simulate timeout')) {
      throw new DOMException('Request timed out.', 'TimeoutError')
    }
    const invalidDescription = description.includes('unsupported model')
    const extracted = invalidDescription
      ? {
          lines: [{
            ...workload,
            provider: 'Google',
            model: 'Gemini 2.5 Pro',
            task: 'classification',
          }],
        }
      : { lines: [workload] }
    return new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: JSON.stringify(extracted) }] } }],
    }), { status: 200, headers: { 'Content-Type': 'application/json' } })
  }
  server.listen(0, '127.0.0.1')
  await new Promise((resolve) => server.once('listening', resolve))

  try {
    const address = server.address()
    const request = (description) => savedFetch(`http://127.0.0.1:${address.port}/api/intake`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description }),
    })
    const validResponse = await request('Support bot with 40k monthly chats')
    assert.equal(validResponse.status, 200)
    assert.deepEqual(await validResponse.json(), { lines: [workload] })
    assert.equal(providerRequest.generationConfig.responseMimeType, 'application/json')
    assert.equal(providerRequest.generationConfig.responseJsonSchema.properties.lines.items.properties.requests.type, 'integer')
    assert.equal(providerRequest.systemInstruction.parts[0].text.includes('Never calculate costs'), true)

    const invalidResponse = await request('Use an unsupported model for this task')
    assert.equal(invalidResponse.status, 502)
    assert.match((await invalidResponse.json()).error, /schema/i)

    const timeoutResponse = await request('simulate timeout')
    assert.equal(timeoutResponse.status, 504)
    assert.match((await timeoutResponse.json()).error, /timed out.*manual workload form/i)
  } finally {
    globalThis.fetch = savedFetch
    if (savedKey !== undefined) process.env.GEMINI_API_KEY = savedKey
    else delete process.env.GEMINI_API_KEY
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()))
    await rm(budgetFile, { force: true })
  }
})
