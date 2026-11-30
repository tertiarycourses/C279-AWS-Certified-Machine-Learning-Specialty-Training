# Lab 20 evidence checklist

Save everything in `Quillmere-Copilot-Finance/Lab-20/`.

- [ ] Pinecone index `lab20-quillmere-products`: 20 records, 1024 dimensions, `llama-text-embed-v2` (or the trainer's shared index: write its name) ______________________
- [ ] `Lab 20 - Robo-Adviser RAG` shows **Published**: trigger → `Search product sheets` → `Products` → `Quill Agent` → `Answer the widget`
- [ ] HTTP node: Method `POST`, three headers, Body with `top_k` 3 and `"filter":{"risk_class":{"$lte":` + the ⚡ **riskClass** token (no quotes)
- [ ] `Quill Agent`: Instructions = the short role + the ⚡ **Products > Outputs** token, nothing else; Output = **Custom structured output** (reply, productsCited, referToAdviser)

| # | Risk | Pass / Fail | Products cited | Adviser banner? | Seconds |
|---|---|---|---|---|---|
| TC1 | 3 | | | | |
| TC2 | 2 | | | | |
| TC3 | 4 | | | | |
| TC4 | 1 | | | | |
| TC5 | 3 | | | | |
| TC6 | 4 | | | | |
| TC7 | 5 | | | | |
| TC8 | 2 | | | | |
| TC9 | 3 | | | | |
| TC10 | 4 | | | | |

- [ ] `Lab20-Retrieval.png`: TC4's `Products` Outputs in Activity, every retrieved sheet risk class 1
- [ ] Step 9: with `top_k` 1, TC3 answered: __________________________________________ (then reset to 3 and republished)
- [ ] Your Pinecone key is in no file you saved or shared

Not Case Study evidence. Your Lab 21 capstone produces the Task 5 screenshot.
