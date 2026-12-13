# Frontend presentation contribution

**Presenter:** Abdulqader Ishtayeh - Frontend Development.

Use this as a short contribution to the team's presentation, not a replacement
for Ahmad's ML results or Baraa's backend explanation. All screenshots below are
actual browser captures. No screenshot represents a real model prediction yet.

## Suggested slide 1: A clear, accessible interface

Show `screenshots/home-desktop.png` and a crop of `screenshots/mobile-layout.png`.

- React provides reusable components and state-based interaction.
- Vite provides a fast development server and a production build.
- Plain CSS creates a consistent blue/teal medical visual style and responsive
  layouts. System fonts and Lucide React icons avoid external asset services.
- React Router connects Home, Prediction, and About without full page reloads.

Speaker note: "My part turns the project's machine learning workflow into an
interface that is easy to follow. It works on desktop, tablet, and mobile and
includes keyboard navigation, labeled inputs, and visible focus states."

## Suggested slide 2: A configurable measurement form

Show `screenshots/prediction-form-desktop.png`.

- The 30 provisional inputs come from `src/config/features.js` and preserve
  exact CSV names, including spaces.
- Mean, standard error, and worst measurements are organized into groups.
- `FeatureInput`, `FeatureGroup`, `StepIndicator`, and `PredictionForm` share
  presentation and behavior. A selected feature list can change the form
  without rewriting individual JSX fields.
- Required and finite-number validation accepts decimals and prevents a blank
  string from becoming zero. No undocumented medical limits are imposed.
- A verified numeric sample, progress indicator, and reset improve usability.

Speaker note: "I separated the feature schema from the interface. Ahmad can
provide the final model inputs, and the form and request will use that agreed
configuration. The browser validates numbers but does not scale or analyze them."

## Suggested slide 3: Ready for backend integration

Show `screenshots/demo-result-NOT-REAL.png`. Keep its demo banner and result
warning visible. Label the slide **Static UI demonstration - no real prediction**.

- Native Fetch sends POST `/api/predict` with `{ features: { ... } }`.
- Values are numbers, with named keys instead of an ambiguous ordered array.
- `predictionApi.js` validates the returned label and optional probability,
  handles HTTP/network/timeout errors, and never invents a fallback prediction.
- `PredictionResult` supports waiting, validation error, unavailable service,
  API error, Benign, and Malignant states.
- Duplicate submissions are prevented; failed requests preserve form values.
- Demo fixtures are optional, isolated, visibly labeled, and disabled by default.

Speaker note: "The real Flask API belongs to Baraa and the fitted model belongs
to Ahmad. I prepared the contract and interface so they can connect their work.
This screenshot demonstrates component appearance only; it is not a model result."

## Simple architecture to explain

```text
Feature configuration -> Dynamic React form -> Raw numeric JSON
                                              |
                                              v
                                        Flask API (Baraa)
                                              |
                                              v
                                  Saved ML pipeline (Ahmad)
                                              |
                                              v
                            Validated JSON -> PredictionResult
```

The frontend does not perform StandardScaler, encoding, training, or inference.
Learned preprocessing stays with the saved Python pipeline. The full contract
and teammate steps are documented in `../FRONTEND_INTEGRATION.md`.

## Possible oral discussion questions

**Why React rather than one large HTML file?**
Reusable components separate fields, navigation, and result states. React state
keeps validation, loading, and display in sync with user actions.

**Why Vite?**
It provides the local development server, live updates, API proxy, and a simple
build command without adding an unnecessary application framework.

**Where are the feature names defined?**
In `src/config/features.js`. UI labels can be readable while internal names
match the agreed model schema exactly.

**Why send a named object instead of an array?**
Names make the contract explicit. The backend then builds the model input using
the model's documented feature order.

**How do you handle invalid numbers?**
Check for missing values before conversion, accept decimal syntax, and require
finite numbers. Show field errors and focus the first invalid input.

**Why not scale values in JavaScript?**
The fitted Python pipeline owns preprocessing. Scaling twice or differently
would make inference inconsistent with training.

**What happens if the server is down?**
The interface shows a service-unavailable message, keeps the input values, and
offers retry. It does not produce a prediction.

**What does the probability mean?**
When the backend supplies it, it is the probability of the returned class from
0 to 1. It is optional and is not medical certainty.

**How do you avoid duplicate requests and stale results?**
A synchronous submission guard and disabled controls prevent duplicate sends.
Editing measurements clears the previous classification. Leaving the page
aborts an active request.

**Is the displayed demo result real?**
No. It is a static fixture behind an explicit environment setting and visible
demo labels. Real inference requires the integrated backend and fitted model.

**What personal information is collected?**
The form asks only for numeric measurements, not names, IDs, or diagnosis labels.
It does not persist form data in browser storage.

## Before the final presentation

Confirm the schema with Ahmad and Baraa, connect and test their real modules,
disable demo mode, and capture an actual prediction screenshot. Leave that
screenshot out until it exists. Present real model metrics only from Ahmad's
verified evaluation, not from UI fixtures.
