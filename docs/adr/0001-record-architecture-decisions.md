# 0001. Record architecture decisions

* Status: Accepted
* Date: 2026-12-18

## Context

SN Sentinel is reviewed by people who were not part of building it (interviewers, future maintainers). The code shows *what* was built; it does not show *why* a design was chosen or which alternatives were considered.

## Decision

Record each significant decision as a short Markdown ADR in `docs/adr`, numbered, with the headings **Context**, **Decision**, **Consequences** and **Alternatives considered**. An accepted ADR is not edited; a new ADR supersedes it.

## Consequences

* Decisions are reviewable in pull requests next to the code they explain.
* Small cost per decision (one page). Only decisions that are hard to reverse or surprising get an ADR.

## Alternatives considered

* **Wiki pages** — drift away from the code and are not versioned with it.
* **Comments only** — explain local code, not cross-cutting choices.
