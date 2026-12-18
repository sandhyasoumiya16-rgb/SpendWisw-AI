# System Architecture

This document describes the implemented application and separates it from the work needed for higher-volume, persistent report delivery.

## Current system

```mermaid
flowchart TD
  User --> Web["React + TypeScript client<br/>Vite build / Vercel static hosting"]
  Web --> Manual["Manual workload entry"]
  Web -->|optional description| Intake["POST /api/intake"]
  Intake --> Vercel["Vercel API route<br/>api/intake.mjs"]
  Vercel --> Handler["client/server/intakeHandler.mjs<br/>limits + schema/domain validation"]
  Handler -->|server-side API key| Gemini["Google Gemini<br/>structured workload extraction"]
  Gemini --> Handler
  Handler -->|editable extracted lines| Web
  Manual --> Engine["Browser cost engine<br/>static modelCatalog"]
  Web --> Engine
  Engine --> Results["Costs, alternatives,<br/>savings and lever chart"]
  Results -->|workloads, saved report and lead details| Local["Browser localStorage"]
  Results -. "generates ID URL only;<br/>not backed by a public report API" .-> DemoLink["Demo link"]

  subgraph LocalDevelopment["Local development"]
    Vite["Vite dev server"] -->|/api proxy| Node["server/intakeServer.mjs<br/>Node HTTP server"]
    Node -->|optional description| Gemini
  end
```

## Plain-English data flow

The browser serves the Home and Optimizer pages. A user can enter workload values manually or choose optional plain-English intake. For AI intake, the client sends the description to `/api/intake`; the Vercel route delegates to the shared handler, which applies request limits, calls Gemini using the server-side `GEMINI_API_KEY`, and validates the returned JSON and provider/model/task combinations. The client presents extracted fields for review and editing. Failure leaves manual entry available.

When the user calculates, TypeScript code in `client/src/utils/costEngine.ts` uses the in-code model catalog to calculate costs and recommendations in the browser. Cost calculation does not call an LLM. Workloads, and reports/contact details when saved, are written to browser `localStorage`. The save flow also displays a URL with a report ID, but there is no server-side report store or route that retrieves a report by that ID; it is not a reliable public sharing feature.

In local development, Vite proxies `/api` to the Node HTTP server on port 3001. At the repository root, `api/intake.mjs` re-exports the client API handler for Vercel deployments; the client API entry also delegates to the same intake handler.

## Technology choices

- **React and TypeScript** provide the interactive workload form, typed catalog/calculation code, and results interface. React Router's hash routing works with static hosting.
- **Vite** runs the client development server, proxies the local API, and builds static assets for Vercel.
- **Browser-side deterministic calculation** keeps report math repeatable and avoids a backend or paid AI call for every calculation. The catalog is static code, not a live pricing feed.
- **Node.js ES modules and Vercel functions** keep the Gemini credential on the server side and isolate the optional intake API from the static frontend. The local Node HTTP server exercises the same general intake behavior during development.
- **Gemini structured output** is used only to turn a description into editable workload fields; it does not calculate costs or select savings recommendations.

The implementation has no Express application, report database, authentication system, shared cache, job queue, or server-side calculation endpoint. Report and lead persistence is browser-local.

## Bounded LLM cost and latency

The intake handler accepts descriptions of at most 3,000 characters, rejects request bodies larger than 12,000 bytes, requests at most 2,000 output tokens, and aborts the Gemini request after 15 seconds. The client has a 16-second timeout. The handler also applies a 10-requests-per-minute IP counter and reserves $0.01 per request against a $5 daily budget. That is a nominal maximum of 500 reservations per budget state per day, not a guaranteed provider bill.

These are application-side safeguards, not global production limits: the rate counter and budget queue are process-local, and Vercel stores budget files under instance-local temporary storage that may reset. Multiple instances do not share an atomic cap. The Gemini intake model has no price in the cost catalog, so the reservation is not a verified per-call cost. Cost calculations in the browser make no LLM calls; no production load or latency benchmark is claimed here.

## Path to 10,000 reports per day

Ten thousand reports per day averages about 0.12 reports per second if evenly distributed, but real peak traffic and concurrency must be measured. Today, manual calculations run in each visitor's browser, so report volume does not translate directly into 10,000 server calculation requests. The current demo cannot reliably persist or serve that many shared reports.

To support 10,000 saved reports per day:

1. Continue serving the compiled client as cacheable static assets through the hosting CDN; keep user-specific reports and contact data out of shared caches.
2. Add a validated, idempotent report API and durable managed database with indexes, retention/deletion rules, and appropriately protected or expiring share links. Replace browser-only persistence before promising cross-device report access.
3. Move rate limiting and AI budget reservations to a shared atomic service. Set a global quota based on verified Gemini pricing and the business's spend limit; keep manual intake available during quota exhaustion or provider failure.
4. If AI intake volume or provider concurrency becomes a bottleneck, cap it separately from report calculations and use backpressure or a queue for work that can be asynchronous. Add a queue-backed email service only if report delivery or alerts are implemented.
5. Load-test expected peak traffic and database/API paths; monitor latency, errors, queue depth, and spend before claiming the target is met.

These are scale recommendations, not capabilities currently deployed or tested.
