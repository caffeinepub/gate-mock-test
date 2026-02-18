# Specification

## Summary
**Goal:** Provide a JSON-driven GATE mock test web app where users can load a local test file, take a timed one-question-at-a-time quiz, and view detailed results after submission.

**Planned changes:**
- Add a local JSON file picker/import flow that validates required fields (time limit, questions, options, correct option) and shows clear English errors for invalid files.
- Render questions one at a time with answer selection that persists across next/previous navigation and shows progress (e.g., “Question X of Y”).
- Implement a timer sourced from the loaded JSON, display remaining time, allow manual submit, and auto-submit when time reaches zero.
- Add a submission confirmation (especially when unanswered questions exist) and a results view listing every question with the user’s chosen option, the correct option, and total score.
- Apply a consistent, accessible exam-style visual theme with English UI labels and clear hover/focus states.
- Support optional supplemental content per question (code snippet / program output / logic flow) rendered in a distinct preformatted style.

**User-visible outcome:** A user can load a local mock-test JSON, take a timed test with one question shown at a time, submit (manually or automatically when time expires), and then review all questions with their selected answers, correct answers, and total score.
