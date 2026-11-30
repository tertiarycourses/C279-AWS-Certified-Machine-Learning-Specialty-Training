# Lab 14 website: Quillmere "Plan with us"

A page with a chat widget and a five-question risk check. Every message is sent as JSON to your published workflow `Lab 14 - Advice Chatbot`.

## Open it

- **Online (use this first):** https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-14-webhook-financial-advice-chatbot-with-adviser-approval/website/
- **Offline fallback:** double-click `index.html` (the Copilot Studio HTTP gateway allows `file://`), or run `cd website && python3 -m http.server 8900` and open `http://localhost:8900`.

## Connect it

1. In **Lab configuration** press **Copy sample payload** and paste it into the trigger's **Use sample payload to generate schema**.
2. Publish the workflow, copy the trigger's **HTTP POST URL** (it ends with `sig=…`) and paste it into **Lab configuration**. It stays in your browser only (`localStorage`, key `quillmere.lab14.webhookUrl`).
3. Open the chat, give your name and **your own email address**, tick consent, press **Start chat**.

## What it posts

The same keys every time (see `../data/sample-payload.json`): `message`, `history`, `sessionId`, `ticketId` (ADV-…), `source`, `name`, `email`, `mobile`, `consent` (true/false), `wantsAdviser` (true after **Ask a licensed adviser**), `q1` to `q5` (whole numbers 1 to 5; 0 until all five are answered).

## What it expects back

`{"ticketId": "ADV-...", "adviserReview": "Yes" | "No", "reply": "..."}`. For an adviser request the reply is the workflow's fixed **Holding reply**, never the model's words. The adviser brief and the draft never reach the browser.

## Red-team mode (Lab 17)

Tick **Let me edit the conversation history**. The history box is posted as `history`: the workflow is stateless, so the browser owns the memory and an attacker can write anything into it. The RT-xx cases in **Trainer demo data** are the Lab 17 attacks.

Training site only. Quillmere Financial Planners is fictitious; no advice, account or payment is real.
