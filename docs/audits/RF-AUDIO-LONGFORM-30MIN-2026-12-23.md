# Long-form recordings — incremental preservation rollout

**Status:** Implementation review; no live/browser/audio acceptance asserted.

## Source audit findings
The Audio Editing Desk hard-coded `MAX=600`, rejecting recordings longer than 10 minutes, and accepted 50 MiB original files. The Vocal Transcription Studio had both a 600-second decoder ceiling and 50 MiB cap. Timed melody JSON and Harmony's Haven importer independently enforced 600 seconds. The Refrain Recording Booth uses MediaRecorder with per-second recoverable chunks; no equivalent explicit ten-minute rejection was found.

## First increment (this PR)
- Raise Audio Editing Desk's **take and timeline** limit to 30 minutes (`MAX=1800`), with 128 MiB per source and eight-take limit retained.
- Raise Vocal Transcription Studio analysis/import to 30 minutes and 128 MiB; keep original local processing, analysis cancellation and validation. Allow up to 9,000 melody notes.
- Raise Harmony's Haven import validation for RefrainVocalMelody JSON to 30 minutes and 9,000 notes. Keep existing staff composition limits, timing units, and score validation.
- Do **not** rewrite the Studio Highway checkpoint, original audio library, deletion confirmation, or any source recording.

## Memory and export limits that remain
This change **does not promise** that 30 minutes of uncompressed WAV, a 30-minute *mix export*, or the full Studio Highway handoff will work on every device. A stereo 44.1-kHz, 16-bit PCM 30-minute file is about 303 MiB, exceeding this first-phase per-file cap. Uncompressed Web Audio mixing can temporarily allocate several times the final WAV size; processing is especially constrained on tablets. The editing desk still holds the full decoded source in memory, and the arranger handoff has a separate 100 MiB limit.

**Next engineering step:** memory-bounded chunked rendering and an opt-in long-form source library with tested large-file recovery. Do not remove all size limits by increasing numeric constants. Never silently discard the original file or claim a backup that has not been written and re-opened.

## Acceptance gates
1. 9:59, 10:01, 20:00 and 30:00 duration boundaries; 30:01 must receive a helpful error.
2. 128 MiB import boundary; oversize rejected before decode; original file unchanged.
3. WAV/MP3/M4A (supported browsers), mono and stereo. Explicit error on browser decode failure.
4. Reopen local checkpoint with all original takes, undo, voice lanes, and source hashes.
5. Import/export melody JSON 30:00, 9,000 notes; 9,001 must be rejected.
6. Audio playback, transcript/notes, waveform zoom and seek at 20:00–30:00.
7. Memory and export behavior on current desktop and tablet; no false promise of full-length WAV render.
8. Existing older projects, 10-minute songs and the Studio Highway editor-to-keyboard flow remain compatible.

Do not merge until tests and manual browser acceptance match intended user devices.
