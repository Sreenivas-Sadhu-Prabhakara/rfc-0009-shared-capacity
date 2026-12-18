# Shared Capacity Planner

Set demand for one to four local hosts and an allowance for other active links, then compare demand with the shared 64-link ceiling and inspect an illustrative fair allocation.

**Intended website:** [Open utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0009-shared-capacity/) · [Source repository](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0009-shared-capacity)

Publication and live checks are handled by the daily runner; this build does not claim a live deployment.

## Community benefit

See why many available connection numbers do not guarantee room for many simultaneous conversations. Audience: Students, teachers and people planning shared resources.

## Run and test

From this directory run `python3 -m http.server 8000`, then open `http://localhost:8000`.
ES modules need a local HTTP server; opening index.html directly as a file is unsupported.
No dependencies or build step. Run `node --test` with Node 22 or newer.
All assets use relative URLs for GitHub Pages. `.nojekyll` enables direct static serving.

After loading, all interactions and text exports work offline in the open tab. No service worker is installed, so offline reload is not promised. External reference links need a connection. Inputs stay in memory; download results before closing or refreshing. No tracking, persistence, uploads, messages or external runtime requests.

## Evidence and boundaries

[Official RFC 9](https://www.rfc-editor.org/rfc/rfc9.pdf) · [Metadata](https://www.rfc-editor.org/info/rfc9) · [Errata](https://www.rfc-editor.org/errata_search.php?rfc=9).

RFC 9 section 2.1, PDF p. 5; Figure 2 p. 8; section 4.1 p. 12.

Original educational capacity model, not ARPANET admission control. Each local host models one remote-host pair and at most 255 application link IDs; link 0 stays reserved. User-specified other-active/control allowance consumes the same 64 total; no historical fixed control overhead asserted. Allocate one slot per host per round in displayed order until demand or budget is exhausted; tie-break and fairness policy are modern choices. No bandwidth, packets, timing or network traffic.

Original educational model. The allowance is your assumption about all other active links, including any control usage; the RFC does not supply a fixed control overhead. One remote-host pair per local host is modeled. The one-slot-per-host-per-round policy and earlier-host tie-break are our choices. Counts are connections, not bytes or bandwidth. No traffic is sent.

Official status: UNKNOWN · Legacy stream. UNKNOWN is distinct from HISTORIC. This is a historical proposal, not a current standard. No formal successor listed in official metadata.

Entire cached transcript read and all 15 rendered PDF pages inspected. Text layer is badly garbled despite empty manifest ocr_pages; visual review recovers substantial typed text, but faint handwriting, margins and fine diagram labels remain uncertain. Figure 1 is sideways; all architecture, topology, sequence and table diagrams inspected. No complete transcription or wire protocol reconstruction claimed. SHA-256 is of the original downloaded PDF. Official status UNKNOWN is not HISTORIC. Preliminary 1969 proposal, not a current standard. Utilities use labelled modern capacity and cross-reference models; control-link occupancy, pending reservations and scheduling are explicit assumptions.

Reviewed at 2026-12-18T23:32:51.583980+00:00. Official errata search returned no matching entries. Original source SHA-256: `1bc590184e30651ce63d36a3d8de0c8b8a081b634cd9ec295b19ac755e1890bf`.

Source format: PDF. All 15 of 15 rendered pages and the entire cached transcript reviewed. Hash refers to the downloaded PDF, not extracted text.

## Example and teaching

The opening example requests 24 application links from each of four hosts. With four other active links, 60 slots remain. This model gives each host 15 slots and leaves 36 requests waiting.

Start with 24, 24, 24, 24 and an allowance of 4. Then set the first host to 1. Predict which hosts receive the freed capacity. Set all demands to 255: why does the active total still stop at 64?

See [PROMOTION.md](./PROMOTION.md) for original share copy and a teaching exercise.

## Accessibility and contributions

Native labeled controls, keyboard navigation, visible focus indicators, text results alongside decorative visuals, and responsive layouts. Report issues with the input, expected behavior and source section. User text is inserted as text, never executed as HTML.

## Publication

The daily runner runs the tests before repository and GitHub Pages publication. `ci/test.yml` is an inactive optional Actions template; no `.github/workflows` file is shipped with the current credential.

Original code is MIT licensed. Referenced RFCs retain their own notices. This independent project is not affiliated with the RFC Editor or IETF.
