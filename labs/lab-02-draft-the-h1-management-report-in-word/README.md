# Lab 2: Draft the H1 FY2026 Management Report in Word

**Topic 1 · Introduction to Generative AI and Its Foundations in Finance · 50 minutes · Day 1 · v8.0 · 30 November 2026**

Daniel Rahman needs the H1 FY2026 management report before the board pre-read goes out. You will draft it in Word with Copilot from the approved results pack, reshape it for a CFO, and then do the part no model does for you: tick every figure against the source workbook until net profit reads SGD 1,381,767.31 everywhere it appears.

**Learning outcome:** LO1: Support Artificial Intelligence (AI) and Generative AI innovations to champion organisation-wide innovation.     **Maps to:** K2 · A1
**You will produce:** `Quillmere-H1-FY2026-Management-Report-<lastname>.docx` with a completed Appendix A number check.

## Before you start
- Signed in at **m365.cloud.microsoft** with your Copilot-licensed account (see `labs/TENANT-RESOURCES.md`).
- Download this lab's `data/` folder and upload all three files to OneDrive `Quillmere-Copilot-Finance/Lab-02/`:
  - `Quillmere-H1-FY2026-Results-Summary.xlsx`: the approved workbook, your verification source (sheets P&L, By Team, Monthly, Cash Flow, Balance Sheet, Control)
  - `Quillmere-H1-FY2026-Results-Pack.docx`: the same approved figures as a Word document, for Copilot to read
  - `Quillmere-Report-Template.docx`: the Quillmere report template with Appendix A
- Use Word for the web or desktop Word with the file saved in OneDrive (AutoSave on).

## Key ideas
- **Draft with Copilot** writes from your prompt and the files you reference with **/**; it does not know which figures are approved unless you point it at them.
- **Rewrite**, **Visualize as a table** and the **Copilot** pane change the shape of text you have selected; they can still alter a number while reshaping a sentence.
- A sentence with "driven by" is a claim of cause. The data shows what moved; only the CFO office notes say why.
- Your verification duty: every figure in the report appears in Appendix A with its source cell, and matches to the cent.
- Excel to Word: Copilot in Word drafts best from Word and PDF sources. The Excel workbook is your verification source; when you need its numbers in the report, copy the verified range and paste it, then let Copilot check the prose against it.

## Steps

### 1. Confirm the control totals before you write a word
Open `Quillmere-H1-FY2026-Results-Summary.xlsx`. It opens on **Control**. Every row in column D must say **OK**. Note the control total: net profit **SGD 1,381,767.31**, cell **P&L!C22**. Read **Read Me** for the sign convention: a negative variance is always adverse.

### 2. Save your own copy of the template
Open `Quillmere-Report-Template.docx` in Word. Select **File > Save a copy** (Word for the web) or **File > Save As** and save it in `Lab-02` as `Quillmere-H1-FY2026-Management-Report-<lastname>.docx`. Replace `[your name]` on the cover.

### 3. Draft the executive summary from the results pack
Delete the grey guidance line under **1. Executive summary** and leave the cursor there. Open **Draft with Copilot** (the Copilot icon in the margin of an empty line, or **Home > Copilot > Draft**). Type the prompt; where it says `/Quillmere-H1-FY2026-Results-Pack`, type **/** and pick the file from the list. Select **Generate**.
```text
WORD - DRAFT WITH COPILOT:
Goal: write the executive summary of Quillmere's H1 FY2026 management report, about 150 words.
Context: the reader is Daniel Rahman, CFO; the board pre-read goes out this week.
Source: /Quillmere-H1-FY2026-Results-Pack only.
Expectations: state net profit, budget net profit and the variance in SGD to the cent; name only the causes listed in section 5 of the pack; mark any other movement "cause to be confirmed". Plain, direct sentences.
```
Read the draft before you keep it. Then select **Keep it**. If a figure is rounded ("about SGD 1.4 million"), keep the draft anyway; you will catch it in Step 8.

### 4. Draft results against budget and team performance
Put the cursor under **2. Results against budget**, open **Draft with Copilot** again and generate. Repeat under **3. Team performance** with the second prompt.
```text
WORD - DRAFT WITH COPILOT:
From /Quillmere-H1-FY2026-Results-Pack, write section 2 "Results against budget": revenue, expenses, profit before tax, income tax and net profit, actual against budget, then the three largest adverse line variances. SGD to the cent. No causes beyond section 5 of the pack. Under 180 words.
```
```text
WORD - DRAFT WITH COPILOT:
From /Quillmere-H1-FY2026-Results-Pack, write one paragraph on profit before tax by team for Retail Planning, Private Wealth, Corporate Benefits and Quill Digital: actual, budget and variance for each, in SGD to the cent.
```
Check: Quill Digital shows a loss before tax of SGD 844,145.37 against a budgeted loss of SGD 675,456.21.

### 5. Rewrite the summary for a board reader
Select the executive summary paragraph. Select the Copilot icon in the margin and choose **Rewrite** (in some versions **Auto rewrite**). Page through the versions with the arrows, then **Replace** or **Insert** the best one. If you want a specific tone, type it instead in the Copilot box:
```text
WORD - COPILOT:
Rewrite the selected paragraph for a board reader: lead with the net profit and the variance, keep every figure exactly as written, and keep it under 120 words.
```
Compare every figure in the new version with the old one before you replace it.

### 6. Turn the team paragraph into a table, then hand Excel's numbers to Word
Select the team paragraph from Step 4. Select the Copilot icon in the margin and choose **Visualize as a table**. Review, then **Keep it**. You should see four team rows with actual, budget and variance. Delete the paragraph the table replaces if Copilot left it in place.

Now bring the approved numbers across from Excel instead of trusting the redraw. In `Quillmere-H1-FY2026-Results-Summary.xlsx` open **By Team**, select the four team rows with their header and press **Ctrl+C**. In Word, put the cursor under Copilot's table and paste with **Paste Options > Keep Source Formatting**. Then select both tables and ask Copilot to compare them.
```text
WORD - COPILOT:
Compare the two selected tables cell by cell. List every figure that differs between Copilot's table and the table pasted from Excel. Do not change either table.
```
Keep the Excel-pasted table, delete Copilot's version, and note in Appendix A that the team figures came from **By Team** in the workbook. A pasted range is a copy: if the workbook changes, the report does not.

### 7. Summarise the report and list every figure
Open the **Copilot** pane (**Home > Copilot**). This chat sees the open document.
```text
WORD - COPILOT:
List every number that appears in this document, in order, with the sentence or table it appears in. Then give a three-bullet summary of the report for the CFO. Do not change the document.
```
Use the list as your starting point for Appendix A. Copilot's list can miss a number; scan the document yourself as well.

### 8. Do the number check in Appendix A
For each figure in the report, fill one row of **Appendix A. Number check**: the figure as written, the source as **Sheet!Cell** in the Results Summary workbook, the source value, and **Match?** Yes only if it agrees to the cent. Correct the report wherever a figure is rounded, misplaced or wrong, then mark the row Yes. Key cells: net profit **P&L!C22**, budget **P&L!D22**, variance **P&L!E22**, revenue **P&L!C18**, profit before tax **P&L!C20**, technology and licences **P&L!C12**, operating cash flow **Cash Flow!C17**, closing cash **Cash Flow!C22**.

### 9. Check every claim of cause
Ask Copilot to find causal claims, then decide each one yourself against section 5 of the results pack.
```text
WORD - COPILOT:
Find every sentence in this document that claims a cause ("due to", "driven by", "because", "as a result of"). For each, say whether section 5 of /Quillmere-H1-FY2026-Results-Pack confirms that cause. Do not edit the document.
```
Only two causes are confirmed: the technology and licence step-up from April, and the Quill Digital launch campaign in March. Mark anything else (for example, the SGD 140,729.60 insurance commissions shortfall) **cause to be confirmed**, with an owner.

### 10. Finish sections 4 and 5 and save the draft
Draft **4. Cash flow and balance sheet** and **5. Drivers, open questions and actions** the same way (one prompt each), add their figures to Appendix A, and leave the cover **Status: DRAFT for CFO review**. Save. You attach this report in Lab 3.

## Check your work
- Net profit reads **SGD 1,381,767.31** everywhere, against budget **SGD 1,771,689.64**: a variance of **SGD 389,922.33 adverse**.
- Revenue **SGD 12,187,878.64** against budget **SGD 12,347,463.36**; profit before tax **SGD 1,664,779.89**; tax **SGD 283,012.58**.
- The three largest adverse line variances: technology and licences **SGD 183,871.22**, insurance commissions **SGD 140,729.60**, marketing **SGD 111,171.96**.
- Operating cash flow **SGD 1,398,467.84**; closing cash **SGD 6,824,283.24**.
- The team table in section 3 is the range pasted from **By Team**, and Copilot's comparison listed every difference (often none).
- Appendix A has a row for every figure in the report, each with a Sheet!Cell source and **Match? Yes**.
- Only the two confirmed causes are stated as causes; the insurance commissions shortfall is marked "cause to be confirmed".

## If something goes wrong
| What you see | What to do |
|---|---|
| Typing **/** shows no files, or not the results pack | Check the pack is in OneDrive and you are signed in with the course account. Wait a minute after upload. If it still fails, copy section 2 of the pack into your document, select it, and prompt from the selection. |
| You tried to reference the .xlsx and Copilot ignored it | Word drafting reliably reads Word, PDF and text files. Use the results pack (.docx) as the source and keep the .xlsx for verification. |
| **Draft with Copilot** does not appear on an empty line | Use **Home > Copilot** and type the same prompt in the pane, then copy the answer into the document. |
| A figure in Appendix A will not match | Check the sign convention (expenses positive, negative variance adverse) and that you looked at H1 FY2026, not the prior-year rows on P&L. |

## Stretch
Ask Copilot for a 50-word "what the board should ask" box for section 5. Check that every question it suggests is answerable from the pack or marked as an open question.

## Reflect
Copilot wrote most of the words in your report. Which single check in this lab would you refuse to hand to Copilot, and why?
