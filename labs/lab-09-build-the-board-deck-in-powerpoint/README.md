# Lab 9: Build the H1 Board Deck in PowerPoint

**Topic 3 · Practical Applications and Case Studies · 50 minutes · Day 2 · v8.0 · 30 November 2026**

The board meets on 24 July 2026 and the CFO wants ten slides, not a three-page report. Copilot in PowerPoint will turn the finished H1 Board Report into a first draft in under a minute. Your job is the part the board pays for: every one of the ten key figures on the slides must match the report to the cent, starting with net profit of SGD 1,381,767.31.

**Learning outcome:** LO3: Review and adopt new GAI technologies by reviewing use cases in finance operations.     **Maps to:** A3
**You will produce:** `Quillmere-H1-Board-Deck.pptx` (8-12 slides with speaker notes) and `Quillmere-Deck-Number-Check.xlsx` with 0 mismatches.

## Before you start
- Sign in to PowerPoint and Word with the Microsoft 365 account with a Copilot licence your trainer assigned. Use **PowerPoint for Microsoft 365 desktop** if you have it; Lab 10 needs the desktop app.
- Download this lab's `data/` folder: `Quillmere-H1-Board-Report.docx` and `Quillmere-Deck-Number-Check.xlsx`.
- In OneDrive create `Quillmere-Copilot-Finance/Lab-09/` and upload both files. Copilot can only build from a file it can reach in OneDrive or SharePoint.
- No earlier lab output is needed. The report is the finished source; everything in it is synthetic. Step 6 uses your Lab 8 `Quillmere-Dashboard.xlsx` if you have it; otherwise use `Quillmere-H1-Chart-Data.xlsx` from Lab 10's `data/` folder.

## Key ideas
- **Create presentation from file** builds a draft deck from one Word document (or a PDF with a Microsoft 365 Copilot licence). Copilot reads the Word **Styles**: each Heading 1 tends to become a section, so a well-styled report gives a better deck.
- A generated slide is a claim about the source. Treat it like a junior's draft: tick every number against the report before it goes near a board.
- Copilot can add a slide, summarise the deck and write speaker notes. Microsoft retired the **Organize this presentation** command on 14 July 2025, so you organise with sections yourself.
- Dashboard to deck: Copilot builds slides from a Word or PDF file; it does not read your Excel dashboard. Verified values travel by copy and paste. A chart pasted as a **Microsoft Excel Chart Object** stays editable but is a copy; only a linked chart (Lab 10) follows the workbook.
- Board decks never invent approvals. "Proposed by management" stays proposed until the board decides.

## Steps

### 1. Check the source before you trust it
Open `Quillmere-H1-Board-Report.docx` from `Lab-09` in Word. Select **View > Navigation Pane**. You should see seven Heading 1 sections (1 to 7) and two Heading 2 sub-sections under section 4. Read section 1 and Table 1. Write down three numbers: net profit SGD 1,381,767.31, budget SGD 1,771,689.64, variance SGD -389,922.33. Close the report.

### 2. Create the deck from the report
In PowerPoint create a **Blank Presentation** and save it to `Lab-09` as `Quillmere-H1-Board-Deck.pptx`. Open Copilot: **Home > Copilot** (in newer builds the Copilot icon also sits at the lower right of the window). Select the suggested prompt **Create presentation from file**, or type **/** in the prompt box, and choose `Quillmere-H1-Board-Report.docx`. Then add the instruction below and send.
```text
POWERPOINT - COPILOT:
Create a board presentation of 8 to 10 slides from /Quillmere-H1-Board-Report.docx for the Quillmere board meeting of 24 July 2026. Use one slide per report section, write each headline as a claim with its number, and keep every figure exactly as written in the report, to the cent, in SGD. Add speaker notes on every slide naming the report section the content came from.
```
You should see a draft of 8 to 12 slides with a title slide and headlines drawn from the report's sections. Copilot drafts take 30 to 90 seconds. If it asks clarifying questions, answer: audience = board; length = 10 slides; template = none.

### 3. Read the draft as a sceptic
Click through every slide. Look for three failure types: a number that is rounded ("SGD 1.38 million"), a number that is not in the report at all, and a cause the report does not state. The classic trap: the report says Insurance Commissions fell SGD 140,729.60 short with the cause **to be confirmed**; a slide that explains why has invented it. Mark each slide you doubt by adding a comment (**Review > New Comment**) with the word `CHECK`.

### 4. Tick ten numbers against the source
Open `Quillmere-Deck-Number-Check.xlsx` in Excel. For each row N1-N10, find the figure on your slides and type it in **Value on your slide** (column E) and the slide number in column F. Column G turns `Match` or `MISMATCH`. If a figure is missing from the deck, leave E blank and note it. Fix every mismatch on the slide by typing the exact report figure. Repeat until **Mismatches (must be 0)** shows 0.

### 5. Add the slide the board will ask for
Ask Copilot for a cash slide grounded on the same report.
```text
POWERPOINT - COPILOT:
Add a slide after the cost slides titled "Cash held at SGD 6,824,283.24". Using only section 5 of /Quillmere-H1-Board-Report.docx, show operating, investing and financing cash flow and the net change in cash, each to the cent. Do not calculate any new figure.
```
Check: operating SGD 1,398,467.84, investing SGD -318,500.00, financing SGD -1,098,000.00, net change SGD -18,032.16. Add the four to the Number Check sheet if you want a second pass.

### 6. Bring the dashboard's evidence into the deck
Open your Lab 8 `Quillmere-Dashboard.xlsx` and set both selectors to **All** (net profit tile **1,381,767.31**). Click the **net profit by month, actual vs budget** chart and press **Ctrl+C**. In PowerPoint add a blank slide after the results slides, then select **Home > Paste > Paste Special > Microsoft Excel Chart Object** and **OK**. Give the slide a claim title with its number, for example "Net profit missed budget by SGD 389,922.33".
```text
POWERPOINT - COPILOT:
Write a two-line caption for the chart on this slide: what it shows and the scope (all teams, H1 FY2026, as at 30 June 2026). Use only the chart's own values and the report. Do not describe a cause.
```
Double-click the chart to prove it is editable, then press **Esc**. Add a speaker note: "Pasted from the Lab 8 dashboard at All/All on <today>; a copy, not linked." No Lab 8 file? Paste the **Revenue by Team** chart from `Quillmere-H1-Chart-Data.xlsx` instead and title the slide with its finding: Private Wealth was the only team ahead of budget.

### 7. Make Copilot summarise, then compare
```text
POWERPOINT - COPILOT:
Summarize this presentation in five bullet points. After each bullet, name the slide it comes from.
```
Compare the summary with section 1 of the report. If the summary says something the report does not (for example "costs are under control" or "the board approved the licence budget"), find the slide that caused it and correct that slide.

### 8. Organise the deck yourself with sections
Copilot's Organize command is retired, so build the structure by hand. In the slide thumbnails, click the first results slide and select **Home > Section > Add Section**; name it `Results`. Repeat for `Costs`, `Cash` and `Decision`. Then right-click a section name and choose **Collapse All** to see the board's journey in four lines. You will reuse these sections for the Summary Zoom in Lab 10.

### 9. Write speaker notes the CFO can defend
```text
POWERPOINT - COPILOT:
Add speaker notes to all slides. For each slide write 2 to 3 sentences the CFO can say aloud, then a final line "Source: Quillmere H1 FY2026 Board Report, section <n>, as at 30 June 2026." Use only facts on the slide or in the report.
```
Open **View > Notes** and read three notes. Each must end with a Source line. Notes on figures must match the slide.

### 10. Close on a decision, not an approval
Go to the last slide. It must be headed with a decision request, and both items must read as proposals by management. Ask Copilot to audit the claim language.
```text
POWERPOINT - COPILOT:
Review every slide in this presentation. List any sentence that states or implies the board, a committee or a person approved, endorsed or decided something. For each, quote the sentence and propose wording that keeps it as a proposal.
```
Apply the corrections you agree with. Save the deck.

## Check your work
- Number Check: 10 rows filled, **Mismatches = 0**; N1 net profit SGD 1,381,767.31, N3 variance SGD -389,922.33, N10 closing cash SGD 6,824,283.24.
- A dashboard chart pasted as an editable **Microsoft Excel Chart Object**, scope stated in its caption and notes.
- 8-12 slides, four sections (`Results`, `Costs`, `Cash`, `Decision`), a cash slide, and a closing slide that requests a decision.
- Every slide has speaker notes ending with a Source line and "as at 30 June 2026".
- No slide claims an approval; the licence budget and the payment approval gate are "proposed by management".
- No slide gives a cause for the SGD 140,729.60 Insurance Commissions shortfall; it reads "to be confirmed".

## If something goes wrong
| What you see | What to do |
|---|---|
| **Create presentation from file** is missing | Type **/** in the Copilot prompt box to open the file picker. If Copilot is not on the Home tab, sign in with the licensed account and restart PowerPoint. Still missing: open `Quillmere-H1-Board-Deck-CHECKPOINT.pptx` from Lab 10's `data/checkpoints/` folder and do Steps 3-10 on it. |
| The file is not listed in the picker | It must be in OneDrive or SharePoint, not just on your desktop. Upload it to `Lab-09` and wait a minute. |
| Copilot rounds figures ("SGD 1.4m") | Type the exact figure yourself. Then repeat the prompt with "keep every figure exactly as written, to the cent". |
| Copilot invents a cause or a forecast | Delete it. The report names causes for two lines only (licences stepped up 17.2% from April; the Quill Digital March campaign). Insurance Commissions is "to be confirmed" and must stay that way. |
| **Microsoft Excel Chart Object** is not offered in Paste Special | Use **Home > Paste > Keep Source Formatting & Embed Workbook**; if that is missing too, paste as a picture and label the slide "snapshot". |
| Speaker notes are not added | Select a slide and ask "Add speaker notes to this slide", or type them yourself; record "manual" in your evidence. |

## Stretch
Ask Copilot to create a second version of the deck for the Quill Digital team only, then use the Number Check sheet to prove which figures changed and which must not.

## Reflect
Which mismatch did you find that you would not have spotted by reading the slides alone, and what does that tell you about who signs off a Copilot-drafted board deck?
