# Pricing sources

**Official source URLs checked:** 2026-12-18.

## Scope and units

The model rates below reproduce the static values in [`modelCatalog`](./client/src/utils/costEngine.ts). The application uses `input`, `output`, and optional `cacheRead` as USD per 1 million tokens. They are code values, not a live price feed or a guarantee of current provider prices. The linked provider pages were checked for official ownership and reachability on the date above; where noted, they no longer verify a particular legacy catalog rate.

`batch` is the fraction of list price paid for eligible traffic in the application: `0.5` means 50% paid, and `1` means 100% paid (no batch discount modeled). The table reports the code behavior, not a claim about a provider's available batch discount.

## Catalog values from code

| Provider / model | Input (USD / 1M tokens) | Output (USD / 1M tokens) | Cache read (USD / 1M tokens) | Batch fraction paid in code |
| --- | ---: | ---: | ---: | ---: |
| OpenAI GPT-4.1 | $2.00 | $8.00 | $0.50 | 1 (100%; no discount modeled) |
| OpenAI GPT-4.1 mini | $0.40 | $1.60 | $0.10 | 1 (100%; no discount modeled) |
| OpenAI GPT-4.1 nano | $0.10 | $0.40 | $0.025 | 1 (100%; no discount modeled) |
| Anthropic Claude Opus 4 | $15.00 | $75.00 | $1.50 | 0.5 (50%) |
| Anthropic Claude Sonnet 4 | $3.00 | $15.00 | $0.30 | 0.5 (50%) |
| Anthropic Claude Haiku 4.5 | $1.00 | $5.00 | $0.10 | 0.5 (50%) |
| Google Gemini 2.5 Pro | $1.25 | $10.00 | $0.125 | 0.5 (50%) |
| Google Gemini 2.5 Flash | $0.30 | $2.50 | $0.03 | 0.5 (50%) |
| Google Gemini 2.5 Flash-Lite | $0.10 | $0.40 | $0.01 | 0.5 (50%) |
| Mistral Large | $2.00 | $6.00 | Not defined | 0.5 (50%) |
| Mistral Medium | $0.40 | $2.00 | Not defined | 0.5 (50%) |
| Mistral Ministral 3B | $0.04 | $0.04 | Not defined | 0.5 (50%) |
| DeepSeek V3 | $0.27 | $1.10 | $0.07 | 1 (100%; no discount modeled) |
| DeepSeek R1 | $0.55 | $2.19 | $0.14 | 1 (100%; no discount modeled) |
| DeepSeek Coder V2 Lite | $0.14 | $0.28 | $0.035 | 1 (100%; no discount modeled) |
| Groq Llama 3.3 70B | $0.59 | $0.79 | Not defined | 1 (100%; no discount modeled) |
| Groq Llama 3.1 8B | $0.05 | $0.08 | Not defined | 1 (100%; no discount modeled) |
| Together AI Llama 3.3 70B | $0.88 | $0.88 | Not defined | 1 (100%; no discount modeled) |
| Together AI Llama 3.1 8B | $0.18 | $0.18 | Not defined | 1 (100%; no discount modeled) |

## Official provider pages checked

The previously listed URLs were checked on 2026-12-18. Several now redirect, or their current pricing pages focus on newer models. A reachable official page does not by itself establish that a legacy price in the code remains current.

| Provider | Official sources | Check result and limits |
| --- | --- | --- |
| OpenAI | [API pricing](https://developers.openai.com/api/docs/pricing), [prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching), [Batch API](https://developers.openai.com/api/docs/guides/batch) | The previous `platform.openai.com` documentation URLs redirect to these official `developers.openai.com` pages. The current pricing page lists GPT-4.1 and GPT-4.1 mini with the catalog's input, output, and cached-input rates; GPT-4.1 nano was not found in the inspected current price table. The Batch API page documents 50% lower cost, but the application sets `batch: 1` for all three OpenAI models and therefore models no OpenAI batch discount. |
| Anthropic | [Model pricing](https://platform.claude.com/docs/en/about-claude/pricing), [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing) | The pricing page lists the catalog rates for Claude Opus 4, Sonnet 4, and Haiku 4.5. It marks Opus 4 and Sonnet 4 as retired, with limited platform exceptions. The official batch page documents a 50% discount, matching the catalog's `batch: 0.5`. |
| Google | [Gemini API pricing](https://aistudio.google.com/docs/pricing), [context caching](https://aistudio.google.com/docs/caching), [Batch API](https://aistudio.google.com/docs/batch-api) | The previous `ai.google.dev` URLs redirect to these official Google AI Studio documentation pages. The URLs are reachable; the catalog's Gemini 2.5 rates are retained as code values and are not represented here as newly verified live quotes. |
| Mistral | [API pricing](https://docs.mistral.ai/inference/pricing), [batch processing](https://docs.mistral.ai/inference/batch-processing) | Replaced the old `mistral.ai/products/la-plateforme#pricing` link, which redirects to a Studio product page rather than an API model price list. The current API pricing page lists newer model families, not the catalog's Mistral Large, Mistral Medium, or Ministral 3B entries. The batch page documents a 50% discount, matching `batch: 0.5`; the listed model rates remain static code values. |
| DeepSeek | [Model pricing](https://api-docs.deepseek.com/quick_start/pricing/) | The official page is reachable but currently lists DeepSeek V4 pricing. It does not verify the catalog's DeepSeek V3, R1, or Coder V2 Lite rates; those remain static code values, not current quotes. |
| Groq | [Supported models and prices](https://console.groq.com/docs/models) | The previous `groq.com/pricing/` URL redirects to the Groq homepage. The official model page lists Llama 3.3 70B and Llama 3.1 8B as Enterprise / Contact Sales, without public per-token prices. The catalog's numeric values are therefore not verified as current Groq prices. |
| Together AI | [Pricing](https://www.together.ai/pricing) | The official pricing page is reachable. Its pricing is dynamic; this check does not establish that the catalog's two Llama rates remain current. Keep the table values identified as code values unless revalidated against the matching current model entries. |

## Missing prices and application assumptions

- `cacheRead` is not defined in the code for Mistral Large, Mistral Medium, Ministral 3B, either Groq Llama model, or either Together AI Llama model. The engine does not model cache savings for those entries; “Not defined” is not a zero-dollar provider rate.
- The intake handlers call `gemini-3.5-flash-lite` in [`server/intakeServer.mjs`](./server/intakeServer.mjs) and [`client/server/intakeHandler.mjs`](./client/server/intakeHandler.mjs). No input/output price for that intake model is defined in the cost catalog or this price map. No price is inferred from Gemini 2.5 Flash-Lite.
- The code has no cache-write or cache-storage price fields, so those charges are not included in its cache-savings estimate.
- The engine applies a flat 20% committed-capacity reduction to the remaining optimized cost (`0.20` in `costEngine.ts`). This is a product assumption, not a provider rate, discount guarantee, or model-specific price.
- Batch, routing, committed-capacity, tool/request charges, taxes, and regional adjustments are not interchangeable with input/output token rates. The engine's fixed assumptions do not establish that a provider offers those terms for every listed model.
- Provider prices, model availability, regions, context thresholds, and billing rules can change. Recheck the linked provider source and the exact model/version before using any catalog amount as a current quote.
