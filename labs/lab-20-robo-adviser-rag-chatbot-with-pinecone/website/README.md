# Quill website (Lab 20)

A static page for the Lab 20 webhook: Quillmere's digital advice app, with a chat widget that posts each
question to your published workflow `Lab 20 - Robo-Adviser RAG`.

## Open it
- **Live (GitHub Pages):** https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-20-robo-adviser-rag-chatbot-with-pinecone/website/
- **Offline:** double-click `index.html` (the Copilot Studio HTTP gateway allows any origin, so `file://` works), or
  `python3 -m http.server 8900` in this folder and open `http://localhost:8900`.

## Use it
1. **Lab configuration** > **Copy sample payload**: paste it into the trigger's **Use sample payload to generate schema**.
2. Paste the workflow's **HTTP POST URL** (ends with `sig=…`) > **Save URL** (kept in this browser only, `localStorage`).
3. Pick a case in **Trainer demo questions** (it opens the chat, sets the risk profile and fills the question), then **Send**.
4. Product codes the agent used appear as chips; when `referToAdviser` is true a gold adviser banner appears.

## What it posts and expects
```json
POST  { "message": "...", "riskClass": 3, "history": "Client: ...\nQuill: ...", "sessionId": "QUILL-..." }
200   { "reply": "...", "productsCited": ["QPS-104"], "referToAdviser": false }
```
`riskClass` is a number (cast in `script.js`); the last six turns travel as `history`. Changing the risk profile
restarts the conversation.

## Files
`index.html`, `script.js` (hand-written); `style.css`, `demo-questions.js` (written by `build/labs/topic5_files.py`).

Training lab - Quillmere, Quill and every product are fictitious. No real advice.
