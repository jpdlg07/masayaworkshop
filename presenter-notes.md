# Craft, Amplified — Workshop
## ArtCraft · FilmCraft · AI editing and its limits

25–30 minutes · for video editors in the Philippines

### Purpose
Test whether an AI assistant can reduce repetitive editing work while leaving an ordinary, editable timeline. Use an unbranded outdoor film called **Take a Breath**. The presentation’s SVG is a concept storyboard; source footage still needs to be chosen or generated.

See [the detailed demo and Higgsfield shot guide](demo-guide.md) for footage links, local-folder setup, advanced generation prompts and the optional cut-selection exercise.

### Run of show
| Time | What to show |
| --- | --- |
| 2 min | A finished, rehearsed 15-second outdoor edit and its raw source clips. |
| 2 min | FilmCraft’s bins, monitors and editable timeline. |
| 2 min | A short installation recording and the already-working AI connection. |
| 7 min | Check the project, build three five-second shots, add a title on the last three seconds. |
| 4 min | Revise the title and demonstrate manual timeline adjustments. |
| 5 min | Repeat the recipe with new footage in Film B, preserving Film A. |
| 4 min | Optional: review the agent’s proposed cuts from longer clips. |
| 4 min | Discuss limits, total time, corrections and cost. |

### Host notes by screen
**1. Craft, Amplified**
“Which editing task do we keep repeating? Today we’ll test a short outdoor film, a title revision and a second version with new footage.”

**2. Three parts**
“ArtCraft is the tool family. FilmCraft is the editor. The AI agent operates the tools. Automation means reusing a set of instructions. We still make the final editorial call.”

**3. Give an instruction**
Show the connection you already rehearsed. Use the open-window mode so changes are visible. Keep configuration details in the guide. Explain that a local demo folder helps organize the work but does not itself limit the agent’s permissions.

**4. Take a Breath**
“Wide shot, small detail, open reveal. Three five-second clips and a title on the last three seconds.”
The page shows a storyboard, not a completed film. Start with stock for the reliable demo; prepare generated scenes beforehand if using them.

**5. Ask. Edit. Review.**
The page is an illustration. Run the prompts below in the actual rehearsed FilmCraft setup. Check the timeline after each stage. Make a small manual adjustment so the team can see that clips remain editable.

**6. Same format, new footage**
“Same format, bagong footage. Mas mabilis ba?”
Measure the whole task: setup, waiting, fixes and review. An agent completing one edit is assistance. Reusing the approved recipe across another set is the automation experiment.

**7. Limits**
Discuss the exact problems encountered in rehearsal. File access does not automatically give an assistant the ability to understand video. Before asking it to choose the best cuts, confirm it can inspect actual frames or supply a human-reviewed shot log.

**8. Would you send it?**
Check terrain, water, leaves, camera movement and continuity. “Maganda ang frame—but does the whole shot hold up?” Evaluate the full clip and final export, not just the opening still.

**9. One useful test**
Ask each editor for one recurring task. Choose a small test and define what must stay correct. The downloadable guide contains a stock route and an advanced Higgsfield route.

The Taglish cues are optional. Use the language the particular team is comfortable with.

### Before presenting
- Prepare two sets of three source clips, each with at least five clean seconds.
- The practice recipe uses 1920×1080 at 30 fps. Prepare consistent working copies and keep originals separately.
- Use copied material in the dedicated demo-kit folder.
- Rehearse the exact installed editor, assistant and commands twice.
- Keep a local recording of a successful run.
- Play an actual export before presenting.
- Record the total effort and actual assistant/generation charges if comparing cost.
- If a live step fails, use the recording and explain the failure.

### Rehearsal prompts
**Check**
Check the open FilmCraft project. Tell me its name and which editing actions you can use. Do not change anything yet.

**Build**
Create a 1920×1080, 30 fps sequence named Film A. Import A_01.mp4, A_02.mp4 and A_03.mp4 from the demo folder. Use the first five seconds of each, in that order, with straight cuts. Total: 15 seconds. Save the project.

**Title**
Add the title “TAKE A BREATH” centered over the final three seconds of Film A. Use white text. Keep the clip order and duration unchanged. Save the project.

**Revise**
Change the title in Film A to “STEP OUTSIDE.” Keep the timing and all other edits unchanged. Save the project.

**Repeat**
Create Film B as a new sequence with the same settings as Film A. Use the first five seconds of B_01.mp4, B_02.mp4 and B_03.mp4, in that order, with straight cuts. Copy the title style and timing. Use “FIND YOUR QUIET.” Keep Film A unchanged. Save.

Use the demo-kit folder as the demo folder. Before executing, tell the assistant where to read source clips and where to save new projects and exports. These prompts require rehearsal; they do not guarantee that every installed build or assistant supports every step.

### Optional editorial-choice test
Ask for a cut list before edits: filename, source in/out, observed action, reason and uncertainty. Approve the list, then have the agent build a new sequence. Preserve the controlled version so the two can be compared. If the assistant cannot inspect frames, use a shot log and describe the test accurately.

### Sources
Checked 17 December 2026:
- [FilmCraft product page](https://www.getartcraft.com/apps/filmcraft)
- [FilmCraft repository and status](https://github.com/storytold/filmcraft#status)
- [FilmCraft agent setup and access limits](https://github.com/storytold/filmcraft/blob/main/docs/agents.md)
- [Higgsfield model guide](https://higgsfield.ai/enterprise-help-center/platform/ai-models)
- [Higgsfield Cinema Studio](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-cinema-studio)

### Controls
P toggles presentation mode. Left/Right changes chapters. N toggles notes. Esc exits. Notes appear on the shared screen. The website does not connect to FilmCraft or an AI service.
