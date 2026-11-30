# Lab 10 - trainer setup

No shared setup. Each learner uploads `data/Quillmere-Client-Requests.xlsx` to their own OneDrive for Business folder
`Quillmere-Copilot-Finance/Lab Data/`; the table `ClientRequests` is already defined.

Check before Day 2 afternoon:
- GitHub Pages serves the live form:
  https://tertiarycourses.github.io/TGS-2026065050-Microsoft-Copilot-for-Finance/labs/lab-10-client-form-submission-logged-to-excel/website/
  If it does not load, learners open `website/index.html` from the downloaded labs folder (it works from `file://`).
- Learners type their **own** course address in the email node's **To** field: the demo cases use fake
  `@example.com` addresses that never deliver.
- The environment has Copilot Credits (each run uses a few workflow-action credits).
- After class: ask learners to turn off or delete the workflow. An "Anyone" HTTP trigger URL is a credential.
