# Lab 15 website: Quillmere Client Portal, secure messages

A client-portal page. **Send securely** sends the message as JSON to your published workflow `Lab 15 - Message Triage`.

## Open and connect

- **Online (use this first):** https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-15-webhook-message-triage-deepfakes-and-human-review/website/
- **Offline fallback:** double-click `index.html`, or `cd website && python3 -m http.server 8900` and open `http://localhost:8900`.
- **Copy sample payload** (Lab configuration) gives the JSON for the trigger's **Use sample payload to generate schema**.
- Paste the workflow's **HTTP POST URL** (ends with `sig=…`) in **Lab configuration**. Stored in `localStorage` (`quillmere.lab15.webhookUrl`).
- **Trainer demo data** loads the six test messages M1 to M6. You still press **Send securely**.

## What it posts

`senderName`, `senderEmail`, `clientId`, `channel`, `subject`, `body` (see `../data/sample-payload.json`).

## What it expects back

`{"ticketId": "MSG-...", "status": "Received", "message": "..."}`, sent by the **Receipt** Response node before the Classify node runs. The page never shows the category: telling a sender "we suspect you" warns the fraudster.

Training site only. Quillmere Financial Planners is fictitious; all names, IDs and bank details are synthetic and deliberately invalid.
