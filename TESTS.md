# Automated Tests

## Run the tests

From the repository root:

```sh
npm test
```

This runs the client Vitest suite and then the server Node.js test suite. To run either suite separately:

```sh
npm test --prefix client
node --test server/intakeServer.test.mjs
```

## Test inventory

There are **24 test cases** across the two test files: **14 cost calculation tests** and **10 intake/AI validation and server behavior tests**. This meets the requested minimum of 8 total tests, including 5 cost calculation tests and 2 AI output validation tests.

| Test file | Test case | Run command |
|---|---|---|
| `client/src/utils/costEngine.test.ts` | calculates current list cost from input and output tokens | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | recommends a cheaper model for a good-enough workload | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | ranks eligible models by the workload token mix, not unit-price sums | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | keeps frontier quality on a frontier model | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | does not double-count caching after a model downgrade | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | returns honest zero savings for a very cheap already-efficient setup | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | does not offer negative savings | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | calculates annual savings as 12 times monthly savings | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | applies batch savings only to the selected batch share | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | does not stack cache and batch discounts on the same input tokens | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | does not invent cache savings for models without a published cache price | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | rejects a current model that does not support the selected task | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | rejects routing shares outside the documented 0-to-1 range | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | uses the selected provider price when providers serve the same model name | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | accepts a complete valid workload | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | rejects invalid percentages and unknown models | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | accepts multiple extracted lines with inferred fields | `npm test --prefix client` |
| `client/src/utils/costEngine.test.ts` | rejects empty or invalid structured intake output | `npm test --prefix client` |
| `server/intakeServer.test.mjs` | accepts descriptions within the supported size | `node --test server/intakeServer.test.mjs` |
| `server/intakeServer.test.mjs` | validates multiple lines and exact provider/model pairs | `node --test server/intakeServer.test.mjs` |
| `server/intakeServer.test.mjs` | returns a manual-fallback response when no server key is configured | `node --test server/intakeServer.test.mjs` |
| `server/intakeServer.test.mjs` | Vercel handler accepts its parsed request body and reports missing configuration | `node --test server/intakeServer.test.mjs` |
| `server/intakeServer.test.mjs` | Vercel handler uses Gemini structured output | `node --test server/intakeServer.test.mjs` |
| `server/intakeServer.test.mjs` | uses Gemini structured output and rejects data that violates the workload contract | `node --test server/intakeServer.test.mjs` |

## Latest run

The root `npm test` command was run after investigating and fixing the server failures:

- Client: **18 passed**.
- Server: **6 passed**.
- Overall: **24 passed, 0 failed**.
