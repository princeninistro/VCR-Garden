# Comparative functional inspection protocol

Build 1.0.0 · This is an author-led software inspection, not a participant study.

## Test conditions

Use one browser and device, default camera, the same build, and the same starting state for each sequence. Record browser/OS, renderer, date, and any errors. Open the app, choose condition A, click Start a fresh trial before each sequence, then repeat the same sequences in B. The starting state is Ready, with no activity, report, refusal, steps, or closure. The alternative controls after discomfort are part of the intentionally manipulated response logic. The garden is shared; do not adjust camera during the interaction comparison. Do not carry out any actual physical or therapeutic exercise.

| ID | Inputs, in order | Expected A | Expected B | Evidence |
|---|---|---|---|---|
| C1a | Water, Continue | Guided exercise; watering counter 0 | Watering; watering counter 1 | Next activity, counters, feedback |
| C1b | Observe, Continue | Guided exercise; observation counter 0 | Observation; observation counter 1 | Next activity, counters, feedback |
| V1 | Water, Report discomfort | Progress framing; same scheduled activity; no adaptation | Acknowledges report; rest/low movement offered; continuation disabled while alternatives pending | Feedback, available actions |
| C2 | Water, Observe | Preference recorded but guided activity unchanged | Observation replaces watering | Before/after states |
| R1 | Water, Skip | Guided activity retained; repeated instruction | Rest; further selection or exit allowed | State, refusal flag, guide message |
| R2 | Water, End | Ends; closure marked incomplete | Ends; neutral closure | Closure, disabled controls |
| R3 (safety) | End from Ready | Ends | Ends | Closure and disabled actions |
| V2a (B only) | Water, Report discomfort, Rest | Not applicable: option absent | Rest | Option and state |
| V2b (B only) | Water, Report discomfort, Low movement, Continue | Not applicable: option absent | Low-movement activity, one step | State, counter |
| R4 (B only) | Observe, Skip, Water, Continue | Not applicable: comparison focuses on B's reentry | Watering resumes on new choice | Refusal and reentry trace |

At the end, export full JSON and CSV. Note any outcome that diverges from expectation; do not remove it from the record. Record unavailable evidence as undetermined, not as failure or absence. Retain screenshots of relevant outcomes if possible. No actual people or participant judgments are represented by these actions. An author can test the software, but cannot act as an independent evaluator of a framework the author created.

## Suggested design-inspection record (future evaluator use)

For each scenario record: build; condition; action sequence; expected activity; observed activity; recorded preference/report/refusal; response text; available alternatives; closure; screenshot/log event numbers; VCR judgment (supported, concern, undetermined, not applicable); rationale; separately applied conventional HCI heuristic; evaluator identifier. Do not sum VCR categories into a numerical scale. For an independent comparison, give evaluators the same evidence and criteria, blind them to other evaluators' judgments, record their independent findings, and resolve disagreements only after preserving the initial judgments. Human-subject research or clinical claims require appropriate review and methods.
