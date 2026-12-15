# Audio Editing Desk — Named Audio Projects QA

**Increment:** AED-FA04 | December 15, 2026

This update adds locally stored named projects to the Audio Editing Desk while retaining the existing editor, original recordings, mixer, timeline and approved styling.

## Before using the new project controls

Export a WAV mix and the edit-project JSON for any valuable song; separately download and retain every original recording. Browser-local storage is not a long-term backup.

The existing working project appears as **Original Studio Project**, and **cannot be deleted** using the new controls. New projects use separate saved checkpoints, so they do not require clearing the original one.

## User workflow

- **New project:** name it, then open its empty editing workspace.
- **Open:** choose an existing project and open it. The current workspace must save successfully first.
- **Rename:** change a saved project's display name without modifying its audio.
- **Duplicate:** create a separate saved copy. It includes the existing source recordings and consumes additional local browser storage.
- **Delete:** delete an **inactive**, non-legacy project only, with confirmation. Switch to another project before deleting the active one.

## Smoke test checklist

- [ ] Open the desk after merging; confirm the eight original recordings still appear in **Original Studio Project**.
- [ ] Create an empty project named “Test song A”; confirm it begins with zero originals and clips.
- [ ] Import a disposable short audio recording; confirm clip editing and playback work.
- [ ] Create “Test song B”; confirm Test song A's originals do not appear.
- [ ] Open Test song A and verify its recordings and timeline return.
- [ ] Refresh and verify the last active named project restores correctly.
- [ ] Rename Test song A; ensure it is still accessible and its audio is unchanged.
- [ ] Duplicate Test song A; verify its separate checkpoint restores.
- [ ] Delete the duplicate after switching away; ensure the original still opens.
- [ ] Confirm “Original Studio Project” deletion is blocked.
- [ ] Verify failed saves block project switching rather than discarding edits.
- [ ] Confirm deletion of an original affects only the currently active project.
- [ ] Confirm the recording library still supports download, delete, and importing into a free slot.
- [ ] Verify WAV export, JSON export, original-take downloads and Send current mix to Arrange.
- [ ] Check the UI at desktop and mobile widths (16px minimum labels, charcoal/cream contrast, 7px corners).

## Safeguards and limitations

- No automatic clearing of original recordings.
- Existing local checkpoints retain their original data; the first-run project index references rather than rewrites the legacy song.
- Named projects stay **in this browser and device**. They are not cloud-synced.
- Duplicate projects consume extra local capacity.
- Browser testing is required before considering AED-FA04 fully verified.
- Keep the original files independently backed up before intentionally deleting any project.
