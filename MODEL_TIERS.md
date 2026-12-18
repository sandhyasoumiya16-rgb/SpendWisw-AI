# Model quality tiers

The catalog assigns each model one quality tier: `frontier`, `mid`, or `small`. The matrices below show the intersection of those tier assignments and each model's supported tasks. These are screening bands, not universal rankings or a promise of equivalent outputs: `frontier` is the higher-capability set, `mid` is the general-purpose set, and `small` is intended for constrained, lower-complexity work.

The UI quality requirements are separate from the catalog tier names: **Must stay frontier** admits only frontier models; **Good enough is fine** admits frontier and mid models; **Cheapest that works** admits all three tiers. In every case, the model must support the selected task.

The six task headings map to the engine values `chat`, `classification`, `summarisation`, `code`, `rag`, and `agentic`. “Extraction” is included in the UI label for `classification`, and “Q&A” is included in the UI label for `rag`.

## Recommendation behavior

The engine filters the catalog to models supporting the task and meeting the selected tier floor, then sorts them by estimated list cost for the workload's input/output token mix. The cheapest model in that sorted list is the primary recommendation; up to three sorted candidates are returned as alternatives. This ranking uses input/output list prices before the separate caching, batch, routing, and committed-capacity estimates; it does not rank models by their final optimized monthly cost. Different input/output mixes can therefore change the order.

Routing is a separate estimate after model selection. When a supported small-tier model exists, the engine chooses the small model with the lowest sum of its input and output unit prices. Unless a routing share is supplied, the assumed share is 25% for chat and RAG, and 40% for other tasks. There is no small-tier model supporting agentic tasks, so no small-model route is estimated for that task.

Tier placements are explicit catalog assignments; the benchmark and provider references below provide evaluation context, not a fully controlled head-to-head result for every listed model. Benchmark versions, prompts, tool setup, and hosted model revisions differ. Validate candidate models against representative production examples and quality thresholds before changing traffic.

## Chat

| Tier | Models |
| --- | --- |
| Frontier | OpenAI GPT-4.1; Anthropic Claude Opus 4; Google Gemini 2.5 Pro; Mistral Large; DeepSeek V3 and R1 |
| Mid | OpenAI GPT-4.1 mini; Anthropic Claude Sonnet 4; Google Gemini 2.5 Flash; Mistral Medium; Groq and Together AI Llama 3.3 70B |
| Small | OpenAI GPT-4.1 nano; Anthropic Claude Haiku 4.5; Groq and Together AI Llama 3.1 8B |

Evidence: [LMSYS Chatbot Arena leaderboard](https://lmarena.ai/leaderboard) for human preference comparisons and [LiveBench](https://livebench.ai/) for regularly refreshed, contamination-resistant task evaluations. Neither is a substitute for a workload-specific eval.

## Classification / extraction

| Tier | Models |
| --- | --- |
| Frontier | OpenAI GPT-4.1; Anthropic Claude Opus 4; Mistral Large |
| Mid | OpenAI GPT-4.1 mini; Anthropic Claude Sonnet 4; Google Gemini 2.5 Flash; Mistral Medium; Groq and Together AI Llama 3.3 70B |
| Small | OpenAI GPT-4.1 nano; Anthropic Claude Haiku 4.5; Google Gemini 2.5 Flash-Lite; Mistral Ministral 3B; DeepSeek Coder V2 Lite; Groq and Together AI Llama 3.1 8B |

Evidence: provider documentation for [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs), [Anthropic tool use](https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview), [Gemini structured output](https://ai.google.dev/gemini-api/docs/structured-output), [Mistral JSON mode](https://docs.mistral.ai/capabilities/structured-output/json_mode/), and [Llama model cards](https://www.llama.com/models/). These document format/control capabilities; application-specific label accuracy still needs evaluation.

## Summarisation

| Tier | Models |
| --- | --- |
| Frontier | OpenAI GPT-4.1; Anthropic Claude Opus 4; Google Gemini 2.5 Pro; Mistral Large; DeepSeek V3 and R1 |
| Mid | OpenAI GPT-4.1 mini; Anthropic Claude Sonnet 4; Google Gemini 2.5 Flash; Mistral Medium; Groq and Together AI Llama 3.3 70B |
| Small | OpenAI GPT-4.1 nano; Anthropic Claude Haiku 4.5; Google Gemini 2.5 Flash-Lite; Mistral Ministral 3B; Groq and Together AI Llama 3.1 8B |

Evidence: [LongBench](https://github.com/THUDM/LongBench) evaluates long-context understanding, including summarisation and multi-document tasks; the [LiveBench](https://livebench.ai/) leaderboard provides additional task-based comparisons.

## Code generation

| Tier | Models |
| --- | --- |
| Frontier | OpenAI GPT-4.1; Anthropic Claude Opus 4; Google Gemini 2.5 Pro; Mistral Large; DeepSeek V3 and R1 |
| Mid | OpenAI GPT-4.1 mini; Anthropic Claude Sonnet 4; Google Gemini 2.5 Flash; Mistral Medium; Groq and Together AI Llama 3.3 70B |
| Small | DeepSeek Coder V2 Lite |

Evidence: [SWE-bench official leaderboards](https://www.swebench.com/) measure issue-resolution performance in real repositories; [LiveCodeBench](https://livecodebench.github.io/leaderboard.html) evaluates coding tasks over time. Coding benchmark scores do not guarantee correctness in a specific codebase.

## RAG / question answering

| Tier | Models |
| --- | --- |
| Frontier | OpenAI GPT-4.1; Anthropic Claude Opus 4; Google Gemini 2.5 Pro; Mistral Large; DeepSeek V3 and R1 |
| Mid | OpenAI GPT-4.1 mini; Anthropic Claude Sonnet 4; Google Gemini 2.5 Flash; Mistral Medium; Groq and Together AI Llama 3.3 70B |
| Small | OpenAI GPT-4.1 nano; Anthropic Claude Haiku 4.5; Google Gemini 2.5 Flash-Lite; Mistral Ministral 3B; Groq and Together AI Llama 3.1 8B |

Evidence: [LongBench](https://github.com/THUDM/LongBench) includes multi-document and multi-hop question-answering tasks; [LiveBench](https://livebench.ai/) supplies additional periodically refreshed QA comparisons. Retrieval quality itself is outside this model-only tier.

## Agentic / multi-step

| Tier | Models |
| --- | --- |
| Frontier | OpenAI GPT-4.1; Anthropic Claude Opus 4; Google Gemini 2.5 Pro; Mistral Large; DeepSeek V3 and R1 |
| Mid | OpenAI GPT-4.1 mini; Anthropic Claude Sonnet 4; Google Gemini 2.5 Flash; Groq and Together AI Llama 3.3 70B |
| Small | No catalog model is assigned to this task |

Evidence: [Berkeley Function-Calling Leaderboard (BFCL)](https://gorilla.cs.berkeley.edu/leaderboard.html) evaluates tool calling, including multi-turn and agentic tasks; [SWE-bench](https://www.swebench.com/) measures repository-level coding agents. The catalog intentionally has no small-model route for agentic workloads.

## Limitations

This matrix describes the current code catalog, not a verified list of models currently available for purchase from each provider. As recorded in [PRICING_SOURCES.md](./PRICING_SOURCES.md), Anthropic marks Claude Opus 4 and Claude Sonnet 4 as retired, with limited platform exceptions. The current checked provider price pages do not verify several other catalog prices/model listings, including GPT-4.1 nano, Mistral Large, Mistral Medium, Ministral 3B, DeepSeek V3, DeepSeek R1, and DeepSeek Coder V2 Lite. Groq lists Llama 3.3 70B and Llama 3.1 8B as Enterprise / Contact Sales rather than publishing the catalog's numeric prices. Treat these as catalog entries with potentially outdated availability or pricing, not confirmed current provider offers. Google Gemini 2.5 and Together AI Llama rates are also static catalog values, not newly verified live quotes.

The benchmark citations support evaluation dimensions, not a controlled comparison of every provider/model/version listed. Use your own task evaluation and verify provider availability and current prices before promoting a model or enabling routing.
