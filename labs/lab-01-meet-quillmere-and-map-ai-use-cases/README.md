# Lab 1: Meet Quillmere: Prompt Copilot Chat and Map AI Use Cases

**Topic 1 · Introduction to Generative AI and Its Foundations in Finance · 40 minutes · Day 1 · v8.0 · 30 November 2026**

Quillmere closed H1 FY2026 with net profit of SGD 1,381,767.31, SGD 389,922.33 behind budget, and the CFO is paying for Copilot licences that stepped up in April. In 40 minutes you will find out what Copilot Chat knows about Quillmere (nothing, until you ground it), write a four-part prompt that gets a checkable answer, and classify the first five AI use cases on the map the CFO will use to pick three pilots.

**Learning outcome:** LO1: Support Artificial Intelligence (AI) and Generative AI innovations to champion organisation-wide innovation.     **Maps to:** K2 · A1
**You will produce:** `Quillmere-AI-Use-Case-Map.xlsx` with UC01-UC05 classified and reasoned, and at least two Prompt Log rows.

## Before you start
- Sign in at **m365.cloud.microsoft** with the Microsoft 365 account (with a Copilot licence) your trainer assigned. Account details are in `labs/TENANT-RESOURCES.md`; passwords: trainer will provide.
- Download this lab's `data/` folder: `Quillmere-Company-Fact-Sheet.docx` and `Quillmere-AI-Use-Case-Map.xlsx`.
- In OneDrive create `Quillmere-Copilot-Finance/Lab-01/` and upload both files there. Copilot can only reference files it can reach in OneDrive or SharePoint.
- No previous lab needed. Every name and figure is synthetic; Quillmere is fictitious.

## Key ideas
- A large language model predicts the next words from patterns. It has never seen Quillmere's ledger, so an ungrounded answer about Quillmere is a guess.
- Microsoft 365 Copilot grounds your prompt before the model answers: work data (your mail, chats and files you have permission to open) or the public web. You choose which.
- Microsoft's four-part prompt: **goal** (what you want), **context** (why, and who it is for), **source** (which file or data to use), **expectations** (how to respond).
- Generative AI produces content; agentic AI works through several steps toward a goal; an agent is a named, deployed unit with its own knowledge, tools and permissions. The control follows the type.

## Steps

### 1. Open Copilot Chat and find the grounding switch
Go to **m365.cloud.microsoft/chat** (or select **Copilot** in the Microsoft 365 app). Look at the top of the chat: you will see either **Work** and **Web** tabs, or, in the newer design, a single **Work IQ** button that switches your work data on or off. Switch work data **off** (choose **Web**, or turn **Work IQ** off).
```text
COPILOT CHAT - WEB:
What were Quillmere Financial Planners' net profit and budget variance for H1 FY2026? Give the figures in SGD and name your source.
```
You should see Copilot say it cannot find the company, or offer a vague or invented answer. Note which. Quillmere does not exist on the public web, so no web answer can be right.

### 2. Ground the same question on the fact sheet
Switch work data **on** (**Work** tab, or **Work IQ** on). Attach the fact sheet: select **+ > Attach cloud files** (or type **/** in the prompt box) and choose `Quillmere-Company-Fact-Sheet.docx` from `Lab-01`.
```text
COPILOT CHAT - WORK:
Using only the attached Quillmere Company Fact Sheet, what were Quillmere's net profit, budget net profit and variance for H1 FY2026? Give exact SGD figures to the cent and cite the file.
```
Check: net profit SGD 1,381,767.31, budget SGD 1,771,689.64, variance SGD 389,922.33 adverse, with a citation to the fact sheet. Same model, different grounding, different answer.

### 3. Ask a question only the web can answer
Switch work data **off** again (Web). Ask about a real regulator, then open at least one cited link.
```text
COPILOT CHAT - WEB:
When did the Monetary Authority of Singapore issue its final Guidelines on Artificial Intelligence Risk Management for financial institutions, and when do they take effect? Cite mas.gov.sg or another primary source.
```
Check against the cited page: MAS issued the final Guidelines on 7 October 2026 after consulting from 13 November 2025; they take effect on 7 October 2027. If Copilot cites only blogs, say so in your Prompt Log.

### 4. Turn a weak prompt into a four-part prompt
Work data **on**, fact sheet attached. First send the weak version: `Tell me about Quillmere's H1.` Read the answer. Then send the four-part version below and compare.
```text
COPILOT CHAT - WORK:
Goal: brief me, a new finance analyst at Quillmere, on the H1 FY2026 result in under 120 words.
Context: I start on the month-end team tomorrow and the CFO will ask me about the variance.
Source: use only the attached Quillmere Company Fact Sheet.
Expectations: a 3-row table (measure, SGD to the cent, one-line meaning), then two questions I should ask the Financial Controller. Say "not in the source" for anything the file does not state.
```
You should see exact figures, a table, and no invented causes. Log both prompts on the workbook's **Prompt Log** sheet (open it in Step 5).

### 5. Open the use-case map and read the rules
Open `Quillmere-AI-Use-Case-Map.xlsx` from OneDrive in Excel. Read **Read Me**, then **Definitions** (the three types and their test questions). Go to **Use Case Map**. Light-gold cells are yours; teal cells are formulas. Zoom to 80% so columns A to L fit.

### 6. Classify UC01-UC05 yourself, before asking Copilot
For each of UC01 to UC05, choose **Type** from the drop-down (Generative, Agentic or Agent) and write one line in **Why this type** that answers the test question on **Definitions**. Use the **Facts to score from** column. Do not rate Value or Control readiness yet; that is Lab 4.

### 7. Make Copilot argue with you
In Copilot Chat (work data on), attach `Quillmere-AI-Use-Case-Map.xlsx` with **+ > Attach cloud files**. Paste your five types into the prompt where shown.
```text
COPILOT CHAT - WORK:
Goal: challenge my classification of five AI use cases.
Context: Quillmere is choosing where to start with AI; the control a use case needs depends on its type.
Source: the attached Quillmere AI Use-Case Map, sheets Definitions and Use Case Map, rows UC01-UC05 only.
Expectations: for each row, give the type you would choose (Generative, Agentic or Agent) and the test question that decides it. Then list where you disagree with my types: [paste your five types here]. Do not edit the file.
```
You should see a type and reason per row and a short list of disagreements. Copilot's view is an input, not the answer.

### 8. Decide and log your decisions
For every disagreement, decide. Keep your type or change it, and record it on **Prompt Log**: what Copilot suggested, your decision, and why. A change without a reason in the log does not count. Save the workbook; you finish it in Lab 4.

## Check your work
- Step 2's answer shows SGD 1,381,767.31 net profit, SGD 1,771,689.64 budget and SGD 389,922.33 adverse, and cites the fact sheet.
- Step 3's answer matches the cited page: final Guidelines 7 October 2026, effective 7 October 2027.
- UC01-UC05 each have a Type and a one-line reason that uses a test question from **Definitions**; the Gate column is still blank (no ratings yet).
- **Prompt Log** has at least two rows: the weak-versus-strong prompt comparison and the classification challenge.

## If something goes wrong
| What you see | What to do |
|---|---|
| No **Work** tab and no **Work IQ** button | Your account may only have web grounding. Attach the fact sheet with **+** anyway (attached files are still used), and tell your trainer which account you are on. |
| The fact sheet does not appear when you type **/** | Check it is in OneDrive: typing / only finds cloud files. Wait a minute after upload, then use **+ > Attach cloud files**, or **+ > Upload** for a local copy. |
| Copilot in Step 2 still rounds to "about SGD 1.4 million" | Reply: "Give the exact figure to the cent from the file." Rounded figures fail a finance check. |
| The drop-down in **Type** does not open in Excel for the web | Type the word exactly: Generative, Agentic or Agent. |

## Stretch
Ask Copilot Chat (Web) for two named financial institutions that publish generative AI results (for example, DBS or JPMorganChase). Open the sources and add one verified fact and its link to your Prompt Log.

## Reflect
Which of your five use cases would cause the most damage if Copilot's classification were accepted without a person checking it, and why?
