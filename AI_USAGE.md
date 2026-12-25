# AI usage

Tool: Claude Code (Claude Opus 5.6), in VS Code.

**Summary:** the AI wrote the first draft of the test cases, code and written answers. My part so far was running the tests, trying cases by hand, reading the code, checking that a test can fail, and working through the Section B answers.

| Where | What I asked for | What the AI produced | What I checked or changed |
|---|---|---|---|
| Understanding the task | Explain the assessment clearly | A summary of each section | I used the summary to plan the work. I also asked the AI to explain the test code, then answered its questions about TC02, TC07 and TC14 in my own words. |
| A1 manual suite (`docs/manual-test-suite.md`) | Create the project and start | First draft of the questions, 25 cases, charter and strategy; later, the list of problems found | I ran TC07, TC13, TC16, TC18 and TC19 by hand. I made no changes to the cases. |
| A2 automation (`config/`, `pages/`, `tests/`, `playwright.config.ts`) | Same request | First draft of the page objects and 10 automated cases (12 test runs) | I ran all the tests with and without the browser window and read the code. I changed the expected text in TC02 to see it fail, checked the report, then changed it back. I made no other code changes. |
| Section B (`ANSWERS.md`) | Start Section B | First draft of B1 to B4; it chose the chatbot scenario for B2 | The AI explained B1 to me, then I listed problems in my own words and it corrected me. B2: I added the wrong-item question; the AI corrected my expected answer. B3: I decided the severity (Major) and why, which matched the draft, and added my browser and macOS versions. B4: I wrote my own sentences, and the AI corrected them and built the final message. |
| Section C preparation (private notes, not in this repository) | Start Section C | Speaking notes for C1 and an outline for C2 | I practised C1 by answering its questions, and it corrected my answers. For C2, I supplied the facts from my own work, and the AI arranged them into an outline. |
| `README.md` and this file | Same request | First draft | I ran the test and report commands from the README. The AI filled in this log from the steps I told it I had done. |

## Checks the AI ran on its own draft

- Type check passed, and all 12 tests passed.
- The suite was repeated 5 times: 60 of 60 passed.
- The suite was run with `STANDARD_USER=problem_user`, the site's deliberately broken user, to see whether the tests can fail: 7 of 12 failed, including both sorting tests, and each failure saved a screenshot.
- B1: the site's script was changed in the browser during the test so that the total was wrong. The original test still passed; the rewritten test failed as it should.
- While checking B1, the AI found that a cart with the Bike Light and the Fleece Jacket shows `Item total: $59.980000000000004`. TC19 was updated to cover it.
