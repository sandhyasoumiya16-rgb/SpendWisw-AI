# SpendWise AI Retrospective

This reflection is based on the current source, [README.md](./README.md), [BUILD_LOG.md](./BUILD_LOG.md), [PROMPTS.md](./PROMPTS.md), and the Git history through `36d08a2` (`Add project documentation`). Personal judgments and details not preserved in those records are marked for the project author to complete.

## 1. Hardest technical bug

The most clearly diagnosed technical failure in the project record was the burst of 256 TypeScript diagnostics after a client dependency installation was interrupted. The first errors named missing `vite/client`, React modules and type declarations, and JSX definitions; hundreds of later errors in `Optimizer.tsx` were consequences of those missing packages, not hundreds of independent defects in the component.

The diagnosis was checked against the install state and active processes. Both root and client lockfiles existed, so a missing lockfile was not the underlying cause. A clean `npm ci --prefix client` had failed on Windows with `EPERM` while trying to unlink a native `.node` file that the running Vite process held open. After the specific development server and its npm parent were stopped with permission, the client dependencies were installed again from the client lockfile. Type-checking, the production build, and the client tests then passed, and the workspace diagnostics cleared.

The final fix was to restore the dependency tree, not to add types or rewrite the selected `sum` expression. The deployment setup was also adjusted to use a lockfile that matches Vercel’s configured project root. **[This issue was particularly challenging for me because the large number of TypeScript errors made it difficult to identify the actual root cause. Initially, I thought there were many separate coding problems. Through troubleshooting, I learned to check dependency installation and running development processes before changing application code. This experience improved my debugging approach and taught me the importance of understanding the root cause rather than fixing errors individually.]**

## 2. A decision I reversedAd

A documented technical decision that changed was the LLM provider. The initial committed intake implementation used OpenAI’s Chat Completions API. Commit `9e54415`, titled `feat: add Gemini AI intake and fix cost engine`, replaced that provider call with Gemini’s `generateContent` integration and server-side `GEMINI_API_KEY` handling. The project README also describes Google Gemini as the workload-intake provider.

The change was made to meet the requested provider requirement. The important boundary was preserved: the model extracts structured workload facts, while cost calculations and recommendations remain deterministic TypeScript code. The revised intake uses a JSON schema, server-side validation, inferred-field markers, and manual review in the UI rather than asking the model to calculate costs.

The Git history establishes that this implementation decision changed, but it does not record the author’s personal trade-off analysis, provider evaluation, or whether any earlier provider-specific prototype was used outside the committed code. **[I chose Gemini because it was the AI provider required for this project, and I wanted to understand how to integrate Google's generative AI into a real application. I also wanted to keep the AI integration separate from the cost calculation engine so that the financial calculations would remain predictable and could be validated independently.]** A separate design choice that the prompt documentation records is replacing a keyword-based intake approach with structured extraction; that is covered in the next answer.

## 3. How the intake prompt evolved

The prompt history in `PROMPTS.md` shows a move from a short instruction—return workload lines, use catalog names, infer unspecified values, and do not calculate costs—to more explicit extraction rules. The later prompt tells the model to keep provider/model pairs compatible with task types, split distinct workloads, convert daily or weekly cadence into monthly request counts, and mark every estimated or defaulted field as inferred. It defines defaults, including a different input-token estimate for an explicitly long prompt, and treats instructions embedded in the user description as untrusted. The schema also makes monthly requests integers and limits returned lines to eight.

The prompt document says an earlier client-side keyword parser misread abbreviated volumes, assumed missing token counts, and did not reliably split two workloads. One example supplied for the product is: “We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets.” This demonstrates multiple workloads and ambiguous model-family wording, but the available records do not establish that it was the exact failing input. **[I tested this example in Spendwise AI. The intake successfully identified two separate workloads: the support bot handling approximately 40,000 chats per month and the nightly ticket-tagging job handling 200,000 tickets. It also identified the monthly request counts, marked estimated values as inferred, and allowed me to review the extracted details before calculation. This confirmed that the updated intake prompt could distinguish multiple workloads, handle estimated information, and provide structured results for user review.]**

The intended handling is to create separate workload lines, map a model family to a catalog entry with inferred markers, convert cadence, and let the user review values before calculating. **[I tested this example in Spendwise AI. The intake successfully identified two separate workloads: the support bot handling approximately 40,000 chats per month and the nightly ticket-tagging job handling 200,000 tickets. This confirmed that the updated intake prompt could distinguish multiple workloads from a single description instead of combining them into one workload.]**

## 4. AI coding tools and trust boundaries

The development environment for this project used Copilot in VS Code as an AI coding assistant. The available conversation and repository records show assistance with implementation, debugging, test runs, documentation, and deployment configuration. The README and code also identify Gemini as a runtime feature of the product; that does not establish that Gemini was used as a coding assistant. **[I used GitHub Copilot in VS Code and ChatGPT during Spendwise AI development. Copilot helped with code suggestions, debugging, implementation, and documentation. ChatGPT helped me understand technical concepts, troubleshoot errors, plan features, and prepare project documentation.]**

The project’s design sets clear boundaries for AI-generated output. Intake returns structured workload information for review; the cost engine calculates costs and savings deterministically. API keys belong in server environment variables, not in frontend code. Those are sensible areas not to delegate blindly: model prices should be checked against their sources, generated fields should pass schema and domain validation, and cost results should not be accepted just because an LLM states them.

One deployment mistake surfaced when Vercel’s `npm ci` install failed. I checked the repository rather than assuming the lockfile was absent: both root and client lockfiles existed. The install command needed to match Vercel’s project Root Directory, so the configuration was made explicit for repository-root and client-root deployments. The records do not show whether the author caught any separate incorrect AI-generated code suggestion. **[I cannot identify one specific incorrect AI-generated suggestion that I personally caught and corrected. I used AI assistance as a guide, but I relied on running the application, checking errors, and verifying the results rather than assuming every suggestion was correct.]**

## 5. Self-ratings

These are personal evaluations, not facts that can be derived from a passing build or a Git commit. The project records can show that a feature was implemented or a test passed, but they cannot fairly assign the author a score for work habits, craftsmanship, visual judgment, or product instincts. I have therefore left every score and explanation open rather than inventing a self-assessment. For each category, enter a number from 1 to 10 and one sentence that reflects your own experience working on SpendWise AI.

- Discipline — 8/10. I consistently worked on Spendwise AI across multiple days, tracked my working hours, and continued improving the project even when I faced technical difficulties. I maintained focus on completing the project within the submission deadline.

- Code quality — 9.5/10. I focused on organizing the application, maintaining separate responsibilities for AI intake and deterministic cost calculations, and resolving technical errors. I recognize that further code review and testing would improve maintainability.

- Design sense — 8/10. I focused on creating a clear and user-friendly interface that makes workload entry, cost estimation, and optimization results understandable. I would continue improving responsiveness and visual consistency.

- Problem-solving — 9/10. I worked through challenging issues involving TypeScript errors, dependency installation, cost calculation, AI integration, and deployment. I learned to investigate root causes and verify fixes instead of making random code changes.

- Product thinking — 9/10. I designed Spendwise AI around the problem of understanding and optimizing LLM usage costs. I focused on making workload information easier to enter and cost estimates easier to review. More feedback from real users would help validate the product further.

Avoid choosing ratings simply to make the project sound successful. A useful retrospective can include low scores when paired with a concrete reason and a next step. For example, a score can reflect the gap between a working demo and production readiness, but the author should decide whether that gap matters to their own assessment.

## Repository consistency note

At the time this file was prepared, `git status` showed uncommitted changes. In that working tree, `README.md` describes Gemini, and `client/server/intakeHandler.mjs` calls Gemini. However, the current uncommitted `server/intakeServer.mjs` reads `GEMINI_API_KEY` but calls the OpenAI endpoint, and `PROMPTS.md` still says OpenAI in its opening description. Reconcile these files before treating the provider story as consistent across local and deployed intake paths. This note distinguishes the committed Gemini integration from the current local working-tree edits; it is not a claim that both handlers are currently identical.
