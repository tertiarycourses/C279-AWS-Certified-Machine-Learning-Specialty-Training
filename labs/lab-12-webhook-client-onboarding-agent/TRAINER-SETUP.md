# Lab 12 - trainer setup (do once per tenant, before Day 3)

Lab 12 reads and writes two **SharePoint lists** on the course site **Tertiary Infotech - WSQ Courses** (`https://tertiaryinfotech.sharepoint.com/sites/WSQCourses`).
SharePoint is tenant-level, so every learner's workflow uses the same two lists. Create them once.

## List 1: `Lab 12 - Quillmere Clients` (the client register the workflow checks for duplicates)

Site contents > **New > List > Blank list** > name exactly `Lab 12 - Quillmere Clients`. Add the columns below,
typing each name exactly (SharePoint fixes the internal name at creation; renaming later breaks the bindings).

| Column | Type | Holds |
|---|---|---|
| Title (built-in) | Single line of text | the client's full name, upper case |
| NRIC | Single line of text | `S0000101A` (synthetic test series) |
| Email | Single line of text | |
| DateOfBirth | Single line of text | `1984-07-02` |
| AccountType | Single line of text | |
| OnboardedOn | Single line of text | `2024-03-11` |

Seed it with the five rows in `data/Lab 12 - Quillmere Clients - seed.csv` (**Edit in grid view** > paste; the CSV's
`Title` column goes into **Title**). Check: 5 items, Title filled on every row. Learners must not add clients here
(TC1 must stay a new client for the next class); if someone does, delete the extra rows after class.

## List 2: `Lab 12 - Quillmere Onboarding Log` (the audit trail the workflow writes)

| Column | Type | Holds |
|---|---|---|
| Title (built-in) | Single line of text | the application reference `APP-20261201093045` |
| NRIC | Single line of text | |
| AccountType | Single line of text | |
| Decision | Single line of text | APPROVED / REJECTED / DUPLICATE / REVIEW |
| Reason | Multiple lines of text | the agent's reason sentence |
| RiskFlags | Single line of text | `PEP, CRS_FATCA` or empty |
| SubmittedAt | Single line of text | ISO timestamp from `utcNow()` |

Seed it with the four rows in `data/Lab 12 - Quillmere Onboarding Log - seed.csv`. Make `Decision` a **text** column,
not a Choice, so any value the agent returns is accepted.

## Also check
- Every learner account is a **member** of the Tertiary Infotech - WSQ Courses site (Read is not enough: the workflow writes to the log).
- The environment **TGS-2026065050-Generative AI for Finance and Fintech** has Copilot Credits (Power Platform admin center > Licensing > Copilot Studio >
  Manage Copilot Credits). Without credits the Agent node fails with `EnforcementUsageCredits`.
- Decision letters go to **your** address: learners type it into the email node's To field. Tell them the address.
- After class: ask learners to delete their workflow or turn it off. An "Anyone" HTTP trigger URL is a credential.
