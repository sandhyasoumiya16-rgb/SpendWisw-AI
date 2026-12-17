import { useEffect, useMemo, useState } from 'react'
import {
  calculateMonthlyCost,
  modelCatalog,
  type CostResult,
  type InferredField,
  type QualityRequirement,
  type TaskType,
  validateIntakeResponse,
} from '../utils/costEngine'
import './Optimizer.css'

type Workload = {
  id: number
  provider: string
  model: string
  requests: number
  inputTokens: number
  outputTokens: number
  task: TaskType
  quality: QualityRequirement
  cacheShare: number
  batchShare: number
  inferred: InferredField[]
}

const taskLabels: Record<TaskType, string> = {
  chat: 'Chat',
  classification: 'Classification / Extraction',
  summarisation: 'Summarisation',
  code: 'Code Generation',
  rag: 'RAG / Q&A',
  agentic: 'Agentic / Multi-step',
}

const qualityLabels: Record<QualityRequirement, string> = {
  frontier: 'Must stay frontier',
  good: 'Good enough is fine',
  cheapest: 'Cheapest that works',
}

const providers = ['OpenAI', 'Anthropic', 'Google', 'Mistral', 'DeepSeek', 'Groq', 'Together AI']

const createWorkload = (id: number): Workload => ({
  id,
  provider: 'OpenAI',
  model: 'GPT-4.1',
  requests: 40000,
  inputTokens: 2000,
  outputTokens: 500,
  task: 'chat',
  quality: 'good',
  cacheShare: 20,
  batchShare: 30,
  inferred: [],
})

const storageKey = 'meterline-workloads-v1'

function InferredBadge({ workload, field }: { workload: Workload; field: InferredField }) {
  return workload.inferred.includes(field)
    ? <span className="inferred">AI inferred</span>
    : null
}

function Optimizer() {
  const [workloads, setWorkloads] = useState<Workload[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) as Workload[] : [createWorkload(1)]
    } catch {
      return [createWorkload(1)]
    }
  })
  const [plainEnglish, setPlainEnglish] = useState('')
  const [aiMessage, setAiMessage] = useState('')
  const [aiLoading, setAiLoading] = useState(false)
  const [results, setResults] = useState<CostResult[]>([])
  const [error, setError] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(workloads))
  }, [workloads])

  const updateWorkload = (id: number, field: keyof Workload, value: string | number) => {
    setWorkloads((previous) => previous.map((item) =>
      item.id === id ? { ...item, [field]: value, inferred: item.inferred.filter((name) => name !== field) } : item,
    ))
  }

  const modelsForProvider = (provider: string) =>
    modelCatalog.filter((item) => item.provider === provider).map((item) => item.model)

  const parsePlainEnglish = async () => {
    setError('')
    setAiMessage('')

    const text = plainEnglish.trim()
    if (!text) {
      setError('Describe a workload before reviewing extracted fields.')
      return
    }
    if (text.length > 3000) {
      setError('Please keep the description under 3,000 characters.')
      return
    }

    setAiLoading(true)
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 16_000)

    try {
      const response = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: text }),
        signal: controller.signal,
      })
      const payload: unknown = await response.json().catch(() => null)

      if (!response.ok) {
        const message = payload && typeof payload === 'object' && 'error' in payload
          ? String(payload.error)
          : 'AI intake is unavailable.'
        throw new Error(message)
      }
      if (!validateIntakeResponse(payload)) {
        throw new Error('The AI response did not match the workload format.')
      }

      setWorkloads(payload.lines.map((line, index) => ({
        ...line,
        id: Date.now() + index,
      })))
      setResults([])
      setAiMessage(`AI extracted ${payload.lines.length} workload${payload.lines.length === 1 ? '' : 's'}. Review and edit every field marked “AI inferred” before calculating.`)
    } catch (err) {
      const message = controller.signal.aborted
        ? 'The AI request timed out.'
        : err instanceof Error
          ? err.message
          : 'AI intake failed.'
      setAiMessage(`${message} Your manual workload form is ready; nothing was calculated.`)
    } finally {
      window.clearTimeout(timeout)
      setAiLoading(false)
    }
  }

  const calculateCosts = () => {
    setError('')
    try {
      const calculated = workloads.map((item) => calculateMonthlyCost(item))
      setResults(calculated)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to calculate costs.')
    }
  }

  const totals = useMemo(() => {
    const current = results.reduce((sum, result) => sum + result.currentMonthlyCost, 0)
    const optimised = results.reduce((sum, result) => sum + result.optimisedMonthlyCost, 0)
    const monthly = results.reduce((sum, result) => sum + result.monthlySavings, 0)
    return { current, optimised, monthly, annual: monthly * 12 }
  }, [results])

  const leverChart = useMemo(() => results.length ? [
    { name: 'Downgrade', value: results.reduce((sum, item) => sum + item.levers.downgrade, 0) },
    { name: 'Caching', value: results.reduce((sum, item) => sum + item.levers.caching, 0) },
    { name: 'Batch', value: results.reduce((sum, item) => sum + item.levers.batch, 0) },
    { name: 'Routing', value: results.reduce((sum, item) => sum + item.levers.routing, 0) },
    { name: 'Committed capacity', value: results.reduce((sum, item) => sum + item.levers.committed, 0) },
  ] : [], [results])

  const addWorkload = () => setWorkloads((previous) => [
    ...previous,
    { ...createWorkload(Date.now()), inferred: [] },
  ])

  const saveReport = () => {
    if (!email.trim()) {
      setError('Enter an email to save this report.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    const reportId = crypto.randomUUID()
    const publicReport = { workloads, totals, createdAt: new Date().toISOString() }
    localStorage.setItem(`meterline-report-${reportId}`, JSON.stringify(publicReport))
    localStorage.setItem('meterline-leads', JSON.stringify({ email, company, reportId }))
    setError('')
    setAiMessage(`Report saved. Public demo link: ${window.location.origin}${window.location.pathname}?report=${reportId}`)
  }

  return (
    <div className="optimizer-page">
      <main className="optimizer-container">
        <header className="hero">
          <span className="eyebrow">LLM cost intelligence</span>
          <h1>Cut your AI bill without guessing.</h1>
          <p>Model, volume, and quality-aware savings recommendations for modern LLM workloads.</p>
        </header>

        <section className="intake-panel">
          <div className="intake-heading">
            <div>
              <span className="step">1</span>
              <h2>Describe your workload</h2>
            </div>
            <span className="privacy">No login required</span>
          </div>
          <label htmlFor="plain-english">Plain-English intake</label>
          <textarea
            id="plain-english"
            maxLength={3000}
            value={plainEnglish}
            onChange={(event) => setPlainEnglish(event.target.value)}
            placeholder={'e.g. We run a support bot on GPT-4.1, about 40k chats a month, with long system prompts.'}
          />
          <div className="intake-actions">
            <button className="secondary-btn" type="button" onClick={parsePlainEnglish} disabled={aiLoading}>
              {aiLoading ? 'Reviewing description...' : 'Extract workload'}
            </button>
            <span>{plainEnglish.length}/3000</span>
          </div>
          {aiMessage && <p className="ai-message" role="status">{aiMessage}</p>}
        </section>

        {workloads.map((workload, index) => (
          <section className="workload-card" key={workload.id}>
            <div className="workload-header">
              <div>
                <span className="step">2</span>
                <h2>Workload {index + 1}</h2>
              </div>
              {workloads.length > 1 && (
                <button type="button" className="remove-btn" onClick={() => setWorkloads((items) => items.filter((item) => item.id !== workload.id))}>
                  Remove
                </button>
              )}
            </div>
            <div className="form-grid">
              <label>Provider<select value={workload.provider} onChange={(event) => {
                const provider = event.target.value
                setWorkloads((items) => items.map((item) => item.id === workload.id
                  ? { ...item, provider, model: modelsForProvider(provider)[0], inferred: item.inferred.filter((name) => name !== 'provider') }
                  : item))
              }}>{providers.map((provider) => <option key={provider}>{provider}</option>)}</select><InferredBadge workload={workload} field="provider" /></label>
              <label>Model<select value={workload.model} onChange={(event) => updateWorkload(workload.id, 'model', event.target.value)}>
                {modelsForProvider(workload.provider).map((model) => <option key={model}>{model}</option>)}
              </select><InferredBadge workload={workload} field="model" /></label>
              <label>Monthly requests<input type="number" min="1" value={workload.requests} onChange={(event) => updateWorkload(workload.id, 'requests', Number(event.target.value))} /><InferredBadge workload={workload} field="requests" /></label>
              <label>Average input tokens<input type="number" min="0" value={workload.inputTokens} onChange={(event) => updateWorkload(workload.id, 'inputTokens', Number(event.target.value))} /><InferredBadge workload={workload} field="inputTokens" /></label>
              <label>Average output tokens<input type="number" min="0" value={workload.outputTokens} onChange={(event) => updateWorkload(workload.id, 'outputTokens', Number(event.target.value))} /><InferredBadge workload={workload} field="outputTokens" /></label>
              <label>Task<select value={workload.task} onChange={(event) => updateWorkload(workload.id, 'task', event.target.value)}>
                {(Object.keys(taskLabels) as TaskType[]).map((task) => <option value={task} key={task}>{taskLabels[task]}</option>)}
              </select><InferredBadge workload={workload} field="task" /></label>
              <label>Quality requirement<select value={workload.quality} onChange={(event) => updateWorkload(workload.id, 'quality', event.target.value)}>
                {(Object.keys(qualityLabels) as QualityRequirement[]).map((quality) => <option value={quality} key={quality}>{qualityLabels[quality]}</option>)}
              </select><InferredBadge workload={workload} field="quality" /></label>
              <label>Repeated input prefix (%)<input type="number" min="0" max="100" value={workload.cacheShare} onChange={(event) => updateWorkload(workload.id, 'cacheShare', Number(event.target.value))} /><InferredBadge workload={workload} field="cacheShare" /></label>
              <label>Traffic that can wait 24 hours (%)<input type="number" min="0" max="100" value={workload.batchShare} onChange={(event) => updateWorkload(workload.id, 'batchShare', Number(event.target.value))} /><InferredBadge workload={workload} field="batchShare" /></label>
            </div>
          </section>
        ))}

        <div className="form-actions">
          <button type="button" className="secondary-btn" onClick={addWorkload}>+ Add workload</button>
          <button type="button" className="primary-btn" onClick={calculateCosts}>Calculate savings</button>
        </div>
        {error && <p className="error" role="alert">{error}</p>}

        {results.length > 0 && (
          <section className="results" aria-live="polite">
            <div className="results-heading">
              <div>
                <span className="step">3</span>
                <h2>Your optimisation report</h2>
              </div>
              <span className="verified">Deterministic estimate</span>
            </div>
            <div className="metrics-grid">
              <article><span>Current monthly spend</span><strong>${totals.current.toFixed(2)}</strong></article>
              <article><span>Optimised monthly spend</span><strong>${totals.optimised.toFixed(2)}</strong></article>
              <article className="accent"><span>Estimated annual savings</span><strong>${totals.annual.toFixed(2)}</strong></article>
            </div>

            {results.map((result, index) => (
              <article className="line-result" key={workloads[index].id}>
                <div className="line-summary">
                  <div><span>Workload {index + 1}</span><strong>{workloads[index].model} → {result.recommended.model}</strong></div>
                  <strong className="saving">${result.monthlySavings.toFixed(2)} / mo saved</strong>
                </div>
                <p>{result.reason}</p>
                <div className="options">
                  {result.alternatives.map((option) => (
                    <article key={`${option.provider}-${option.model}`}>
                      <span>{option.provider}</span>
                      <h3>{option.model}</h3>
                      <strong>${option.monthlyCost.toFixed(2)} / mo</strong>
                      <small>{option.qualityTier} tier</small>
                      <p>{option.tradeOff}</p>
                    </article>
                  ))}
                </div>
              </article>
            ))}

            <article className="chart-card">
              <h3>Savings by lever (applied in order)</h3>
              <div className="lever-chart" role="img" aria-label="Estimated savings by optimization lever">
                {leverChart.map((lever) => {
                  const largestSaving = Math.max(...leverChart.map((item) => item.value), 1)
                  const percentage = Math.max(lever.value > 0 ? 2 : 0, (lever.value / largestSaving) * 100)
                  return (
                    <div className="lever-row" key={lever.name}>
                      <span className="lever-label">{lever.name}</span>
                      <span className="lever-track">
                        <span className="lever-fill" style={{ width: `${percentage}%` }} />
                      </span>
                      <strong>${lever.value.toFixed(2)}</strong>
                    </div>
                  )
                })}
              </div>
            </article>

            {totals.monthly > 1000 ? (
              <aside className="meterline-cta"><div><span>METERLINE COMMITTED CAPACITY</span><h3>Capture more with 20% off list price.</h3><p>Committed capacity is estimated last; the 20% assumption is included in this report.</p></div></aside>
            ) : totals.monthly < 50 ? (
              <aside className="small-savings"><h3>Your setup may already be efficient.</h3><p>We found under $50 in monthly savings. No inflated estimate—join price-drop alerts instead.</p></aside>
            ) : null}

            <section className="lead-card">
              <div><span className="step">4</span><h2>{totals.monthly >= 1000 ? 'Talk to Meterline' : 'Save this report'}</h2></div>
              <div className="lead-grid">
                <label>Email*<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" /></label>
                <label>Company<input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="Company name" /></label>
                <button type="button" className="primary-btn" onClick={saveReport}>Save report</button>
              </div>
            </section>
          </section>
        )}
      </main>
    </div>
  )
}

export default Optimizer
