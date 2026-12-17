# SpendWise AI

SpendWise AI is an LLM workload cost optimizer for engineers and founders who want to understand whether cheaper models, caching, batching, routing, or committed capacity can reduce an API bill. It turns workload inputs into deterministic, explainable monthly and annual savings estimates.

The interface supports multiple workload lines, six or more model providers, plain-English intake with review and inferred-field markers, model comparisons, savings-lever visualization, and report-save flows. Screenshots and demo video: add before final submission.

## Quick start

```bash
npm install --prefix client
```

Configure the server-only LLM key in the API terminal:

```powershell
$env:GEMINI_API_KEY="your Gemini API key"
npm run api
```

In another terminal, run the web app:

```bash
npm run dev
```

Open the Vite URL printed in the terminal. The intake API listens on port `3001` and Vite proxies `/api` to it. Without `GEMINI_API_KEY`, AI extraction reports that it is unavailable and the manual workload form remains usable.

```bash
npm test
npm run lint
npm run typecheck
npm run build
npm run dev
```

## Vercel deployment

The Vercel API function is available at `/api/intake`. The deployment config supports the repository root, and `client/api/intake.mjs` supports deployments configured with `client` as the Root Directory. Set `GEMINI_API_KEY` in the Vercel project's Environment Variables for every environment where extraction should work, then redeploy. The key must never be added to client code or a `VITE_*` variable.

Without that key, the site still supports manual workload entry; plain-English extraction returns a configuration message instead of calculating or silently fabricating results. The local Vite proxy continues to forward `/api` to the local intake server.

Environment variables: `GEMINI_API_KEY` is optional for manual-only usage and must be set only in the API server environment. Never expose it through `VITE_*` variables or client code. `API_PORT` optionally changes the API server port (default `3001`).

## Decisions

1. **React and TypeScript:** they provide typed components and fast iteration for a one-week product build.
2. **Deterministic cost code:** model math stays outside the LLM boundary so estimates are reproducible and auditable.
3. **Local fallback intake:** the app remains useful if an LLM provider is unavailable.
4. **Local persistence:** form state survives reloads without creating a premature authentication or database dependency.
5. **Explicit lever order:** costs are calculated once from the selected model, caching, batch, routing, and capacity assumptions to avoid double counting.

Deployed URL: add the final public deployment URL before submission.
