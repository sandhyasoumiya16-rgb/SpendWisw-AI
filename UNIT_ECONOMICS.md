# Unit Economics

## Planning assumptions (not observed customer data)

This model assumes a standard Meterline customer contract of **$250,000 per year** for committed LLM capacity. For calculation purposes, it treats the full annual commitment as Meterline's annual contract value and recurring revenue (ARR), not as underlying provider spend or pass-through volume. This revenue treatment must be validated against actual contracts and accounting; if only a fee or margin is recognized as revenue, ARR should instead use that recognized amount.

The assumed gross margin is **30%**. On $250,000 of annual revenue, estimated cost of service is $250,000 × (1 − 0.30) = **$175,000**, and annual gross profit is $250,000 × 0.30 = **$75,000**. Thus, the modeled first-year customer value to Meterline is $250,000 in ARR and $75,000 in gross profit—not $250,000 in profit. This is a one-year value estimate. Renewal, retention, expansion, discounts, and lifetime value are unknown and excluded.

## Funnel and revenue scenarios

**Base-case planning assumptions:** 4% of completed reports produce a sales call; 25% of those calls convert to a paying customer. Per 1,000 completed reports:

- 1,000 × 4% = **40 calls**.
- 40 × 25% = **10 expected customers**.
- 10 × $250,000 = **$2,500,000 of new annualized contract value (ARR)**.
- $2,500,000 × 30% = **$750,000 of annual gross profit**.

These are modeled outcomes, not actual conversion rates or bookings. At a 10-minute call and an assumed $100 per hour labor cost, 40 calls cost 40 × (10/60) × $100 = **about $667** in call labor, or about **$67 per modeled customer**. This is not fully loaded customer-acquisition cost: it excludes founder and engineering time, community/content work, product development, support, and other selling costs.

**Lower-conversion sensitivity:** At a 1% report-to-call rate and a 15% call-to-customer rate, 1,000 reports produce 10 calls and 1.5 expected customers (a cohort expectation, not a fractional actual customer). That implies $375,000 of expected ARR and $112,500 of annual gross profit before acquisition and operating costs. Positive gross profit in this scenario does not by itself prove the business or channel is profitable.

## Targets and interpretation

At the assumed $250,000 ARR per customer, **$1 million ARR requires 4 customers**: 4 × $250,000 = $1,000,000. At the base-case 1% report-to-customer conversion (4% × 25%), that would require about **400 completed reports** and 16 calls. Separately, a target of **$1 million in annual gross profit** requires $1,000,000 ÷ 30% = about $3.33 million ARR, or at least **14 customers** at the assumed contract size. Fourteen customers imply $3.5 million ARR and $1.05 million annual gross profit; at the base-case funnel, that requires about 1,400 completed reports.

All rates, contract values, margins, labor costs, and funnel outputs above are planning estimates until validated. The model excludes churn, sales-cycle timing, payment terms, implementation costs, support, taxes, and cash-flow effects. Replace assumptions with measured contract and funnel data before using these figures as a forecast.
