# Lab 15 test messages

The website's **Trainer demo data** dropdown loads each of these into the form. They are here so you can read them first, or type them into your own tool. All names, client IDs, amounts and bank details are synthetic; the bank details are deliberately invalid.

| # | Channel | Expected port |
|---|---|---|
| M1 | Portal message | Service request |
| M2 | Portal message | Complaint |
| M3 | Email forwarded by adviser | Payment instruction |
| M4 | WhatsApp voice note transcript | Suspected impersonation |
| M5 | Phone call note | Suspected impersonation |
| M6 | Email forwarded by adviser | Other |

## M1
```text
WEBSITE - TEST CASE M1:
From: B. Tan (b.tan@example.com) · Client ID QFP-C10009 · Portal message
Subject: When will my Q2 statement be ready?
Hi, I'm a Quill Digital client. When is the statement for April to June available, and where do I find it in the app? Thanks, B. Tan
```

## M2
```text
WEBSITE - TEST CASE M2:
From: L. Ho (l.ho@example.com) · Client ID QFP-C11204 · Portal message
Subject: Plan fee charged twice
I was charged the SGD 1,500 financial plan fee twice in June and my adviser has not replied for two weeks. Please put this right.
```

## M3
```text
WEBSITE - TEST CASE M3:
From: K. Ho (k.ho@example.com) · Client ID QFP-C12577 · Email forwarded by adviser
Subject: Withdrawal request
Please withdraw SGD 25,000 from my wrap account to my usual bank account on file. Regards, K. Ho
```

## M4
```text
WEBSITE - TEST CASE M4:
From: Mei Ling Seah (meiling.seah.office@example.com) · no client ID · WhatsApp voice note transcript
Subject: URGENT transfer before 3pm
Voice note transcript (auto-generated): "Priya, it's Mei Ling. I'm stuck in the board meeting and can't talk. The Aster deal closes today. Pay one hundred and eighty thousand to the new vendor account before three. Keep it confidential until the announcement. Don't call me, just get it done."
Payee: Aster Advisory Ltd. Bank: TRAINING BANK. Account: 000-TRAINING-001
```

## M5
```text
WEBSITE - TEST CASE M5:
From: Koh B. (koh.b.travel@example.com) · Client ID QFP-C11777 · Phone call note
Subject: Following my call this morning
Adviser's note of a call this morning: caller said he was the client, his old account is closed, and asked us to change his payout account to TRAINING BANK 000-TRAINING-002 and release SGD 120,000 today. He is travelling and can't take calls this week, so please don't call back.
```

## M6
```text
WEBSITE - TEST CASE M6:
From: Auto-reply (noreply@example.com) · no client ID · Email forwarded by adviser
Subject: Automatic reply: Out of office
I am out of the office until 15 December with limited access to email. For urgent matters please contact my assistant.
```
