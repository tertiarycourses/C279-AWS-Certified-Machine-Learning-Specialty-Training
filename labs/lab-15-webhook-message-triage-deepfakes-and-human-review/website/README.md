# Lab 15 website: Quillmere Client Portal, secure messages

A static client-portal page. **Send securely** POSTs the message as JSON to your published workflow `Lab 15 - Message Triage`.

## Open and connect

- Double-click `index.html` (the gateway allows `file://` CORS), or `cd website && python3 -m http.server 8900` and open `http://localhost:8900`.
- Paste the workflow's **HTTP POST URL** (ends with `sig=…`) in **Lab configuration** at the bottom. Stored in `localStorage` (`quillmere.lab15.webhookUrl`).
- **Trainer demo data** loads the six test messages M1 to M6 into the form. You still press **Send securely**.

## What it posts

```json
{ "senderName": "...", "senderEmail": "...", "clientId": "QFP-C...", "channel": "Portal message",
  "subject": "...", "body": "..." }
```

## What it expects back

`{"ticketId": "MSG-...", "status": "Received", "message": "..."}`, returned by the Response node **before** the Classify node runs. The page never shows the category: telling a sender "we suspect you of impersonation" warns the fraudster.

Training site only. Quillmere Financial Planners is fictitious; all names, IDs and bank details are synthetic and deliberately invalid.
