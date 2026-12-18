# Sharing kit — Shared Capacity Planner

Prepared copy only. Wait for the runner to confirm the website is live before sharing.

## One-sentence benefit

See why many available connection numbers do not guarantee room for many simultaneous conversations.

## Short share post

Shared Capacity Planner: See why many available connection numbers do not guarantee room for many simultaneous conversations. A free browser tool inspired by RFC 9, with explicit historical limits and no tracking. https://sreenivas-sadhu-prabhakara.github.io/rfc-0009-shared-capacity/

## Longer community post

A small idea from RFC 9 can still help us learn. An IMP was an early network switching computer. RFC 9 describes up to four local hosts sharing at most 64 active links to other IMPs. Each host pair has 256 logical link numbers; number 0 carries control messages. A large namespace does not create extra simultaneous capacity. We built Shared Capacity Planner so you can explore this idea directly: Set demand for one to four local hosts and an allowance for other active links, then compare demand with the shared 64-link ceiling and inspect an illustrative fair allocation. The opening example requests 24 application links from each of four hosts. With four other active links, 60 slots remain. This model gives each host 15 slots and leaves 36 requests waiting. Original educational model. The allowance is your assumption about all other active links, including any control usage; the RFC does not supply a fixed control overhead. One remote-host pair per local host is modeled. The one-slot-per-host-per-round policy and earlier-host tie-break are our choices. Counts are connections, not bytes or bandwidth. No traffic is sent. Official status is UNKNOWN (Legacy); this is an original educational interpretation, not current standards guidance. Inputs stay in your browser and the loaded tool works offline.

Try it after publication: https://sreenivas-sadhu-prabhakara.github.io/rfc-0009-shared-capacity/
Source: https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0009-shared-capacity
Official document: https://www.rfc-editor.org/rfc/rfc9.pdf
Errata: https://www.rfc-editor.org/errata_search.php?rfc=9

## Teaching exercise

Start with 24, 24, 24, 24 and an allowance of 4. Then set the first host to 1. Predict which hosts receive the freed capacity. Set all demands to 255: why does the active total still stop at 64?

Ask participants to distinguish source evidence from assumptions. Explain why the output is useful and what it cannot establish.

## Sharing notes

Suitable for students, teachers and people planning shared resources. Invite corrections with the relevant source section and a reproducible input. Share only in communities where this is welcome. No outreach has been sent; no social services are connected to this utility.
