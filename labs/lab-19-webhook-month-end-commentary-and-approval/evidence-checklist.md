# Lab 19 evidence checklist

Save everything in `Quillmere-Copilot-Finance/Lab-19/`.

- [ ] `Lab 19 - Month-End Commentary` shows **Published**; Version history `LIVE` = `CURRENT DRAFT`
- [ ] Trigger: **When a HTTP request is received**, `POST`, **Anyone (no authentication)**, Relative path blank, the seven-field schema
- [ ] `Close pack` (Compose) holds the **Reconciles to the ledger** line built with `equals()`
- [ ] `Commentary Agent`: Instructions end with the ⚡ **Close pack > Outputs** chip; Output = **Custom structured output** (closeId, headline, commentary, unconfirmedCauses)
- [ ] Response is **before** `CFO approval`; Body = the agent's `structuredOutput`
- [ ] `CFO approval`: Channel **Teams**, assigned to your resolved account, `Outcome` and `Comments` defaults **blank**
- [ ] `CFO approved?` reads **Outcome Equals Yes**

| Run | Close ID | Reconciles? | Headline (first words) | CFO answer | Where it ended |
|---|---|---|---|---|---|
| TC1 | | Yes | | Yes | Teams *General* post |
| TC2 | | No | DO NOT PUBLISH … | No | Rework email |
| TC3 | | Yes | | No | Rework email |

- [ ] TC1 Teams post quotes SGD 1,381,767.31 / 1,771,689.64 / -389,922.33 and "cause to be confirmed by FP&A" for Insurance Commissions
- [ ] TC3 rejection comment cites the headcount data (Retail Planning 26 → 27 advisers from April)
- [ ] Run durations noted for Lab 21: TC1 ____ s, TC2 ____ s, TC3 ____ s
- [ ] `Lab19-Workflow.png`: the whole canvas, both branches visible

Not Case Study evidence. Your Lab 21 capstone produces the Task 5 screenshot.
