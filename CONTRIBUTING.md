# How we work

This project follows a small version of **Scrum**. You build the app in short **sprints** (3 days each). Each sprint has a few **tickets** (GitHub issues) on the project board.

## The board

| Column | Meaning |
|--------|---------|
| Backlog | Ideas and future work. Not ready to start. |
| Ready | Clear, small, and has acceptance criteria. Safe to start. |
| In progress | You are working on it now. Keep this to **1–2 tickets**. |
| In review | A Pull Request is open and waiting for review. |
| Done | Merged into `main`. |

## A ticket (user story)

Every ticket answers three questions:

- **Who** wants it, and **what** do they want? ("As a customer, I want to see all services, so I can choose one.")
- **Why** does it matter?
- **Acceptance criteria**: a checklist that says exactly when the ticket is finished.

If a ticket is not clear, **ask before you start**. Writing a question in the ticket is a normal part of the job.

## Estimates

Each ticket has an **Estimate** in points: 1 (small, a few hours), 2 (about a day), 3 (the whole sprint, 3 days), 5 (too big, split it). If a ticket takes much longer than the estimate, tell us early. It helps us plan better next time. It is not a problem.

## Branches and commits

- Never push to `main` directly. Every change goes through a reviewed Pull Request.
- Branch name: `type/issue-number-short-name`. Types: `feat`, `fix`, `chore`, `docs`.
- Commit message: short and in the imperative. Good: `Add ServiceCard component`. Bad: `changes`, `fix`, `final`.
- Keep a PR small (one ticket, ideally under 300 changed lines).

## Pull request checklist

Before you request review:

- [ ] `npm run lint` and `npm run build` pass
- [ ] Every acceptance criterion in the ticket works (test it in the browser, desktop and mobile width)
- [ ] No unused code, `console.log` or commented-out code
- [ ] The PR description is filled in, including **what was hard** and **what I don't understand yet**
- [ ] I can explain every line of this PR

## Definition of Done

A ticket is **Done** when all acceptance criteria are met, the PR is reviewed and merged into `main`, and the ticket is closed.

## Sprint rhythm

| When | What |
|------|------|
| Start of sprint | **Planning**: choose tickets together, check the estimates. |
| During the sprint | Work on tickets. Post a short update on a ticket if you are stuck for more than 1–2 hours. |
| End of sprint | **Review**: show what works. **Retrospective**: what went well, what was hard, what to change next sprint. |
