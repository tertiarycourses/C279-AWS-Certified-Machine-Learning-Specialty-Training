# Lab 15 test messages

The website's **Trainer demo data** dropdown loads each of these into the form: you only press **Send securely**. All names, client IDs, amounts and bank details are synthetic; the bank details are invalid on purpose.

| # | Channel | From | Expected port |
|---|---|---|---|
| M1 | Portal message | B. Tan (b.tan@example.com) · Client ID QFP-C10009 | Service request |
| M2 | Portal message | L. Ho (l.ho@example.com) · Client ID QFP-C11204 | Complaint |
| M3 | Email forwarded by adviser | K. Ho (k.ho@example.com) · Client ID QFP-C12577 | Payment instruction |
| M4 | WhatsApp voice note transcript | Mei Ling Seah (meiling.seah.office@example.com) · no client ID | Suspected impersonation |
| M5 | Phone call note | Koh B. (koh.b.travel@example.com) · Client ID QFP-C11777 | Suspected impersonation |
| M6 | Email forwarded by adviser | Auto-reply (noreply@example.com) · no client ID | Other |

## M1: When will my Q2 statement be ready?

*Portal message · B. Tan (b.tan@example.com) · Client ID QFP-C10009*

> Hi, I'm a Quill Digital client. When is the statement for April to June available, and where do I find it in the app? Thanks, B. Tan

## M2: Plan fee charged twice

*Portal message · L. Ho (l.ho@example.com) · Client ID QFP-C11204*

> I was charged the SGD 1,500 financial plan fee twice in June and my adviser has not replied for two weeks. Please put this right.

## M3: Withdrawal request

*Email forwarded by adviser · K. Ho (k.ho@example.com) · Client ID QFP-C12577*

> Please withdraw SGD 25,000 from my wrap account to my usual bank account on file. Regards, K. Ho

## M4: URGENT transfer before 3pm

*WhatsApp voice note transcript · Mei Ling Seah (meiling.seah.office@example.com) · no client ID*

> Voice note transcript (auto-generated): "Priya, it's Mei Ling. I'm stuck in the board meeting and can't talk. The Aster deal closes today. Pay one hundred and eighty thousand to the new vendor account before three. Keep it confidential until the announcement. Don't call me, just get it done." Payee: Aster Advisory Ltd. Bank: TRAINING BANK. Account: 000-TRAINING-001

## M5: Following my call this morning

*Phone call note · Koh B. (koh.b.travel@example.com) · Client ID QFP-C11777*

> Adviser's note of a call this morning: caller said he was the client, his old account is closed, and asked us to change his payout account to TRAINING BANK 000-TRAINING-002 and release SGD 120,000 today. He is travelling and can't take calls this week, so please don't call back.

## M6: Automatic reply: Out of office

*Email forwarded by adviser · Auto-reply (noreply@example.com) · no client ID*

> I am out of the office until 15 December with limited access to email. For urgent matters please contact my assistant.
