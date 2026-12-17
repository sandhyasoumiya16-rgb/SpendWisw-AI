# Pricing sources

The cost engine's `input`, `output`, and `cacheRead` values are USD per 1 million tokens. Its `batch` value is the fraction of list price paid for eligible batch traffic (`0.5` means a 50% discount; `1` means no batch discount is modeled). This is a static estimate catalog, not a live price feed.

## Catalog price map

| Provider / model | Input | Output | Cache read | Batch paid | Official source |
| --- | ---: | ---: | ---: | ---: | --- |
| OpenAI GPT-4.1 | $2.00 | $8.00 | $0.50 | 50% | [API pricing](https://platform.openai.com/docs/pricing), [prompt caching](https://platform.openai.com/docs/guides/prompt-caching), [Batch API](https://platform.openai.com/docs/guides/batch) |
| OpenAI GPT-4.1 mini | $0.40 | $1.60 | $0.10 | 50% | [API pricing](https://platform.openai.com/docs/pricing), [prompt caching](https://platform.openai.com/docs/guides/prompt-caching), [Batch API](https://platform.openai.com/docs/guides/batch) |
| OpenAI GPT-4.1 nano | $0.10 | $0.40 | $0.025 | 50% | [API pricing](https://platform.openai.com/docs/pricing), [prompt caching](https://platform.openai.com/docs/guides/prompt-caching), [Batch API](https://platform.openai.com/docs/guides/batch) |
| Anthropic Claude Opus 4 | $15.00 | $75.00 | $1.50 | 50% | [API pricing](https://platform.claude.com/docs/en/about-claude/pricing), [prompt caching](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching), [Message Batches](https://docs.anthropic.com/en/docs/build-with-claude/batch-processing) |
| Anthropic Claude Sonnet 4 | $3.00 | $15.00 | $0.30 | 50% | [API pricing](https://platform.claude.com/docs/en/about-claude/pricing), [prompt caching](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching), [Message Batches](https://docs.anthropic.com/en/docs/build-with-claude/batch-processing) |
| Anthropic Claude Haiku 4.5 | $1.00 | $5.00 | $0.10 | 50% | [API pricing](https://platform.claude.com/docs/en/about-claude/pricing), [prompt caching](https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching), [Message Batches](https://docs.anthropic.com/en/docs/build-with-claude/batch-processing) |
| Google Gemini 2.5 Pro | $1.25 | $10.00 | $0.125 | 50% | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing), [context caching](https://ai.google.dev/gemini-api/docs/caching), [Batch API](https://ai.google.dev/gemini-api/docs/batch-api) |
| Google Gemini 2.5 Flash | $0.30 | $2.50 | $0.03 | 50% | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing), [context caching](https://ai.google.dev/gemini-api/docs/caching), [Batch API](https://ai.google.dev/gemini-api/docs/batch-api) |
| Google Gemini 2.5 Flash-Lite | $0.10 | $0.40 | $0.01 | 50% | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing), [context caching](https://ai.google.dev/gemini-api/docs/caching), [Batch API](https://ai.google.dev/gemini-api/docs/batch-api) |
| Mistral Large | $2.00 | $6.00 | — | 50% | [Mistral pricing](https://mistral.ai/products/la-plateforme#pricing), [Batch API](https://docs.mistral.ai/capabilities/batch/) |
| Mistral Medium | $0.40 | $2.00 | — | 50% | [Mistral pricing](https://mistral.ai/products/la-plateforme#pricing), [Batch API](https://docs.mistral.ai/capabilities/batch/) |
| Mistral Ministral 3B | $0.04 | $0.04 | — | 50% | [Mistral pricing](https://mistral.ai/products/la-plateforme#pricing), [Batch API](https://docs.mistral.ai/capabilities/batch/) |
| DeepSeek V3 | $0.27 | $1.10 | $0.07 | No discount modeled | [DeepSeek model pricing](https://api-docs.deepseek.com/quick_start/pricing) |
| DeepSeek R1 | $0.55 | $2.19 | $0.14 | No discount modeled | [DeepSeek model pricing](https://api-docs.deepseek.com/quick_start/pricing) |
| DeepSeek Coder V2 Lite | $0.14 | $0.28 | $0.035 | No discount modeled | [DeepSeek model pricing](https://api-docs.deepseek.com/quick_start/pricing) |
| Groq Llama 3.3 70B | $0.59 | $0.79 | — | No discount modeled | [Groq pricing](https://groq.com/pricing/) |
| Groq Llama 3.1 8B | $0.05 | $0.08 | — | No discount modeled | [Groq pricing](https://groq.com/pricing/) |
| Together AI Llama 3.3 70B | $0.88 | $0.88 | — | No discount modeled | [Together AI pricing](https://www.together.ai/pricing) |
| Together AI Llama 3.1 8B | $0.18 | $0.18 | — | No discount modeled | [Together AI pricing](https://www.together.ai/pricing) |

## Estimation rules and limitations

- The catalog currently includes legacy model IDs and static rates. Official provider pages are the source of truth; some models may be retired or their prices changed. If the official page no longer lists a model/rate, treat that row as historical demo data, not a current quote. Revalidate each row against the linked page before production use.
- Cache savings are calculated only for an explicit `cacheRead` rate. Cache-write and storage charges are not modeled, so the estimate can overstate caching benefit where those charges apply.
- Batch discounts are applied only where the provider documents a batch discount in the linked source. No batch saving is inferred for rows marked “No discount modeled.”
- A flat 20% committed-capacity discount is a product assumption, not a provider-published rate or guarantee. It is applied once to the remaining post-optimization list cost.
- Prices are USD and exclude taxes, regional variation, minimum context thresholds, request/tool charges, and other features unless the linked provider pricing page says otherwise.
