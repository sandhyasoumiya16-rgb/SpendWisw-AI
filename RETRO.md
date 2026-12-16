# RETRO

## Hardest bug

The hardest issue was keeping model recommendations and lever totals internally consistent. I initially had a comparison function that assumed the current model was always GPT-4.1 and rebuilt cost from only three OpenAI prices. That hid errors for every non-OpenAI provider and could show a zero or misleading savings figure. I found it by tracing the UI from provider selection through `calculateMonthlyCost` and by adding tests that use real provider-specific fixture states. The fix was to make all catalog prices provider/model-aware and calculate the current and recommended costs from the same workload input. I also made validation reject unknown models and invalid percentages.

## Decision reversed

I reversed a plan to put savings calculations in the React page. The first pass was spread across UI event handlers, so caching and routing could not be tested independently and a future API endpoint could not reuse the math. Moving the logic into `costEngine.ts` made the calculation auditable and testable. The trade-off is that the UI now transforms more data, but reproducibility and failure isolation are worth it.

## Intake prompt evolution

An early input I tested was, "We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets." The first extractor assumed "GPT-4-class" meant a specific model and parsed "40k" as a decimal or ignored the request suffix. The prompt now requires exact catalog model names and separate values for workload volume, token estimates, cache share, and batch share. The UI also marks every inferred field and allows review before cost calculation.

## AI coding tools

I used AI-assisted coding for initial component structure, repetitive catalog entries, test scaffolding, and documentation drafts. I did not trust it with cost formulas, hardcoded live prices, or business claims. I manually reviewed provider/model fields, build output, lint, and test assertions. One wrong suggestion assumed every prompt-cached model had a cache price and every provider offered batch discounts. I caught this and added an explicit fallback and provider-specific model fields rather than inventing a universal percentage.

## Self-rating

- **Discipline: 6/10** — automated checks and build logs are in place, but live deployment and real customer evidence remain external follow-ups.
- **Code quality: 7/10** — the engine is typed and tested, although a production backend should replace demo storage.
- **Design sense: 8/10** — the current UI has a clear visual hierarchy, strong report metrics, responsive layouts, and honest small-savings states.
- **Problem-solving: 8/10** — I focused on the main path and used tests to preserve the interaction between quality, caching, batching, and routing.
- **Product thinking: 7/10** — the target problem is clear, but real user interviews and live pricing verification are necessary before public launch.
