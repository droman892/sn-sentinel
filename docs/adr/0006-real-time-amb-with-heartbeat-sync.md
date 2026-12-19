# 0006. Real-time dashboard with AMB plus a 15 s heartbeat sync

* Status: Accepted
* Date: 2026-12-18

## Context

Operators need new incidents on screen at once. Fast polling multiplies load per open dashboard; pure push can silently stop (network, session).

## Decision

Subscribe to record events with the platform's AMB record watcher (alarms, incidents, devices, tasks) and reload once per burst (700 ms debounce). Keep a 15-second heartbeat sync that refreshes time-based numbers and drives the "alive" indicator (ECG trace + beacon). The indicator shows Real-Time / Reconnecting / Polling / Connection Lost.

## Consequences

* Near-instant updates with low load; the operator can always see whether the screen is live.
* AMB is an internal client API; if it is missing the dashboard falls back to polling (unit tested).

## Alternatives considered

* **1–2 s polling** — simple, heavy at scale.
* **Server-sent events / websockets of our own** — not available in a scoped app.
