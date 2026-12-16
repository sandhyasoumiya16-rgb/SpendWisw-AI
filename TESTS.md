# Automated Tests

Run every test with `npm test` from the repository root.

| File | Coverage | Run |
|---|---|---|
| `client/src/utils/costEngine.test.ts` | Input/output token cost calculation | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Cheaper recommendation selection | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Frontier-quality protection | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Non-double-counted caching and downgrade levers | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Honest zero/low-saving behavior | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Non-negative monthly savings | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Annualized savings calculation | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Batch-share contribution | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Valid structured workload acceptance | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Invalid percentage and unknown-model rejection | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | Multiple-line intake schema validation | `npm test --prefix client` |
| `server/intakeServer.test.mjs` | Description length and content checks | `node --test server/intakeServer.test.mjs` |
| `server/intakeServer.test.mjs` | Multiple-line output, provider/model, and inferred-field validation | `node --test server/intakeServer.test.mjs` |
| `server/intakeServer.test.mjs` | Clear manual fallback when the server key is missing | `node --test server/intakeServer.test.mjs` |
