# Adding a certificate to the Certificate Trainer

The Certificate Trainer is one practice page that holds several question banks, one per
certificate (for example PRINCE2 Foundation or Lean Six Sigma Yellow Belt). Colleagues pick a
certificate at the top of the Practice screen. Each person's progress is saved per certificate,
in their own claude.ai account or (on the public link) in their own browser; nobody else can
see it, including the page's owner.

A Dutch version of this guide is in `BANK-GUIDE.nl.md`.

There are two ways to open the trainer:

- **claude.ai page** (for colleagues with a company Claude account): progress is saved in their
  Claude account and follows them across devices. The page must be shared with them from its
  Share menu at "can use" level.
- **Public link** (no account needed):
  https://cvanderkooij-fte.github.io/python-review-quiz/certificate-trainer/
  Progress is saved in that browser on that device only. Use Export and Import on the Progress
  tab to make a backup or move to another device. Clearing browser data deletes the progress.

Anyone can also load a bank file into their own browser, without changing the page: on the
Practice tab, click **Add question bank…** and choose the file. It appears in the Certificate
list as "(own bank)" and is stored in that browser only. Colleagues who are not technical can
make such a file with the Claude skill **oefenvragen maken** (in `skills/oefenvragen-maken`),
which walks them through it step by step in Dutch.

The interface can be switched between English and Dutch with EN/NL in the header; by default
it follows the browser language. Question banks are always shown in their own language.

This guide explains how to create a new bank, check it and add it to the page for everyone.

## Before you start: content rules

- **Write your own questions.** Exam bodies such as PeopleCert/AXELOS (PRINCE2) and most Lean
  certification bodies own their manuals and official sample papers. Base questions on the
  syllabus and your own understanding, and never copy official exam questions or long passages
  from a manual.
- **No personal data.** Study material is category A/B under the FTE AI policy and can be used
  freely. Keep names, CVs, client details and anything else personal out of a bank.
- **A person checks the bank.** Claude can draft questions, but the bank owner reviews every
  question and answer before it is published.

## 1. Draft the bank with Claude

Open a Claude conversation with your business account, attach your own study notes or the
public syllabus outline, and use this prompt (fill in the parts in brackets):

```
Create a question bank for the Certificate Trainer for the certificate [name and level].
Source material: the attached [notes / syllabus outline]. Write all questions yourself; do not
copy official exam questions.

Output one file named banks/[bank-id].js in exactly this format:
window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat([ { ...bank... } ]);

The bank object has: id (lowercase letters, digits and dashes), title, description (one
sentence), groups (optional list of {id, name}), topics (list of {id, group, name} following
the syllabus order), types (optional list of {id, label, description}, for example
"scenario" and "theory"), and questions.

Each question: id (unique, e.g. "principles-01"), topic (a topic id), type (a type id if types
are used), q (the question), options (4 answers), answer (0-based index of the correct
option), hint (one sentence that nudges without giving the answer away), why (one sentence
per option in the same order: why the correct one is right, and for each wrong one the
misconception behind it), explain (1-2 sentence takeaway).

Rules: exactly one correct answer; wrong options must be plausible misconceptions; vary the
position of the correct answer; options are shuffled, so never use "all of the above",
"none of the above" or "both A and B"; use `backticks` for terms that are code or exact
names; aim for at least 8 questions per topic. Mix scenario questions ("A project manager
notices...") with direct knowledge questions.
```

## 2. Check the bank

Save the file in the `banks/` folder and run the checker from the `certificate-trainer` folder:

```
python3 tools/check_bank.py banks/[bank-id].js
```

Fix every line marked `ERROR`. Lines marked `warning` still work but make practice weaker,
such as questions without a hint or topics with fewer than 3 questions. The checker also shows
where the correct answers sit; a very uneven spread is a sign to vary them.

Then read through the questions yourself: is the marked answer really the only correct one,
and does it match the current syllabus?

## 3. Add the bank to the page

In `index.html`, add one line next to the existing bank, in the order you want the
certificates listed:

```html
<script src="banks/python-review.js"></script>
<script src="banks/[bank-id].js"></script>
```

Then update both versions:

- **Public link:** commit and push the bank file and `index.html` to GitHub. GitHub Pages
  rebuilds the site within a few minutes. Note that everything in the repository, including
  every bank, is publicly readable.
- **claude.ai page:** ask Claude to republish the Certificate Trainer with the new bank file.
- **Skill:** add the new bank id to `BUILT_IN` in
  `skills/oefenvragen-maken/scripts/maak_bank.py` and to the list of existing certificates in
  its `SKILL.md`, then upload the skill again. Otherwise colleagues may create a bank with an
  id the app already uses, and the app refuses such a file.

Both keep the same link, and colleagues see the new certificate the next time they open or
reload the page.

## Bank format reference

```js
window.TRAINER_BANKS = (window.TRAINER_BANKS || []).concat([
  {
    "id": "prince2-foundation",
    "title": "PRINCE2 Foundation",
    "description": "Practice questions written from the PRINCE2 7 syllabus outline.",
    "groups": [ { "id": "core", "name": "Principles, practices and processes" } ],
    "topics": [ { "id": "principles", "group": "core", "name": "The seven principles" } ],
    "types": [
      { "id": "scenario", "label": "Scenario", "description": "apply the method to a project situation." },
      { "id": "theory", "label": "Theory", "description": "definitions, roles and terms." }
    ],
    "questions": [
      {
        "id": "principles-01",
        "topic": "principles",
        "type": "scenario",
        "q": "Halfway through a project, the expected benefits no longer outweigh the costs. Which principle says the project should be stopped?",
        "options": ["Ensure continued business justification", "Manage by exception", "Learn from experience", "Focus on products"],
        "answer": 0,
        "hint": "Think about which principle checks whether the project is still worth doing.",
        "why": [
          "Right: the project must remain desirable, viable and achievable; if not, it should be stopped.",
          "Manage by exception is about tolerances and escalation, not about whether the project is still worthwhile.",
          "Learning from experience is valuable, but it does not decide whether the project continues.",
          "Focus on products is about defining outputs, not about the business case."
        ],
        "explain": "Continued business justification is checked throughout the project, not only at the start."
      }
    ]
  }
]);
```

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Lowercase letters, digits and dashes. Never change it once colleagues use the bank: progress is stored under this id. |
| `title`, `description` | title yes | Shown in the certificate picker and on the Practice screen. |
| `groups` | no | Group topics into sections, e.g. syllabus chapters. Without groups, all topics are listed together. |
| `topics` | yes | In syllabus order; the Progress tab follows this order. |
| `types` | no | With two or more types, a "Question type" filter appears on the Practice screen. |
| `codeLanguage` | no | Only for banks with code snippets, e.g. `"python"`. Python code gets syntax colours; other languages are shown as plain text. Snippets go in a question's `code` field. |
| question `id` | yes | Unique within the bank. Keep ids stable when you edit a question: answer history is stored per id. |
| `options` | yes | 2 to 6 answers; colleagues answer with keys 1 to 6. |
| `why`, `hint`, `explain` | recommended | Shown after answering (why, explain) or on request (hint). |

## Editing a bank later

- Fixing typos or improving explanations is safe.
- Changing which answer is correct, or rewriting a question so it tests something else, should
  get a new question id, so old answers don't count towards the new question.
- Removing a question is safe; colleagues' history for it is simply ignored.
- Run the checker again after every change.
