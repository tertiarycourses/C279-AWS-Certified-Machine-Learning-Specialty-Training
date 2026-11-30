# Lab 3: Draft and Coach Finance Emails in Outlook

**Topic 1 · Introduction to Generative AI and Its Foundations in Finance · 45 minutes · Day 1 · v7.0 · 30 November 2026**

Six people have replied to the H1 close thread, one of them with a client's name and ID, and the CFO wants a short update by Wednesday 8 July. You will let Copilot read the thread, draft the CFO update and coach your tone, then apply four email controls that keep a finance email safe: no client personal data, attach the report instead of pasting figures, exact numbers only, and you press Send.

**Learning outcome:** LO1: Support Artificial Intelligence (AI) and Generative AI innovations to champion organisation-wide innovation.     **Maps to:** K2 · A1
**You will produce:** the sent training email "H1 FY2026 update for the CFO" (to your own address) with your Lab 2 report attached, and `Lab03-Email-Controls-<lastname>.txt`.

## Before you start
- Signed in to Outlook with your Copilot-licensed course account: **new Outlook** for Windows, Outlook for Mac (latest version) or Outlook on the web from **m365.cloud.microsoft**. Copilot in Outlook works with work or school accounts and Microsoft accounts on outlook.com, hotmail.com, live.com or msn.com; it does not work on Gmail or Yahoo accounts added to Outlook.
- Download `data/Lab03-Email-Thread.txt`.
- Your Lab 2 report `Quillmere-H1-FY2026-Management-Report-<lastname>.docx` in OneDrive. Fell behind? Use `data/checkpoints/Quillmere-H1-FY2026-Management-Report-CHECKPOINT.docx` and write "checkpoint used" in your controls file.
- Every email in this lab goes **only to your own course address**. The `quillmere.example` addresses are fictitious and must never receive mail.

## Key ideas
- **Summary by Copilot** (or **Summarize**) reads the thread and writes a summary under the email. On a long thread it can skip older messages, and it repeats rounded figures if the thread contains them.
- **Draft with Copilot** writes a new message from your prompt; you choose **Keep it**, **Regenerate** or **Discard**, and can refine it with a follow-up instruction.
- **Coaching by Copilot** reviews a draft you have written for tone, clarity and reader sentiment and suggests changes; you apply all, some or none.
- Copilot drafts; it never sends. The person who presses **Send** owns every word and every attachment.

## Steps

### 1. Send yourself the training thread
In Outlook select **New mail**. To: **your own course address**. Subject: `Lab 3 - H1 close thread (training)`. Open `Lab03-Email-Thread.txt`, copy everything below the dashed line and paste it into the body. Select **Send**. Wait for it to arrive in your Inbox.

### 2. Summarise the thread with Copilot
Open the message. At the top of the reading pane select **Summary by Copilot** (labelled **Summarize** in some versions). Read the summary that appears under the header.
Check it against the thread: does it give net profit as "about SGD 1.4m" (Priya's first estimate) or as the exact figure? Does it mention the client's name and ID? Write down both answers; you will need them in Step 7.

### 3. Ask Copilot what the CFO actually wants
Open Copilot in Outlook (the **Copilot** button on the ribbon or toolbar opens a Copilot pane that can see the open email). With the thread open, send:
```text
OUTLOOK - COPILOT CHAT:
From the open email thread only: what exactly has Daniel Rahman asked for, by when, and in what form? List anything in the thread that must NOT go into the reply, and why. Quote the sentence each point comes from.
```
You should see: the net profit number, the variance, the two drivers and the actions, by Wednesday 8 July end of day, report attached and no pasted tables; and that the client's name and ID (QFP-C10969) stay out, quoting Grace Low.

### 4. Start the CFO update and attach the report
Select **New mail**. To: **your own course address** (you are playing the CFO's inbox). Subject: `H1 FY2026 update for the CFO`. Select **Attach file** (paperclip) and attach your Lab 2 report from OneDrive (or the checkpoint). Attach it as a copy or a link, whichever your Outlook offers.

### 5. Draft the update with Draft with Copilot
In the empty body select the **Copilot** icon and choose **Draft with Copilot**. Paste the prompt and select **Generate**.
```text
OUTLOOK - DRAFT WITH COPILOT:
Goal: a short update email to Daniel Rahman, CFO, on the H1 FY2026 result.
Context: he asked for the net profit, the variance, the two drivers and what we are doing about it, with the management report attached.
Facts to use exactly: net profit SGD 1,381,767.31 against budget SGD 1,771,689.64, a variance of SGD 389,922.33 adverse. Confirmed drivers: technology and licence costs stepped up from April; the Quill Digital launch campaign in March. Insurance commissions shortfall: cause to be confirmed by Retail Planning.
Expectations: under 150 words, three short paragraphs, refer to the attached report for detail, no tables, no client names or IDs. Sign off as Finance.
```
Read the draft. If your version offers tone or length options, try one, then select **Keep it**. If it invented an action or a date, **Regenerate** or edit it out.

### 6. Coach the draft
With the draft in the body, select the **Copilot** icon again and choose **Coaching by Copilot**. (Coaching is not offered while Copilot is still generating; select **Keep it** first.) Read the feedback on tone, clarity and reader sentiment. Apply the suggestions you agree with one at a time, or select **Apply all suggestions** and then re-check the figures. Coaching rewrites sentences, so a figure can change.

### 7. Apply the four email controls
Before sending, check each control and fix the email until all four pass. Record each result in a text file `Lab03-Email-Controls-<lastname>.txt` (one line per control: Pass/Fixed, and what you changed).
1. **No client personal data**: no client name, client ID, phone number or complaint detail. Search the body for `QFP-C` and `Wong`.
2. **Attach, don't paste**: the report is attached; the body has no pasted tables and no more than the three headline figures.
3. **Exact figures**: SGD 1,381,767.31, SGD 1,771,689.64 and SGD 389,922.33 adverse, to the cent; no "about SGD 1.4m".
4. **The human sends**: recipient is your own address only; subject is correct; you have read every line.

### 8. Send it yourself
Select **Send**. Open the sent email from **Sent Items** and confirm the attachment opens. Paste the final body into your controls file under the four control lines and save the file in OneDrive `Quillmere-Copilot-Finance/Lab-03/`.

## Check your work
- The sent email went to your own address only, with subject `H1 FY2026 update for the CFO` and the Lab 2 report (or checkpoint) attached.
- The body states SGD 1,381,767.31, SGD 1,771,689.64 and SGD 389,922.33 adverse exactly, and names only the two confirmed drivers as causes.
- The body contains no `QFP-C10969`, no client name and no complaint detail.
- `Lab03-Email-Controls-<lastname>.txt` shows four control lines, what Step 2's summary got wrong (if anything), and the final email body.

## If something goes wrong
| What you see | What to do |
|---|---|
| No **Summary by Copilot** or **Summarize** at the top of the message | Open the Copilot pane and type "Summarise the open email". If Copilot is missing altogether, check you are on the course account in new Outlook or Outlook on the web, not classic Outlook with another account. |
| **Coaching by Copilot** is missing from the Copilot menu | Write at least a few sentences in the body first and select **Keep it** on any draft in progress. On Mac, update Outlook to the latest version. |
| The draft quotes the client complaint | Delete it, then **Regenerate** with "no client names, IDs or complaints" added to the prompt. Note it in your controls file. |
| You cannot attach from OneDrive | Download the report to your computer and attach it from there. |

## Stretch
Reply to Joanne Koh's message in the thread (to your own address) with **Draft with Copilot**: thank her, ask her to log the complaint through the complaints process, and include no client details. Run Coaching on it.

## Reflect
Step 2's summary was written by Copilot from a thread that held a rounded figure and a client's details. What would have happened if you had forwarded that summary to the CFO as it was?
