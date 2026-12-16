# Architecture

```mermaid
flowchart LR
  Visitor --> Intake[Plain-English or Manual Intake]
  Intake --> API[Rate-limited Server Intake API]
  API --> LLM[OpenAI JSON Schema Output]
  LLM --> ServerValidation[Server Schema and Domain Validation]
  ServerValidation --> Review[Review and Edit Structured Lines]
  API -->|failure or disabled| Manual[Manual Workload Form]
  Manual --> Review
  Review --> ClientValidation[Client Schema Validation]
  ClientValidation --> Engine[Deterministic Cost Engine]
  Engine --> Report[Totals, Alternatives, and Lever Chart]
  Report --> Lead[Optional Lead Capture]
  Lead --> Storage[Report and Lead Storage]
  Report --> PublicURL[Public Report URL]
```

## Data flow

Plain-English text is sent to the server-side `/api/intake` endpoint. The server calls OpenAI using strict JSON Schema output, checks provider/model pairs and numeric ranges, and returns one to eight workload lines. Every inferred field is marked and editable. If the key is absent or the call times out or returns invalid data, the manual form remains available and no costs are calculated. The deterministic engine separately calculates model costs and recommendations.

## Stack choice

React and TypeScript run on Vite. A small Node HTTP server owns the LLM key and serves the intake endpoint; Vite proxies `/api` during local development. Local Storage is used for form and demo-report persistence. Production report storage and transactional email still require integrations before launch.

## Cost and latency bounds

Cost calculations run locally and make no paid API calls. Intake accepts at most 3,000 characters, is limited to 10 requests per IP per minute, times out after 15 seconds, and reserves at most $5/day using a persisted $0.01 reservation per call. Missing key, provider failure, timeout, or schema failure falls back to manual entry. The budget counter is single-process; a horizontally scaled deployment should move this reservation to a shared atomic store and set a matching provider-side spend cap.

## Handling 10,000 reports per day

Move report and lead storage to managed Postgres, cache model and price metadata, generate public reports server-side, put calculation behind an idempotent endpoint, run the chart in the browser, and add CDN caching for public report pages. Add queue-backed transactional email and price alerts. Use provider-level rate limits plus per-IP limits, and retain only the minimum necessary lead fields.
