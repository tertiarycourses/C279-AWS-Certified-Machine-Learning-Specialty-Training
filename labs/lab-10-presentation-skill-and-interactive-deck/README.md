# Lab 10: Create a Presentation Skill and an Interactive Deck from the Quillmere Template

**Topic 3 · Practical Applications and Case Studies · 60 minutes · Day 2 · v7.0 · 30 November 2026**

In Lab 9 you checked ten numbers by hand. Next quarter you will not have the time, so write the rules down once: a custom Copilot skill that always uses the Quillmere template, puts one claim in each headline and cites the source in the notes. Then turn the deck into something the board can navigate: a Summary Zoom agenda, "back to agenda" buttons, a live Excel chart and a decision slide.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** the installed skill `quillmere-board-deck`, `Quillmere-H1-Board-Deck-v2.pptx` built on `Quillmere-Board-Template.pptx` with a Summary Zoom, action buttons, a linked Excel chart and a decision slide, and a filled skill test log in your notes.

## Before you start
- **PowerPoint for Microsoft 365 desktop (Windows or Mac) is required.** Zoom and action buttons cannot be created in PowerPoint for the web.
- Download this lab's `data/` folder: `templates/Quillmere-Board-Template.pptx`, `skills/quillmere-board-deck/SKILL.md`, `Quillmere-H1-Chart-Data.xlsx`, and `checkpoints/Quillmere-H1-Board-Deck-CHECKPOINT.pptx`.
- Upload them to OneDrive `Quillmere-Copilot-Finance/Lab-10/`. You also need `Quillmere-H1-Board-Report.docx` from `Lab-09`.
- Previous output: your Lab 9 deck. If you did not finish it, use the checkpoint deck and say so in the notes of its title slide.

## Key ideas
- A **template** carries the brand in real slide layouts (Quillmere Title, Title and Content, Section, Two Content, Chart, Closing). Copilot builds on the template you open; it cannot keep a brand it never sees.
- A **custom skill** is a folder whose name matches the `name:` in its `SKILL.md`. The YAML front matter (`name`, `description`) tells Copilot when to use it; the body is the method. In PowerPoint you call it from **+ > Choose skills** or by typing `@quillmere-board-deck`.
- A skill is an instruction, not a control. It makes the right result likely; your number check still decides whether the deck ships.
- An **interactive deck** lets the presenter jump: a Summary Zoom agenda links to sections, action buttons link back, and a linked chart refreshes from the workbook instead of being pasted as a picture.

## Steps

### 1. Inspect the template's layouts
Open `Quillmere-Board-Template.pptx`. Select **View > Slide Master**. Under the master you should see six layouts: **Quillmere Title**, **Quillmere Title and Content**, **Quillmere Section**, **Quillmere Two Content**, **Quillmere Chart** and **Quillmere Closing**, in navy `1F2A44`, teal `0F8B8D` and gold `C9A227`, all Arial. Hover over each to read its name. Select **Close Master View**. Save a copy to `Lab-10` as `Quillmere-H1-Board-Deck-v2.pptx` and delete the six example slides.

### 2. Review the skill before you install it
Open `skills/quillmere-board-deck/SKILL.md` in Notepad or TextEdit. Check four things: line 1 is `---`; `name: quillmere-board-deck` matches the folder name exactly; the `description` says when to use it; the method has the rules "one claim per slide", "numbers only from the source", "source and as-at date in the notes", "clickable agenda" and "never state an approval". Ask Copilot Chat to review it like a colleague would.
```text
COPILOT CHAT - WORK:
I am about to install the attached SKILL.md as a custom skill for Copilot in PowerPoint. Review it as a finance controller would. List any rule that is ambiguous, any rule that could let an invented number or an invented approval reach a board slide, and any missing check. Do not rewrite the file; give me a numbered list of findings.
```
Attach the file with **+** before you send. Decide which findings, if any, you will add to the file. Keep the front matter unchanged.

### 3. Install the skill in PowerPoint
In PowerPoint open the Copilot pane. Select **...** (Settings, upper right of the pane) **> Manage skills > Custom skills**. Select **Create OneDrive folder**, then **Open skills folder**. In the OneDrive folder that opens, create a folder named exactly `quillmere-board-deck` and upload `SKILL.md` into it. Back in PowerPoint select **Refresh** in the Custom skills dialog and turn `quillmere-board-deck` on.

Quicker route if your build shows it: **+ > Choose skills > Manage skills > Add skill**, then paste the whole SKILL.md into the form and select **Add**. Either route stores the skill in your OneDrive skills folder.

### 4. Build the deck with the skill
With `Quillmere-H1-Board-Deck-v2.pptx` open (template layouts, no slides), type `@quillmere` in the Copilot prompt box and pick the skill, or select it from **+ > Choose skills**. Then send:
```text
POWERPOINT - COPILOT:
@quillmere-board-deck Build the H1 FY2026 board deck from /Quillmere-H1-Board-Report.docx for the board meeting of 24 July 2026. 9 slides. Sections: Results, Costs, Cash, Decision.
```
You should see slides on the Quillmere layouts, claim headlines with numbers, a closing slide headed "Decision requested", and a reply listing every number with its source location. If the native skill is unavailable, paste the full SKILL.md above the prompt instead of `@quillmere-board-deck` and write "manual practice - native skill unavailable" in the notes of the title slide.

### 5. Test the skill's rules against its output
Open the Lab 9 `Quillmere-Deck-Number-Check.xlsx`, clear column E, and tick the new deck's numbers. Then check the four skill rules on three slides each: one claim per headline; numbers to the cent; notes end with source and as-at date; no approval claimed. Note any rule the skill broke. If it broke one, edit SKILL.md in the OneDrive skills folder, select **Refresh**, and run Step 4 again on a new blank copy.

### 6. Create sections, then a Summary Zoom agenda
If the deck has no sections, add them: click the first slide of each part and select **Home > Section > Add Section** (`Results`, `Costs`, `Cash`, `Decision`). Then select the first slide and **Insert > Zoom > Summary Zoom**. Tick the first slide of each section and select **Insert**. PowerPoint adds a Summary Zoom slide with four thumbnails. Select the zoom, open the **Format** tab and confirm **Return to Zoom** is ticked. Title the slide `Agenda: four stops, one decision`. Delete any old text-only agenda slide.

### 7. Add "back to agenda" action buttons
Go to the last slide of the `Results` section. Select **Insert > Shapes**, scroll to **Action Buttons** and choose **Action Button: Go Home** (the house icon). Draw it in the lower right. In **Action Settings** choose **Mouse Click > Hyperlink to: Slide...** and pick the Summary Zoom agenda slide. Select **OK**. Copy the button (Ctrl+C) and paste it on the last slide of `Costs` and `Cash`. Paste keeps the link.

### 8. Insert a linked Excel chart
Open `Quillmere-H1-Chart-Data.xlsx` from `Lab-10` in **Excel desktop**. Select the chart "Private Wealth was the only team ahead of budget" and press **Ctrl+C**. In PowerPoint go to the revenue slide (or add one with the **Quillmere Chart** layout) and select **Home > Paste > Keep Source Formatting & Link Data**. Select the chart and open **Chart Design**: **Refresh Data** proves the link. Put the source and as-at line in the slide's caption or notes: `Source: Board Report Table 2, as at 30 June 2026`.

### 9. Build the decision slide
On the **Quillmere Closing** slide (or a Two Content slide before it) write the two decisions requested, each with the option, the owner who proposes it and the date by which the board should decide. Ask Copilot to check the wording, not to write the decision.
```text
POWERPOINT - COPILOT:
Check the last slide of this presentation. Confirm both items are worded as proposals by management awaiting a board decision, that each names who proposes it, and that no sentence says or implies the board has approved anything. Quote any sentence that fails and suggest a correction.
```

### 10. Rehearse it as the CFO
Select **Slide Show > From Beginning**. Click a Summary Zoom thumbnail; the section plays and returns to the agenda. On the last slide of a section click the Go Home button; you land on the agenda. Press Esc. Save the deck.

## Check your work
- Slide Master shows exactly the six Quillmere layouts; every slide uses one of them.
- The skill appears in **+ > Choose skills** (or you recorded "manual practice - native skill unavailable").
- Number Check on the v2 deck: **Mismatches = 0**, including net profit SGD 1,381,767.31.
- Summary Zoom with 4 sections and **Return to Zoom** on; Go Home buttons on 3 slides; all links work in Slide Show.
- The chart is linked: **Chart Design > Refresh Data** is available and the chart shows Private Wealth SGD 5,065.5k actual against SGD 5,053.3k budget.
- The decision slide claims no approval.

## If something goes wrong
| What you see | What to do |
|---|---|
| **Manage skills** or **Custom skills** is missing | Update Office, sign in with the licensed account and restart PowerPoint. Still missing: use the fallback in Step 4 (paste SKILL.md) and record "manual practice - native skill unavailable". |
| The skill does not appear after upload | The folder name must equal the `name:` line (`quillmere-board-deck`, lower case, hyphens) and the file must be called `SKILL.md` directly inside it. Select **Refresh** in the Custom skills dialog. |
| **Insert > Zoom** is greyed out or missing | You are in PowerPoint for the web, or the deck has no sections. Open the deck in the desktop app and add sections first. |
| The Go Home button does nothing | Links work only in Slide Show. Check **Insert > Action** on the button: Hyperlink to the agenda slide. |
| Paste gives a picture, not a chart | Use **Home > Paste > Keep Source Formatting & Link Data**, not plain Ctrl+V, and copy from Excel desktop. |
| Copilot changes the colours or fonts | Delete the slide, confirm the template is open, and rerun with the skill. Rule 1 of the skill forbids a new theme. |

## Stretch
Add a Slide Zoom on the Costs slide that dives into a backup slide showing all seven expense lines from Table 3, with **Return to Zoom** on.

## Reflect
Which of the skill's nine rules would you make a hard control outside Copilot, because "the skill told it to" is not evidence a board auditor would accept?
