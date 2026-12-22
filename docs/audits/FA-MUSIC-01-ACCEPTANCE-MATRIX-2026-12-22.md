# FA-MUSIC-01 — Preservation, testing and handoff matrix

**Status:** Test plan; not executed by creating this document.  
**Safety prerequisite:** Use disposable synthetic song projects and independent downloads. Never test deletion or migration using Jennifer's irreplaceable original takes.

## First decision gates

| Gate | Test | Evidence needed | Required result |
| --- | --- | --- | --- |
| G01 | Preserve baseline main branches, page list and backup-format fixtures | Exact commit SHAs, file list, synthetic fixtures | No edits to existing live pages in FA01 |
| G02 | Inspect and document Refrain project structure | Song Project `.refrain` spec and Studio Highway checkpoint payload | Fields, limits, original-source pointers, and checksum rules mapped |
| G03 | Inspect and document Ditty project structure | `ditty-project-v1` and `ditty-timeline-v1` validators | Fields, track/take IDs, source hashes, edit/structure/composition limits mapped |
| G04 | Check origins and message boundaries | Browser origin record and handoff design | No direct cross-origin window/IndexedDB assumption |
| G05 | Preserve source audio | Independent original files + verified hashes + restore demo | All original bytes unchanged after round-trip |
| G06 | Test Refrain Edit ↔ Arrange | Local synthetic WAV, separate project, mix and checkpoint | Switching tools retains project; export audible |
| G07 | Test Ditty Current Song → Multitrack → Composer → Samples | Synthetic voice and instrumental + saved `.ditty` | Same transport/timeline; no accidental replacement |
| G08 | Test competing tabs and interruption | Two tabs, stale revisions, mid-save reload | No silent overwrite or false 'saved' message |
| G09 | Test size/format/storage failures | WAV, MP3, M4A (where browser supports), corrupt file, storage quota | Error recoverable, previous song unchanged |
| G10 | Test portable formats | Refrain and Ditty independent imports/exports and migration adapters | Byte-for-byte originals; deterministic verified re-open |
| G11 | Test mobile/tablet UX | Desktop Mac Chrome; supported tablet browsers | Keyboard, touch timeline, mic permissions, scrolling, 16px+ text |
| G12 | Check transcription honesty | Melody JSON vs human-checked lyric transcript | Melody extraction does not claim words |
| G13 | Verify cloud/mentor feature states | Cloud contract and mentor readiness docs | PREPARED_NOT_COMMISSIONED and not-connected states visible |
| G14 | Verify regression status | GitHub Actions + manual browser QA | Distinguish static pass, synthetic browser pass, and human listening pass |
| G15 | Preserve old URLs during pilot | Refrain home, Studio Highway, apps, Ditty pages | No broken links, no forced redirect or loss of legacy originals |

## Proposed unified project requirements (not yet implemented)

- **Identity:** Stable opaque `songId`, schema version, revision, artist-controlled title and timestamps.
- **Original assets:** Immutable blob ID, declared mime/size, SHA-256, trusted provenance; no automatic deletion.
- **Editable arrangement:** Track/clip IDs, source ID, source in/out, timeline start, gain, mute, transitions and optional note events.
- **Lyrics:** Original human text, separate draft revisions and time-linked correction annotations; never guess words without transcript.
- **Composition:** Editable note/pattern representation separately from rendered WAV.
- **Artifacts:** Separate original, derived render, approved master, and optional public release.
- **Save/recovery:** Atomic or revision-guarded local checkpoint, explicit portable export, verified reopen, undo if supported, no claim of independent backup without readback.
- **Security:** Consent-driven media imports, content-type and size validation, verified cross-origin messages if used, no remote upload by default.
- **Migration:** Read-only format detection, preview, failure rollback and user confirmation; legacy import support maintained.

## Handoff sequence

1. **FA-MUSIC-01:** Review documentation audit and list any missing music repos or landing pages. No runtime mutation.
2. **FA-MUSIC-02A:** Create standalone, versioned canonical format proposal with side-by-side source schema map.
3. **FA-MUSIC-02B:** Build test-only adapter against **synthetic fixtures**, never migrating live user projects.
4. **FA-MUSIC-03:** Pilot one-page Studio shell around intact modules and verified shared song context.
5. **FA-MUSIC-04:** Add notation, sample design, lyrics, mentors, research and classroom routes with regression checks.

## Out of scope in FA01

No deployment changes, no app redirects, no live new Studio page, no modification of Refrain or Ditty IndexedDB, no real audio move, no STOS commissioning, no cloud account binding, no signing/licensing changes, no claimed lyric-to-text implementation, and no unverified link rewrites.
