# FA-MUSIC-01 — Refrain / Ditty cross-repository forensic topology

**Date:** 2026-12-22  
**Type:** Read-only source audit and preservation plan; this PR changes documentation only.  
**Scope:** `vervenveda/the_refrain.github.io` (main), `artist1970/Ditty.github.io` (main), `KhaemenesAcademy/Refrain-Account-Cloud` (main), plus the publicly accessible Refrain homepage.  
**Goal:** One artist-facing Complete Music Studio without deleting, replacing, or silently migrating existing source recordings or projects.

## Findings — verified in source

### F01 — Existing Refrain music routes

| Route | Primary role | Evidence / limitations |
| --- | --- | --- |
| `index.html` | Music House front door with eleven room links | Includes shared VNV shell, record/edit/arrange hero links, My Refrain favourites |
| `apps/studio-highway.html` | Existing two-tab Refrain mini-workspace | Two same-origin iframes: `audio-editing-desk.html` and `pro-keyboard_index.html`; switches between them with checkpoint and editor-mix handoff |
| `apps/recording-booth.html` | Microphone/device capture and take review | Uses MediaRecorder; independent record and recovery UX |
| `apps/audio-editing-desk.html` | Clip timeline, originals, edit/mix and local project management | Uses `assets/refrain-studio-highway.js` IndexedDB checkpoint; explicit original-file download and guarded deletion |
| `apps/vocal-transcription.html` | Single-voice **melody note** extraction and review | Local Web Audio analysis, timed melody JSON. **Not speech-to-text or sung-word lyric transcription**; original audio not stored by this application |
| `apps/pro-keyboard_index.html` | Harmony's Haven 88-key instrument, practice and arrangements | Keyboard-specific recovery and audio bridge, not a unified Ditty project |
| `apps/the-staff_index.html` | Staff notation / playback | Local composition flow |
| `apps/composer_studio_index.html` | Little Composer Studio | Standalone composition / learning flow |
| `apps/song-project.html` | Project metadata, lyrics, files, ownership and portable backup | Uses `assets/song-project-app.js` and `assets/song-project.mjs`; local ownership declaration is not an official certificate |
| `apps/music-cloud.html` | Local library, backup references and collection management | **Not** an operating remotely hosted Music Cloud service |
| `apps/ARSHIF_Music_Hall_Resources_Updated_index.html` | Research, glossary, timeline, practice and resource routes | Keep as educational/research module rather than replacing with editor |
| `education/Music 101 Workshop_index.html` | Foundational music course | Ten-module education path |
| `education/Music 201 Workshop_index.html` | Advanced theory course | Twelve-module education path |

### F02 — Existing Ditty routes and modules

| Route / module | Role | Preservation note |
| --- | --- | --- |
| `index.html` | Sovereign Music Studio dashboard with Current Song | Independent site origin and top-level song project |
| `original-studio.html` | Legacy original recorder retained as an accessible route | Do not replace or drop legacy recorder before migration tests |
| `multitrack.html` | Voice/music and derived arrangement transport/mix | Coordinates with Ditty Current Song store and timeline |
| `sovereign-composer.html` | Pattern composition, instruments, renders and arrangement | Editable composition state requires an explicit source/project bridge |
| `samples-sound-design.html` | Waveform processing and samples | Sample library storage separate from Current Song; no silent import |
| `song-structure.html` | Sections, song planning, time/meter reference | Some section-to-audio times remain estimates rather than detected boundaries |
| `creative-circle.html` | Artist-selected mentor roles | No verified live generative Eiren/Moirai/Zelle assistant endpoint |
| `active-song-store.js` | Same-origin Current Song persistence | IndexedDB `ditty_active_song_v1`, store `records`; revision guarded |
| `ditty-project.js` | Portable song schema and source codec | `ditty-project-v1`, original-source hashes, edit limits |
| `timeline-model.js` | Positions, splits, trims, gains, mute | `ditty-timeline-v1`, max 128 clips and 3,600 seconds |
| `timeline-audio.js` | Transport/playback for positioned source clips | Shared scheduler, not cross-repository state by itself |

### F03 — Two storage and project authorities, not one

**Refrain:** `assets/refrain-studio-highway.js` uses IndexedDB `refrain-studio-highway-v1` / `projects`. Audio Editing Desk saves to its local project record and maintains a source-preserving source-file library; other Refrain applications hold their own related states. Song Project packages use Refrain's own format/modules and backup flows.

**Ditty:** `active-song-store.js` uses IndexedDB `ditty_active_song_v1` / `records`. The portable `.ditty` project is schema `ditty-project-v1` and may embed source audio, timeline, edits, structure and composition. It validates original-source SHA-256 checksums. Ditty's song ID/revision guard does not confer ownership of the Refrain editing session.

**Integration hazard:** `vervenveda.com` Refrain pages and `artist1970.github.io` Ditty pages are different browser origins. Their IndexedDB cannot be shared directly, and the existing Studio Highway direct `contentWindow` function calls between same-origin Refrain frames do not become safe cross-origin calls simply by changing an iframe URL.

**Consequence:** No silent IndexedDB copying, global-state aliasing, cross-origin DOM access or automatic format conversion. Compare both archive formats first and build an explicit, versioned and opt-in import/export adapter with recoverable source files.

### F04 — Studio Highway is currently two frames, not full unification

`studio-highway.html` maintains Edit/Arrange views as two iframes, asks the editor to checkpoint through `RefrainEditorCheckpoint`, then sends its mix through `RefrainEditorSendMix` and loads it via `RefrainArrangeLoadEditorMix`. Its flow transfers an audible reference mix, **not** an editable Ditty-style timeline and complete song project. Its failure handling and the source-preserving edit project should be retained until replacement passes equivalent QA.

### F05 — Speech transcription is a distinct prospective module

`vocal-transcription.html` estimates **pitches / notes** using local audio analysis and exports timed melody JSON; it does not yield verbatim words from singing. A future lyrics transcription panel needs separate consent, privacy, language, timing, error review, offline-capability disclosure and distinguishable instrument/spoken/sung sections. Never present pitch analysis as lyric recognition.

### F06 — Music Cloud commissioning boundary

`KhaemenesAcademy/Refrain-Account-Cloud` declares `PREPARED_NOT_COMMISSIONED`: contracts and synthetic tests exist, but **no** authorized production cloud service, endpoints, real-user accounts, durable remote store, or real music uploads. Refrain's Music Cloud UI is currently a local collection/library. Do not label files 'cloud saved' or 'remotely backed up' from a browser-local write. Do not commission storage or STOS interfaces as part of the consolidation.

### F07 — Genre/instrument and mentor requirements

- Preserve Harmony's Haven, The Staff, Little Composer, Ditty's sample editor, the Refrain recorder, Music 101/201 and ARSHIF Music Hall as independent working engines while designing new module adapters.
- Ditty README describes optional network soundfont retrieval; a true offline studio must expose the offline-synth fallback and identify network-dependent modes accurately.
- Ditty's AI readiness register explicitly records that live generative mentor integration has **not** been proven. Do not imply direct live Eiren/Moirai/Zelle services without a separate authorization, consent, and end-to-end test.

## Risks and severity

| ID | Risk | Severity | Required mitigation |
| --- | --- | --- | --- |
| R1 | Original takes or local project lost during project migration | Critical | Immutable source hashes; verified independent backup + readback + restore; no overwrite |
| R2 | Existing Refrain and Ditty edits silently diverge | Critical | Single canonical version/revision policy; conflict rejection; explicit import and save |
| R3 | Cross-origin iframe assumes same-origin direct access | High | Documented message protocol only if needed, explicit origin verification, no untrusted payload execution |
| R4 | One editor's exported WAV differs from displayed clip positions | High | Same clip scheduler for playback and offline export; listen and compare generated files |
| R5 | Browser quota, large WAV or tablet memory exhaustion | High | Strict size limits, quota/error reporting, bounded memory, non-destructive cancellation |
| R6 | False cloud preservation or mentor/transcription feature claim | High | Honest capability status; no production cloud or lyric STT without verified backend |
| R7 | Keyboard/notation/educational tools regress after consolidation | Medium | Preserve old routes and independent tests; progressive module activation |
| R8 | Multiple page shells and toolbars conflict | Medium | Use existing Refrain/VNV canonical components; do not duplicate translator/toolbars |

## Coverage and verification limits

Source files, existing audit docs, and publicly available Refrain HTML were inspected. This audit **does not** certify a live browser session, successful microphone capture, Mac/tablet permissions, real WAV/M4A decode, Ditty origin availability in this audit environment, or complete playable audio / export fidelity. Neither repo's production project storage was accessed, altered, or migrated. Automated tests identified in repositories do not substitute for live human listening on representative devices.

## Recommended next phase

**FA-MUSIC-02 — Canonical Song Project Contract (proposal first).** Inventory exact JSON fields, binary-source policies, project limits and checksum semantics for both archives; define versioned mapping and explicit import dry-run; preserve legacy support. The acceptance matrix is in [FA-MUSIC-01-ACCEPTANCE-MATRIX](./FA-MUSIC-01-ACCEPTANCE-MATRIX-2026-12-22.md). No UI cutover before gates pass.
