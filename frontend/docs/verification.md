# Frontend verification

Verified on **12 December 2026** on Windows with Node.js 22.14.0, npm 10.9.2,
and a real installed Chrome browser controlled through Playwright.

## Build and code checks

| Check                                     | Result                                                                                |
| ----------------------------------------- | ------------------------------------------------------------------------------------- |
| `npm run build`                           | Passed, with demo mode disabled                                                       |
| `npm run lint`                            | Passed, no lint findings                                                              |
| `npm test`                                | 16 tests passed                                                                       |
| npm dependency installation               | Passed; install audit reported 0 known vulnerabilities                                |
| Scope                                     | Only files under `frontend/` changed                                                  |
| Backend, ML, data, and root tracked files | All 22 baseline files unchanged by SHA-256                                            |
| Original raw CSV                          | Unchanged, SHA-256 `1425d9affa78ba8e53afc81d0ef8a19069ee10c4b21fe89b3cf514071b12ee33` |

## Unit and API tests

The built-in Node test runner checks all 30 exact feature names, three groups,
the selected-schema validation path, required input, whitespace, decimals,
signed and scientific numbers, non-finite values, and exclusion of identifier
and target keys from payloads.

Service tests verify the JSON headers and raw numeric named payload, configurable
API root, exact result labels, optional probability and its numeric bounds,
malformed responses, failed HTTP statuses, network error, timeout, and caller
cancellation. API test responses are contract fixtures, not model results.

## Browser checks

**20 normal-mode checks passed**, including:

- Home, Prediction, About, navigation, and the three exact team names.
- Keyboard skip link and focus on the first invalid field.
- All 30 configured inputs reachable across the three groups.
- Decimal entry, browser rejection of invalid numeric input, required errors,
  reset, and the complete verified sample values.
- Loading indicator, disabled controls, and one request for duplicate submits.
- Named numeric payloads, response probability only when supplied, and removal
  of a stale result when an input is edited.
- HTTP errors, malformed labels, network failure, and the actual unavailable
  local backend. Failed requests retained inputs and restored controls.
- New Prediction resets the form.
- No demo module loaded in normal mode, no browser storage of input values,
  and no unsolicited prediction requests.
- No horizontal overflow on all three routes at 320, 390, 768, 1024, and
  1440 px viewport widths; mobile menu works with tapping and Escape.
- No unhandled JavaScript errors.

**8 demo-mode checks passed**, covering the persistent demo label, static
Malignant and Benign appearances, explicitly labeled example probability,
missing optional probability, API error/unavailable fixtures, automated
accessibility checks, no prediction requests, and no unhandled JavaScript errors.

Real API success/error cases were exercised with browser request interception;
the actual missing backend was also tested separately. No Flask prediction
endpoint or model was created for these tests.

## Accessibility and visual review

Axe-core checks for WCAG 2 A/AA and WCAG 2.1 AA found no violations on Home,
Prediction, and About at 1440 px and 390 px. The demo controls and displayed
result also passed those automated checks. Low-contrast secondary text found
during review was corrected and rechecked.

Keyboard behavior, form labels, error associations, visible focus, reduced
motion, responsive layout, and screenshots were also reviewed. Automated checks
do not establish complete WCAG compliance or replace testing with assistive
technologies and users.

## Actual screenshot artifacts

See [screenshots/README.md](screenshots/README.md). Four real captures are
provided: Home, the measurement form, a clearly labeled static demo result,
and a mobile layout. A real model prediction screenshot is intentionally
pending backend/model integration.

## Integration limits

The real POST `/api/predict` contract remains provisional. Ahmad must finalize
the model features and saved pipeline, and Baraa must implement the endpoint
and end-to-end system testing. No model accuracy, clinical validation, or actual
prediction result is claimed. Demo mode is disabled in the default configuration
and the verified production build.
