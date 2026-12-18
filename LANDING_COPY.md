# Landing Page Copy

## Hero

**Headline:** Estimate and Compare Your LLM Costs

**Subheadline:** Compare monthly model costs using your workload and transparent assumptions—before changing providers.

**Primary call to action:** Calculate my estimate

## Mocked social proof

**MOCKED PLACEHOLDER — not a real customer testimonial, quote, or result. Replace only with verified, permissioned evidence.**

> “[Add an approved customer quote here.]”
>
> — [Name, role, and company; placeholder only]

## Frequently asked questions

**Is my data stored?**

In the current demo, workload fields, saved reports, and email/company details are stored in this browser's local storage; the report-saving flow does not use a server-side report database. If you choose plain-English AI intake, your description is sent to the intake API and Google Gemini to extract workload fields. Avoid entering secrets or sensitive information. Clear this site's browser data to remove locally stored entries.

**How accurate is this?**

Results are estimates based on the workload values you enter, the app's static model-price catalog, and stated assumptions for caching, batch, routing, and committed capacity. Prices and provider terms can change, and actual bills may include factors the estimate does not model. Check the linked pricing sources and verify current terms before making a purchasing decision; savings are not guaranteed.

**How are costs and recommendations calculated?**

The cost engine applies catalog input/output prices to your monthly request and token estimates, then compares eligible models and applies its documented optimization assumptions. The result is a scenario to evaluate, not a provider quote.

**Does AI calculate my costs?**

No. Optional Gemini intake extracts workload fields from a description; review and edit inferred fields before calculating. Deterministic application code calculates costs and recommendations.

**Can I save or share a report?**

The demo can save a report and contact details in this browser. Although it displays a URL with a report ID, there is no server-backed public report route, so the link is not a reliable way to share or retrieve a report on another device. Do not treat it as a private or portable report.
