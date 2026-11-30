# Lab 11 - trainer setup

Excel needs no setup: each learner uploads `data/Quillmere-Fraud-Screening.xlsx` to their own OneDrive for Business
folder `Quillmere-Copilot-Finance/Lab Data/` (table `FraudScreening`).

**Teams channel for the fraud alerts (once per tenant):** in the team **Tertiary Infotech - WSQ Courses**, create a
standard channel named `Lab 11 - Fraud Alerts`, and make sure every course account is a member of the team. Tell
learners the team and channel names for the `Alert the fraud desk` node. If a learner is not a member, they post to
**Chat with Flow bot** (recipient: their own account) instead; the run is still valid evidence.

Check before Day 2 afternoon:
- GitHub Pages serves the console:
  https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-11-synthetic-payments-fraud-screening-webhook/website/
  Fallback: `website/index.html` from the downloaded labs folder.
- Copilot Credits: a full month (240 runs of about 9 actions) is roughly 2,200 workflow actions per learner, about
  280 Copilot Credits at 13 credits per 100 actions (Microsoft Learn billing rates, Nov 2026). Budget for the class
  size, or have learners screen only the 11 UAT cases plus two batches of 20.
- Expected results: the 11 UAT cases in the README; the full run ends 240 screened, 6 FLAGGED
  (PR-26017, PR-26054, PR-26088, PR-26089, PR-26131, PR-26176), 234 CLEAR, 0 errors.
- After class: ask learners to turn off or delete the workflow.
