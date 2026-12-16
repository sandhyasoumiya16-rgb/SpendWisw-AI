# Model Quality Tiers

The engine uses task-aware tiers with ordered placement: frontier, mid, and small.

## Chat
- Frontier: GPT-4.1, Claude Opus 4, Gemini 2.5 Pro, Mistral Large, DeepSeek R1 — broad reasoning and instruction following.
- Mid: GPT-4.1 mini, Claude Sonnet 4, Gemini 2.5 Flash, Mistral Medium, Llama 3.3 70B — high-quality general chat at lower cost.
- Small: GPT-4.1 nano, Haiku 4.5, Flash-Lite, Ministral 3B, Llama 3.1 8B — simple support, routing, and repeatable conversations.

## Classification and extraction
Mid-tier models and small models may be suitable when schemas are stable. Frontier is reserved for ambiguous or high-risk labels.

## Summarisation
Frontier and mid-tier models handle long or nuanced summaries. Small models are suitable for short, templated summaries.

## Code
Frontier: Claude Opus 4, GPT-4.1, Gemini 2.5 Pro, DeepSeek R1. Mid: Claude Sonnet 4, GPT-4.1 mini, Gemini Flash, Llama 70B. Small: DeepSeek Coder Lite and small open-weight models for constrained snippets.

## RAG and Q&A
Cost depends heavily on grounded context and prompt quality. Provider benchmarks and model cards inform placement, while benchmark-fit judgment is noted rather than hidden.

Sources: provider model cards and official benchmark pages; independent comparisons such as LMSYS Chatbot Arena and LiveBench should be added for every placement before launch.
