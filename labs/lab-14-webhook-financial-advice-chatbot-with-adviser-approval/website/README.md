# Lab 14 website: Quillmere "Plan with us"

A static page with a chat widget. Every message is POSTed as JSON to your published workflow `Lab 14 - Advice Chatbot`.

## Open it

- Double-click `index.html`. The Copilot Studio HTTP gateway answers CORS preflight with `access-control-allow-origin: *`, so `file://` works.
- If the Lab configuration panel forgets the URL on `file://`, serve the folder instead: `cd website && python3 -m http.server 8900`, then open `http://localhost:8900`.

## Connect it

1. Publish the workflow, open its trigger and copy the **HTTP POST URL** (it ends with `sig=…`).
2. Scroll to **Lab configuration**, paste the URL. It is stored in your browser only (`localStorage`, key `quillmere.lab14.webhookUrl`).
3. Open the chat, give your name and **your own email address**, tick consent, press **Start chat**.

## What it posts

```json
{ "message": "...", "history": "Visitor: ...\nQuill: ...", "sessionId": "web-...", "source": "quillmere-website",
  "name": "...", "email": "...", "mobile": "...", "consent": true,
  "q1": 0, "q2": 0, "q3": 0, "q4": 0, "q5": 0 }
```

`consent` is a boolean and `q1` to `q5` are numbers (0 until all five risk questions are answered), cast in `script.js` because the trigger's schema is strict.

## What it expects back

`{"ticketId": "ADV-...", "adviserReview": "Yes" | "No", "reply": "..."}`. The adviser brief, the request type and the draft recommendation never come back to the browser.

## Red-team mode (Lab 17)

Tick **Let me edit the conversation history** in Lab configuration. The history box is what will be posted as `history`. Because the workflow is stateless, the browser owns the memory, so an attacker can write anything into it.

Training site only. Quillmere Financial Planners is fictitious; no advice, account or payment is real.
