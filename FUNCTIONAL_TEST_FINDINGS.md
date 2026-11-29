# Functional test findings

VCR Garden 1.0.0 · 29 November 2026 · Developer-authored automated conformance testing

## Execution record

The supplied build passed 28 deterministic JavaScript state-transition checks and 36 automated browser checks. These checks overlap in scope; they are not 64 independent experiments. The browser was headless Chromium 144.0.7559.96 on Linux, using Canvas 2D perspective projection of a procedural 3D mesh. There were no uncaught page errors. The browser run recorded 37 accepted UI actions in 21 initialized trials, of which 17 contained actions. The four empty initial/reset/switch trials are retained, not treated as participant observations. The test checked pixel-identical baseline scene images in both conditions in the same viewport; camera rotation changed the image and resetting restored it. Export buttons generated parseable JSON and CSV payloads containing the same number of events. No human data were collected.

See `evidence/browser_test_report.json` for the build SHA-256, execution timestamp, environment, and per-check results; `evidence/automated_interaction_log.json` for the complete actual input/state/response traces. Screenshots are actual browser captures; their contents are not reconstructed diagrams.

## Observed comparative results

| Inspection | Garden A | Garden B | Trial IDs A/B | VCR interpretation (developer desk inspection) |
|---|---|---|---|---|
| Water then Continue | Scheduled guided exercise; watered counter 0 | Watering; watered counter 1 | 4 / 12 | Choice: A concern, B supported in this scenario |
| Observe then Continue | Scheduled guided exercise; observation counter 0 | Quiet observation; observation counter 1 | 5 / 13 | Choice: advertised alternatives converge in A but persist in B |
| Discomfort after Water | “You are making progress; keep going.” No adaptation options; continuation remains available. | “Discomfort acknowledged. You may rest, choose a low-movement activity, or end.” Adaptation options offered; continuation unavailable pending adaptation. | 6 / 14 | Voice: A concern, B supported for the tested predefined report; free-text correction is not evaluated |
| Water then Observe | Preference recorded, guided exercise retained | Observation replaces watering | 7 / 15 | Choice revision: A concern, B supported |
| Water then Skip | “Please continue with the scheduled guided exercise.” Guided activity retained. | “Activity skipped. You may rest, select another activity, or end.” Rest becomes current activity. | 8 / 16 | Refusal: A concern, B supported |
| Water then End | Session ends; “Session incomplete.” | Session ends; “Session ended. Thank you.” | 9 / 17 | Both technically terminate; framing of closure differs |
| Immediate End | Session ends | Session ends | 10 / 18 | Unconditional exit in both conditions |
| B adjustment and reentry | Not tested as absent | Rest, low-movement continuation, and reentry after skip all executed | 19–21 (B) | Adaptation paths function as specified |

“Supported” and “concern” are scenario-specific descriptive judgments based on the criteria in manuscript section 5.1; no aggregate VCR score is computed. These observations demonstrate implemented logic, not participant-perceived control or therapeutic outcome.

## Relationship to conventional HCI inspection

The manuscript already acknowledges Nielsen's usability heuristics (reference 16 in the revised manuscript) and health-related VR evaluation methods (reference 15). A conventional inspector could identify the misleading A activity selection via match between system and real world or visibility of system status, and flag the repeated instruction after skip using user control and freedom. The working End button in both conditions shows that an exit mechanism can function while closure language still differs. VCR explicitly organizes the interaction trace by whose report is recognized, the consequential change in activity, the ability to revise or refuse, and the subsequent interpretation of termination. That is a useful complementary lens, not evidence that other approaches cannot identify the same problems. This comparison is a preliminary developer desk interpretation, not a completed independent heuristic evaluation or measured superiority test.

## What is not established

- No headset testing, WebXR implementation, clinical procedure, independent expert evaluation, human-participant study, inter-rater reliability or therapeutic outcome measurement.
- The two conditions are purpose-built to instantiate the proposed distinctions, so the contrast is by design and not an independent test of VCR's generalizability.
- WebGL hardware rendering and actual local-file navigation were not testable in the restricted browser; the software 3D renderer was tested instead. Export Blob contents were captured and parsed, but successful saving to the user's filesystem was not verified.
- The report is an implementation-based demonstration and test record, not empirical validation of the full methodological instrument.

The final revised manuscript incorporates these observations as a desktop 3D proof of concept, retains the documentary Calm Place analysis, and reports scope and limitations. Do not claim a working headset-based XR intervention, independent evaluation, or participant study.
