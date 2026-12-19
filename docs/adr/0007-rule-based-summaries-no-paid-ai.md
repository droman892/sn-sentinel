# 0007. Rule-based summaries; AI as an optional, off-by-default hook

* Status: Accepted
* Date: 2026-12-18

## Context

An incident summary (what happened / why it matters / next step) saves operator time. Now Assist is not available on PDIs and needs a paid license; free public LLM tiers would send security data (badge IDs, door locations, timelines) to a third party.

## Decision

Generate summaries with **rules from the data** (free, instant, deterministic, tested). Provide an **optional** OpenAI-compatible hook (`x_2362746_sentinel.ai.endpoint`, `ai.model`), off by default; any error keeps the rule-based text.

## Consequences

* No cost and no data leaves the instance by default.
* Less natural language than an LLM; the README lists AI improvements and their trade-offs.

## Alternatives considered

* **Free public LLM API** — data leaves the trust boundary; some free tiers train on inputs.
* **Now Assist skill** — the right production choice where licensed; not possible on a PDI.
