# SpendWise AI

SpendWise AI estimates monthly LLM API costs from workload assumptions, compares models, and illustrates possible savings with deterministic calculations. It is designed for developers and platform or ML engineering teams who need to evaluate LLM usage costs before changing models or providers.

## Demo video

[Watch the demo video on Google Drive](https://drive.google.com/file/d/109Qekxwny3lhTfS8RTgxCVRYfaSaR5eT/view?usp=drive_link)

## Screenshots

![SpendWise AI homepage](screenshots/homepage.png)

![Workload entry form](screenshots/workload.png)

![Cost estimate and recommendations](screenshots/result.png)

## Features

- Enter workload details manually or use optional Gemini-powered plain-English intake.
- Review and edit extracted workload fields before calculating.
- Compare estimated costs and model alternatives using a static pricing catalog.
- Review modeled optimization levers; estimates do not execute provider routing or guarantee savings.
- Workloads and saved demo reports are stored in browser `localStorage`. The current app does not provide server-backed report sharing.

## Installation and local running

Prerequisites: Node.js and npm.

From the repository root, install the client dependencies:

```sh
npm ci --prefix client
```

For AI intake, set `GEMINI_API_KEY` in the environment and start the local API in one terminal. PowerShell example:

```powershell
$env:GEMINI_API_KEY = "your_api_key"
npm run api
```

In a second terminal, start the Vite development server:

```sh
npm run dev
```

Vite proxies `/api` requests to the local Node server on port 3001. Manual entry and cost calculations work without a Gemini key; plain-English intake will be unavailable. To create a production build, run:

```sh
npm run build
```

## Environment variables

- `GEMINI_API_KEY` — optional for manual-only use; required to enable Gemini workload extraction. Keep it server-side and never expose it in frontend code.
- `PORT` or `API_PORT` — optional local API port override; defaults to `3001`, with `PORT` taking precedence.

## Deployment

1. Import the GitHub repository into Vercel and keep the project root set to the repository root.
2. The root `vercel.json` configures `npm ci --prefix client`, `npm --prefix client run build`, and `client/dist` as the output directory.
3. Add `GEMINI_API_KEY` in Vercel Project Settings → Environment Variables if production AI intake is required, then redeploy.

Live deployed application: [https://spend-wise-ai-murex.vercel.app/](https://spend-wise-ai-murex.vercel.app/)

Source repository: [sandhyasoumiya16-rgb/SpendWisw-AI](https://github.com/sandhyasoumiya16-rgb/SpendWisw-AI)

## Decisions

1. **Deterministic browser cost engine instead of AI-generated prices:** calculations are repeatable and do not require an LLM call per report. The modeled savings depend on entered workload values and fixed optimization assumptions; the app does not actually route provider traffic.
2. **Static in-code model catalog instead of live price lookups:** calculations remain available without provider API calls and use a consistent catalog snapshot, but prices can become outdated and require code updates.
3. **Optional Gemini extraction plus manual entry:** natural-language intake can reduce form entry, while schema validation and a manual fallback keep the calculator usable when AI is unavailable. Extraction adds external-service latency and cost, and inferred fields require user review.
4. **Browser `localStorage` instead of a report database:** this avoids a persistence backend for the demo, but saved workloads/reports are browser-specific and the generated report ID is not a server-backed public link.
5. **Static Vercel frontend with a small serverless intake API instead of a full backend:** this keeps deployment and hosting simple for the current workload. The rate-limit and AI-budget state is not globally shared across serverless instances, and the app has no durable report store.
