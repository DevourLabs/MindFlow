# MindFlow — Personal Dataset Pilot 03 | 2026-12-01

**PARTIAL — v1.3 development branch.** Pilot manifest 1.2.2.2, not a release. Base main b7a573d9d3b24ef745bdd936afe8d55ab647022d. CEO authorized saving the candidate on a separate branch for a later merge. No merge, production deployment, release, spending, or HQ integration authorized.

## Scope
- Fixed dataset action with review/confirmation, last question and answer, optional personal summary, provider, timestamp, deduplication and JSONL export. Local storage is not encrypted. Heuristic privacy filter is not full anonymization. No real dataset or conversation content in Git.
- Scroll: stop only after stable actual bottom; overlap windows, allow lazy loading, bounded scan, report incomplete results. Registry cap 400. Real virtualized or nested scroll containers remain to validate.
- Auto-update default ON after manual baseline in same panel: 20 seconds quiet, 4–8 new messages, at least two assistant messages, at most 12,000 characters, local configured engine, no concurrent pipeline within the panel, navigator.locks required for auto. Manual fallback for large tails, re-created panel or missing local model. Does not reduce retained history, guarantee RAM savings, or prove streaming completion.
- Persistent IT/EN switch; partial localization of main panel and dataset. Settings, popup, full diagnostics and dynamic strings remain incomplete.
- Pilot patch integrated into source files on this branch rather than stored as a zip. Synthetic package tests rerun locally: 15/15 dataset, 18/18 scroll/eligibility. Branch-specific tests and full regression still require execution; no browser test yet.

## Before merge to main / v1.3
1. Fetch branch and create a separate local worktree; load its mindflow-extension folder unpacked, disabling the previous extension. Export data before changing extension IDs.
2. Run node scripts/test-pilot03-dataset.cjs and node scripts/test-pilot03-upgrade.cjs, node --check on changed JS, and complete baseline regression. Validate any fixture assumptions about panel controls.
3. Test long real chats on ChatGPT, Claude, Gemini and GLM: reach true bottom, lazy load, cancel, change chat, compare completeness and deduplication. No claim of complete collection on error.
4. Verify incremental checkpoints after initial manual build; local engine only, multiple tabs, streaming, errors, close/reopen, no duplicate work. Measure token size and memory.
5. Check dataset with 20 non-sensitive approved pairs, export, duplicates, privacy checks. Verify IT/EN and complete untranslated screens.
6. CEO explicitly approves merge and any subsequent release or deploy separately.

No public release. No training or provider API costs. Intended dataset use: personal reference only.


## RC1 — 2026-12-02
Candidate version 1.3.0, version_name 1.3.0-rc.1. Stable main unchanged. Added persistent SHA-256 checkpoint prefix anchors (no duplicate raw baseline); automatic updates can resume after reopening the panel if the prefix and active node still match. Manual update no longer re-collects when no new messages; refreshed baseline after manual multi-chapter update. Automatic summaries use direct local engine only, without service-worker fallback; changed sessions or changed captured prefix discard the result. Legacy graphs without anchors require a manual successful checkpoint before auto-update. Registry limit remains 400 messages; no incremental update at the cap. IT/EN preference shared across panel, options and popup, with main controls and common messages translated; long diagnostic texts and generated summaries remain incomplete. This is not a full localization claim. Initial remote branch: syntax 6/6, 28/28 pure-logic checks (18 scroll/eligibility and 10 dataset extraction/JSONL). Real Node suite and browser gates remain required; local clone unavailable in this environment (DNS failure). No training, no deployment, no merge.


## v1.3.0 — 2026-12-02 — CEO acceptance and release authorization
CEO reports RC1 works much better and approves main and publication, with the remaining language problem noted. New output-language instructions wired through direct summarize, planner, options test, and service-worker fallback; existing summaries are unchanged. Expanded progress/status translations, fixed Chrome packaging to include dataset.js and i18n.js, updated bilingual release notes/site and local dataset privacy disclosures. The language changes still need real-model acceptance; not all diagnostic strings are translated. No claim that all legacy tests passed. Release workflow is scoped to v1.3.0 only and gates publication on syntax, dedicated tests and archive integrity. No actual user dataset is versioned. No paid services authorized.


### Distribuzione ZIP diretta — 2 dicembre 2026
Archivio Chrome 1.3.0 costruito dai 24 file di distribuzione del commit b836df048b4ed95a9cad38d86d164693d76c8645, 566038 byte, CRC32 verificati durante l'assemblaggio, blob Git 754fd4231da706e801738de66b431c1ad27b1911. Pubblicazione tramite docs/downloads/ e link diretto README; il workflow Release resta separato. La release 1.2.2 rimane nello storico, non più in evidenza. Deploy Pages e tag v1.3.0 non ancora confermati.
