# The last name, or not

**Trust label:** `educational-reference`  
**Catalog:** [wax-ecosystem-blueprint-catalog](https://github.com/pixel-journey/wax-ecosystem-blueprint-catalog)

bob matches a list that ends in bob. alice does not. History is not walked.

This repository is a **lab and educational example**: a pure, unit-tested rule that compares the last name in a list. It is not a live product and does not verify real-world provenance or authenticity.

The course is [EDUCATION.md](./EDUCATION.md). A match is last-name equality. It is not a mint trail, not a camera, and not AtomicAssets v2 backing. `wax-rwa-provenance-genealogy-tree` counts hops and returns `{ ok: false }` instead of throwing.

## What is actually in the repo

| Piece | Role |
| --- | --- |
| `src/claim.ts` | The pure rules |
| `src/claim.test.ts` | The claims in the verification log |
| `src/usecases.ts` | HTTP requests, built and not sent |
| `src/Demo.tsx` | Offline page |

`npm test` runs the rules. `npm run dev` opens the page.

## Queries

`executed` is false. This repo did not call any host. No transaction is invented.
