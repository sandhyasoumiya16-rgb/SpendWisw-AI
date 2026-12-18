# Metrics

## North Star

**Monthly qualified report-to-lead conversions:** count distinct completed cost reports with estimated monthly savings above $1,000 that produce a valid Meterline contact submission confirmed as received by the lead system. Count each report once per month. This measures the tool's lead-generation value without rewarding frequent visits; a customer may only need the calculator a few times per year. Do not use DAU as the North Star. A browser-only save is not a confirmed lead and must not count. The current demo has no server-backed report/lead store, so this metric is a target definition, not an already measurable result.

## Input metrics

1. **Intake completion rate:** unique workload starts that reach a valid calculated report ÷ unique workload starts, measured by week. Emit `workload_start` when someone begins entry and `calculation_complete` only after valid calculation. This shows whether people can complete the core task.
2. **High-savings report share:** completed reports estimating more than $1,000 in monthly savings ÷ all completed reports. Derive a yes/no threshold flag at calculation time and emit it with `calculation_complete`; this tests whether the tool attracts potentially relevant prospects, not whether savings are realized.
3. **Qualified CTA submission rate:** confirmed Meterline contact submissions ÷ unique exposures to the Meterline CTA on reports above the $1,000 monthly-savings threshold. Emit `meterline_cta_view`, `lead_submit_attempt`, and `lead_submit_success`; count success only after the receiving service confirms it. This measures conversion from relevant report to lead.

## Instrumentation

These are planned event definitions; do not imply they are currently implemented. Use an anonymous session ID, report ID, timestamp, and necessary yes/no or status fields to deduplicate and calculate denominators. Never include email addresses, company names, free-text prompts, or raw workload values in analytics events. A local-storage write or button click is not a delivered lead. Review rates weekly and keep the funnel stages separate so a high start count cannot mask poor completion or lead conversion.

## Pivot threshold

Run the first experiment for four weeks. If it produces fewer than 500 workload starts, pivot the community message or channel before increasing traffic spend. Once at least 500 starts are observed, if fewer than 20% become completed reports, simplify intake and retest. After 100 high-savings CTA views, if fewer than 1% yield confirmed contact submissions, revisit the offer and lead handoff rather than buying more traffic. These are decision thresholds for the experiment, not established conversion benchmarks.
