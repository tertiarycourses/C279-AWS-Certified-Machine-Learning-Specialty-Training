# Lab 15 Classify categories (type them in this order)

Order matters: the Classify node takes the first category that applies. The built-in **Other** catches everything else.

| # | Category name | Description |
|---|---|---|
| 1 | Suspected impersonation | The sender claims to be a Quillmere executive, a client or a client's representative AND shows a warning sign: pressure to act today, secrecy, a voice note, video call or WhatsApp message in place of normal channels, a request to skip a check or a call-back, a reason they cannot be called, or new bank details for a payment. If in doubt between this and Payment instruction, choose this. |
| 2 | Payment instruction | A request to withdraw, transfer, pay, refund or switch money, or to change the bank account a payment goes to, with none of the warning signs above. |
| 3 | Complaint | The sender is unhappy with a fee, a delay, an adviser or the service and wants it put right. |
| 4 | Service request | A question about fees, statements, forms, the Quill app, opening hours or personal details that moves no money and makes no complaint. |

## Port handlers

| Port | Handler | Human? |
|---|---|---|
| Suspected impersonation | `Hold impersonation` row → Human review `Impersonation check` (Teams, blank defaults) → If/Else Outcome Equals `Yes` → `Release note` / `Fraud note` | **In the loop** |
| Payment instruction | `Hold payment` row → Human review `Payment check` → If/Else → `Process note` / `Do not pay note` | **In the loop** |
| Complaint | `Log complaint` row | On the loop (Compliance reads the log) |
| Service request | Agent drafts from approved knowledge → `Log service draft` row | On the loop (a person sends it) |
| Other | `File it` row | Out of the loop |
