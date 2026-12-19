# 0005. Async correlation through events and Script Actions

* Status: Accepted
* Date: 2026-12-18

## Context

Synchronous correlation measured ~37 alarms/s on a PDI (≈2.7 s per batch of 100). An alarm storm from a large site must not time out the sender.

## Decision

`POST /alarms?mode=async` validates, de-duplicates and stores alarms, answers **202** at once, and queues event `x_2362746_sentinel.correlate`; a Script Action correlates in the background. The 5-minute health check uses the same pattern (job → event → Script Action), because Scheduled Scripts cannot import modules.

## Consequences

* ~99 alarms/s accepted; 300 alarms correlated in ~15 s in the background.
* The sender gets per-alarm *queued* results, not incident numbers.
* A merge guard handles two parallel requests that create the same incident.

## Alternatives considered

* **Import sets / transform maps** — good for bulk files, awkward for per-event API results.
* **Only sync** — simplest, but storms time out.
