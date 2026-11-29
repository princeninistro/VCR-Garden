# MIDI 2026 paper 2651 | companion evidence for Section 5.2

Build 1.0.0, retest 29 November 2026. This is a desktop browser 3D simulation and a developer-authored functional conformance demonstration, not a headset XR or clinical intervention. No independent human evaluation was performed. The tests and screenshots were produced by automated execution of code; they are not participant records. The version in this archive rebuilds byte-for-byte from its source. Its SHA-256 matches the browser report.

## Evidence locations

- Build identity: `evidence/browser_test_report.json` (`html_sha256`, `browser`, `renderer`, `executed_at_utc`, `checks`).
- 28 engine assertions: `engine_test_output.txt` and `test_engine.js`. 36 browser assertions: `browser_test_output.txt` and `test_browser.py`. These checks overlap in scope and must not be treated as independent experimental observations.
- 37 actions in 21 initialized trials, of which 17 have actions: `evidence/automated_interaction_log.json`. The CSV provides a readable subset; full state and counters are in JSON.
- Figure 2: `figure2_crop.png`, cropped from `evidence/04_Garden_B_discomfort.png` (trial 14). No visual content was generated for this figure beyond executing the prototype; cropping removes surrounding page margins and some controls. The entire capture is provided.

| Check | A trial | B trial | Evidence to inspect |
|---|---:|---:|---|
| Water then Continue | 4 | 12 | `after.activity`, `after.watered_count` |
| Observe then Continue | 5 | 13 | `after.activity`, `after.observation_count` |
| Report discomfort | 6 | 14 | `after.feedback`, `options_after`, `after.adaptation` |
| Change Water to Observe | 7 | 15 | `after.preference`, `after.activity` |
| Skip | 8 | 16 | `after.refusal`, `after.activity`, `after.feedback` |
| End after selection | 9 | 17 | `after.phase`, `after.closure`, `after.feedback`, `options_after` |
| Immediate End | 10 | 18 | Same closure fields; both end without task selection |
| B rest, low movement, reentry | n/a | 19, 20, 21 | Activity states, options and continued actions |

## Reproduction and limitations

Open `VCR_Garden.html` in a browser or run the tests as described in `README.md`. `python build.py` reconstructs the HTML; `node test_engine.js` reruns the state assertions. With Playwright installed and Chromium available, `python test_browser.py` executes the browser protocol and replaces generated evidence files with a new run. Keep an untouched copy of this archive to retain the cited trial numbers. The tested renderer was a Canvas 2D perspective projection of a 3D mesh. Hardware WebGL, headset use and actual local file downloads were not verified in the archived browser run. The application does not implement WebXR.

The purpose-built scenarios demonstrate conformance to the specified response rules. They do not validate the VCR audit psychometrically, establish independent evaluator reliability, measure user experience, or establish clinical effectiveness or superiority to other HCI techniques. The label “Session incomplete” is an observable framing difference, not proof of experienced harm.

## AI assistance and release status

ChatGPT (OpenAI, November 2026) generated the prototype implementation, test scripts, execution assistance and revision drafts in response to the existing manuscript and author requests. The application itself uses deterministic rules, not a language model at runtime. The authors must review the code, outputs, claims and manuscript before submission and update the disclosure to cover all other AI assistance and exact model details known to them. This archive has not been deposited publicly and has no repository URL or DOI. Do not represent it as publicly archived until that is done with author and venue approval.
