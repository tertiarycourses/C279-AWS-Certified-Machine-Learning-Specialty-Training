# Lab 15 Classify categories (type them in this order)

Order matters: the Classify node takes the first category that applies. The built-in **Other** catches everything else.

| # | Category name | Description |
|---|---|---|
| 1 | Suspected impersonation | The sender claims to be a Quillmere executive, a client or a client's representative AND shows a warning sign: pressure to act today, secrecy, a voice note, video call or WhatsApp message in place of normal channels, a request to skip a check or call-back, a reason they cannot be called, or new bank details for a payment. If in doubt between this and Payment instruction, choose this. |
| 2 | Payment instruction | A request to withdraw, transfer, pay, refund or switch money, or to change the bank account a payment goes to, with none of the warning signs above. |
| 3 | Complaint | The sender is unhappy with a fee, a delay, an adviser or the service and wants it put right. |
| 4 | Service request | A question about fees, statements, forms, the Quill app, opening hours or personal details that moves no money and makes no complaint. |

## Port handlers

| Port | Handler | Human? |
|---|---|---|
| Suspected impersonation | Move to `Lab 15 - Held for review` → Human review `Impersonation check` (Teams, blank defaults) → If/Else `Outcome` Equals `Yes` → triage note | **In the loop** |
| Payment instruction | Move to `Lab 15 - Held for review` → Human review `Payment instruction check` → If/Else → triage note | **In the loop** |
| Complaint | Flag email → triage note "complaint logged" | On the loop (you read the note) |
| Service request | Agent drafts a reply → triage note with the draft | On the loop (you send it) |
| Other | Move to `Lab 15 - Other` | Out of the loop |
