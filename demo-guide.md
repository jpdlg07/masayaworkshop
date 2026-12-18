# Workshop demo guide — Take a Breath

A practical plan for a 25–30 minute workshop with video editors.
Prepared 17 December 2026. The shot design below is a proposed exercise, not a report of footage already generated or a tested FilmCraft integration.

## The recommendation
Show a short setup recording, then operate the already-connected FilmCraft app live. Use three stock clips for the reliable first edit. Prepare another three stock clips for repetition, or generate that second set in Higgsfield before the workshop if you have time.

The exercise is an unbranded outdoor mood film: mountains, forest details and a reveal. It uses no commercial products or prior client work. The HTML now displays an original SVG concept storyboard, not a finished film.

The teaching point is concrete: a human defines the brief; an agent edits an ordinary timeline; a reusable recipe makes another version; an editor checks whether it actually helped.

## What to show live
| Minutes | What the audience sees |
| --- | --- |
| 0–2 | Your finished, rehearsed 15-second example, followed by the raw clips. |
| 2–4 | FilmCraft’s bins, source/program views and editable timeline. |
| 4–6 | A 60–90 second setup recording, then the working connection. |
| 6–13 | Agent checks the project, imports three clips, places cuts and adds a title. |
| 13–17 | A title revision; select a clip and adjust it manually to prove it stays editable. |
| 17–22 | Reuse the approved recipe with a second set of footage, leaving the first sequence intact. |
| 22–26 | Optional: agent proposes cut points from longer clips; compare with the editor’s choice. |
| 26–30 | Playback, limits, total effort and discussion. |

If time is tight, skip the optional cut-selection challenge. Keep the core edit and second version.

## Installation and AI connection
Install and rehearse before the session. Record the download/installation process rather than making the audience wait for it.

FilmCraft’s official guide says an MCP-compatible assistant launches the installed CLI with the argument `mcp`. Register the actual executable by its full path, enable Settings → AI Integrations → Let AI agents use this window, and use the live-window connection for the demonstration. The exact assistant configuration screen depends on the assistant. Check the open project before sending edits.

Important: the guide currently says FilmCraft does not enforce its configured folder limits. A dedicated demo directory is a workflow convention, not a sandbox. Apply any real access restrictions through the assistant/OS configuration you have tested.

[Official FilmCraft agent setup and access limits](https://github.com/storytold/filmcraft/blob/main/docs/agents.md)

## Footage: stock first, generated scenes as an optional second set
Stock gives the edit a dependable starting point. Generating everything adds another production task before you have tested the editing automation.

Use individual source shots. Avoid feeding the agent a finished montage with embedded titles and music: that hides the assembling and revision work you want to demonstrate.

For Film A, prepare three clips with at least five clean seconds each:
1. Wide: misty mountains or a quiet valley.
2. Detail: wet fern leaves, rippling water or textured rock.
3. Reveal: an open ridge or a wider landscape with room for the closing title.

For Film B, prepare three different shots with the same roles. Keep a small set of rejects or alternate takes separately for the optional selection challenge.

Two source candidates from the same stock contributor:
- [Masungi mountain sunrise — Sergey Guk, Pexels](https://www.pexels.com/video/majestic-sunrise-over-masungi-mountains-36231859/)
- [Philippine Cordillera mountains — Sergey Guk, Pexels](https://www.pexels.com/video/breathtaking-view-of-philippine-cordillera-mountains-35985957/)

These are source-page candidates, not clips inspected frame by frame here. Preview motion, exposure, usable ranges and compatibility before choosing. The listings show 16:9 UHD footage at 59.94 fps. You still need a matching detail shot. Avoid implying that footage from different locations shows one continuous real journey.

Review the [Pexels licence](https://www.pexels.com/license/) and keep each source link with the downloaded file.

For the existing workshop recipe, prepare consistent 1920×1080, 30 fps working copies in your usual editor. Preserve intended playback speed; do not simply interpret high-frame-rate footage at a lower rate unless slow motion is intentional. Keep originals separately. The first demo can omit music; add sound only after the timeline operations work.

## The 15-second cut
| Timeline | Role | Picture | Title |
| --- | --- | --- | --- |
| 00:00–00:05 | Establish | Misty wide landscape | None |
| 00:05–00:10 | Notice | Small natural detail | None |
| 00:10–00:15 | Release | Open landscape reveal | TAKE A BREATH at 00:12–00:15 |

Five seconds per shot is a teaching constraint, not a claim that equal shot lengths create the best edit. After the controlled test, let the team discuss a stronger rhythm.

Use two sequence names: Film A and Film B. For the revision change TAKE A BREATH to STEP OUTSIDE. For Film B use FIND YOUR QUIET.

## Three levels of agent control
**1. Follow approved instructions.** You choose files, order and trim ranges. The agent builds the timeline. This tests reliable execution.

**2. Repeat the recipe.** Reuse shot order, durations, title position and timing with a new input list. The agent can run this recipe; the repeatable procedure is the automation. Do not call one spontaneous chat request an unattended production pipeline.

**3. Propose editorial choices.** Give longer sources and ask for candidate in/out points with reasons. Review the proposal, then let the agent make a new sequence. This tests judgment separately from command execution.

MCP control does not itself establish visual understanding. Before level 3, ask whether the assistant can inspect actual video/frames and audio in this setup. Metadata and filenames alone do not reveal a bad camera move or the best emotional moment. If it cannot inspect the pictures, supply a human-made shot log and call the exercise “selection from an approved shot log.”

## Folder setup
Suggested folder layout, already scaffolded under `demo-kit/`:

```text
demo-kit/
  footage/
    A/       A_01.mp4, A_02.mp4, A_03.mp4
    B/       B_01.mp4, B_02.mp4, B_03.mp4
    raw/     longer originals for the optional selection test
  references/    approved stills and moodboard
  projects/      new demo projects
  exports/       review copies
  plans/         approved recipe and proposed cuts
```

The folders are empty placeholders: no stock media has been downloaded, no Higgsfield generation has run, and no agent has been connected to FilmCraft by this website.

Use copies. Tell the agent to leave originals unchanged and write only new demo projects/exports. Those instructions do not create a permission boundary. For a hard boundary, use a suitably restricted assistant environment or separate OS account with access only to the demo material. Also check what your chosen assistant sends to its AI service; “local folder” does not by itself mean “processed only on this computer.”

## Copyable prompts

### Check access and connection
“Use the demo-kit folder I provide. First list the demo media and identify the open FilmCraft project. Tell me which editing actions are available. Also tell me whether you can inspect actual video frames and audio, or only filenames and metadata. Do not edit, delete, move, overwrite or upload files during this check.”

### Build the controlled edit
“Create a 1920×1080, 30 fps sequence named Film A. Import A_01.mp4, A_02.mp4 and A_03.mp4 from footage/A. Use the first five seconds of each, in that order, with straight cuts. Total duration: 15 seconds. Leave source files unchanged. Save a new demo project in projects. Report the clip order and timeline durations.”

This assumes you have prepared clean A clips whose first five seconds are approved. Use verified source in/out points instead if working from longer originals.

### Add the title
“Add TAKE A BREATH centered on Film A from 00:12 to 00:15, in white text. Keep the clip order and total duration unchanged. Save, then report the title text and timing.”

### Revise
“Change only the title text to STEP OUTSIDE. Keep its position, timing, style and all other edits unchanged. Save and report what changed.”

### Repeat
“Create a separate sequence named Film B using B_01.mp4, B_02.mp4 and B_03.mp4. Follow Film A’s settings, five-second shot lengths, straight cuts and title timing/style. Use FIND YOUR QUIET as the title. Leave Film A unchanged. Save and report both sequence durations.”

### Propose cuts — optional challenge
“Inspect the longer sources in footage/raw using the video/frame tools you actually have. Propose three continuous excerpts for a 15-second outdoor mood film: a wide, a detail and a reveal. Each excerpt must be five seconds. Prefer stable composition, coherent movement and a clean start/end. Avoid visible generation defects, abrupt camera jumps and near-duplicate compositions. Return filename, source in, source out, observed action, selection reason and uncertainty. Do not edit yet. If you cannot inspect the video, say so and request a shot log rather than guessing from names.”

### Execute reviewed cuts
“Use only the reviewed cut list in plans. Create a new sequence named Film A — selects. Preserve the earlier sequences and all source files. Report any unsupported operation or source range before substituting a different edit.”

These are rehearsal prompts, not guarantees that every installed build or assistant can complete every step. Confirm the tool response and play the timeline after each stage.

## Advanced Higgsfield preparation
Yes, creating your own scenes is worthwhile if you want an original visual direction and have time to prepare. Generate them before the workshop. Keep a stock-only rehearsal available so a generation problem cannot derail the editing lesson.

The following is a proposed production method for this particular film. It is not a promise that a model will obey every optical or timing instruction exactly.

### 1. Lock a small visual brief
Film: “Take a Breath.” A fictional, Philippine-inspired outdoor morning, without claiming to depict a specific real destination.
Feeling: restrained, quiet, inviting.
Look: damp deep greens, soft grey mist, pale warm highlights.
Light: early morning, diffuse light from screen-left.
Camera: deliberate and mostly stable.
Avoid: visible brands, commercial products, crowds, prominent faces, readable signage, impossible terrain changes and dramatic weather shifts.

Keep one aspect ratio: 16:9 for this workshop. Generate at the delivery ratio; cropping later changes shot composition and where the title fits.

### 2. Build a purposeful moodboard
Use six references, each with a named job:
- Environment: the kind of forest or ridge.
- Light: direction, softness and time of day.
- Palette: shadows, midtones and highlight colour.
- Composition: foreground/midground/background separation.
- Texture: wet leaves, rock, soil or mist.
- Motion: a short reference for camera speed, if the selected mode supports it.

A reference should control something specific. Do not ask a collage of unrelated places to be an exact location. Obtain references you are allowed to use, and retain their source notes.

### 3. Plan shots before generating
| Shot | Purpose and framing | Camera idea | What moves | Boundary strategy |
| --- | --- | --- | --- | --- |
| S01 | Establish scale. Wide mountain/forest view, roughly 24–28 mm look, horizon around upper third. | Very slow forward drift. | Mist and a small amount of foliage. | Start frame usually sufficient. |
| S02 | Bring attention to a detail. Close fern/dew view, roughly 70–85 mm look, separated background. | Locked camera. | One droplet or a slight leaf movement. | Start frame usually sufficient. |
| S03 | Open the space. Foreground ridge/rock with a valley beyond, roughly 35 mm look. | Short, slow lateral move revealing more valley. | Mist; foreground parallax follows the camera. | Start + end if a precise final composition matters. |

Lens numbers describe the intended look; they do not guarantee a physically exact lens simulation. Give visible instructions such as foreground scale, background separation and camera height. Higgsfield’s [prompting guide](https://higgsfield.ai/enterprise-help-center/platform/prompting) makes this distinction too.

Generate separate shots rather than a complete automatically edited montage. That leaves real assembling and trimming for the FilmCraft demonstration.

### 4. Approve the stills first
Create S01’s start frame and choose one version with believable depth and lighting. Use that approved look as the reference for the others.

Example S01 still prompt:
“Single cinematic 16:9 frame of a fictional Philippine-inspired mountain forest just after dawn. Layered tree-covered ridges recede into light mist. Damp dark-green foliage in the foreground, soft pale sunlight from screen-left, restrained contrast and natural texture. Wide 24 mm-style view from a stable eye-level lookout, horizon in the upper third, clear foreground, middle distance and background. Quiet atmosphere. No people, buildings, signage or text.”

For S02, preserve light direction and palette but ask for a close wet fern at leaf height, with one visible bead of water and a softly separated background. For S03, preserve the environment but put a stable rock/fern foreground in front of a valley that a small sideways camera move could reveal.

Reject stills with impossible branch intersections, incoherent rock shapes or contradictory shadows. Animation will not reliably repair a bad still.

### 5. Use first and last frames only when they help
A start frame defines a shot’s opening image. An end frame is useful when the landing composition matters. They are not mandatory for every shot, and different Higgsfield models/modes expose different controls.

For S03:
- Start: the foreground rock occupies roughly the right third; some of the valley is hidden.
- End: the camera has moved a short distance sideways; the same rock has shifted toward the edge and more valley is visible.
- Keep terrain, sky, weather, exposure and lens character consistent.
- Make the endpoint by editing or referencing the approved start image, not by generating an unrelated new valley.
- Do not demand a huge camera relocation in a few seconds.
- Do not make identical boundary frames unless a loop or nearly static shot is the intention.

For a simple dew insert, a start frame plus a clear action may be enough. Two frames cannot guarantee the motion between them is correct.

### 6. Choose the actual model and mode
Open Higgsfield’s Video workflow, choose a model whose current controls fit the shot, and check supported duration, aspect ratio, resolution, start/end inputs and audio.

For a first/end-frame test, the official model guide currently lists Kling 3.0 with both boundaries; Kling 3.0 Turbo is listed as start-only. Treat those as distinct choices. Use the selected workspace’s controls and displayed credit cost as the final check. Do not assume every model under one brand exposes the same inputs.

[Current Higgsfield model guide](https://higgsfield.ai/enterprise-help-center/platform/ai-models)

Cinema Studio is another route if you want a unified camera/style workflow. Its current guide describes a Director’s Panel and reference-based workflows. For this workshop, choose a single-shot result so that FilmCraft still does the editing. First/end-frame work does not require using every Cinema Studio feature.

[Cinema Studio guide](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-cinema-studio)

### 7. Animate with one clear camera move
Aim for about eight seconds per source shot where supported, so you can choose five usable seconds with handles. Set duration in the controls. Do not rely only on a number written in the prompt.

**S01 motion prompt**
“One continuous shot from the attached start image. The camera drifts slowly forward over eight seconds with no change in lens character or horizon tilt. Thin mist moves gently through the distant valley; nearby leaves move only slightly in a light breeze. Maintain the same ridge shapes, trees, lighting direction and exposure throughout. No cuts, speed ramps, new objects or text.”

**S02 motion prompt**
“One continuous close-up from the attached image. The camera is locked. A single bead of water slowly gathers and drops from the fern tip; the leaf makes one small natural movement and settles. Keep the same leaf structure and background. Soft light remains steady. No camera push, focus pumping, extra droplets appearing suddenly, cuts or text.”

**S03 motion prompt**
“One continuous shot connecting the attached start and end frames. Move the camera slowly sideways so the near rock shifts toward the edge and the valley is gradually revealed. Preserve the same terrain, plants and lighting. Let foreground parallax come from the camera move; the landscape must not reshape itself. Ease into the final composition and hold briefly. No zoom, cuts, teleportation, dramatic weather change or text.”

If a control already specifies the camera move, keep the wording consistent with it. For this simple edit, turn generated audio off where supported, or remove it from the working copies and build sound separately.

### 8. Review the whole clip, then change one variable
Check opening, middle and ending, and watch the entire motion at normal speed:
- Has the terrain kept its shape?
- Is the camera moving, or is the scene stretching?
- Does a droplet move continuously rather than pop in/out?
- Do leaves split, duplicate or freeze?
- Does exposure or white balance jump?
- Are there at least five clean seconds?
- Can the next shot cut in without a distracting change of light or direction?

If the camera move fails, simplify that movement first. If the scene changes identity, strengthen the approved reference and reduce the requested transformation. If motion is frozen, specify what should move rather than asking to preserve absolutely everything.

Try two drafts for the representative shot, choose a direction, and keep a small retry budget. Do not generate every shot repeatedly before you know whether the first one meets the brief. Keep notes of cost and failed attempts if you want an honest production comparison.

### 9. Prepare the editing handoff
Export approved individual clips. Keep raw generations outside the A/B working folders. Save clean working copies whose first five seconds are usable, with consistent settings, as A_01…A_03 or B_01…B_03. Keep a shot log with original filename, source range, origin (stock or generated), role, visible issues and approval status.

Then run the FilmCraft steps. Once the controlled recipe works, give the agent the longer raw clips for the separate cut-selection challenge.

## What has actually been prepared here
- Updated local HTML presentation and Workshop wordmark.
- Original SVG storyboard, clearly marked as a concept.
- This production and demonstration guide.
- Presenter notes and a blank folder scaffold.

No FilmCraft setup, footage downloading, Higgsfield generation, account connection or paid action was performed.
