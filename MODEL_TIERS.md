# Model quality tiers

These are task-specific screening bands used to narrow the cost comparison, not universal rankings or a promise of equivalent outputs. `Frontier` is the high-capability set, `mid` is the general-purpose set, and `small` is for constrained, lower-complexity work. An option is considered only when the catalog also lists that model as supporting the selected task. The engine selects the lowest estimated monthly cost within the requested band using that workload's input/output mix.

Tier placements are informed by public task benchmarks and provider capability documentation below. Benchmark versions, prompts, tool setup, and hosted model revisions differ, so a placement is not a claim that every model in a band scored alike. Validate candidate models against representative production examples and quality thresholds before changing traffic.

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
| Mid | OpenAI GPT-4.1 mini; Anthropic Claude Sonnet 4; Google Gemini 2.5 Flash; Groq and Together AI Llama 3.3 70B |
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

The source citations support the evaluation dimensions, not a fully controlled head-to-head for every provider/model/version listed. Several catalog model names are legacy SKUs; see [PRICING_SOURCES.md](./PRICING_SOURCES.md) for catalog scope and price-source caveats. Use your own task evaluation before promoting a model or enabling routing.
