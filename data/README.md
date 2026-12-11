# Dataset

## Original file and status

`raw/breast_cancer.csv` is an exact binary copy of the user-supplied
`Breast Cancer Dataset.csv`. This provisional dataset may be replaced by the
team later. **No cleaning, encoding, scaling, splitting, or preprocessing has
been performed.**

Keep the raw file unchanged. Future cleaned outputs belong in `processed/`.
`.gitattributes` disables line-ending conversion for raw CSV files so Git also
preserves their bytes on Windows.

## Verified structure

| Item | Observed value |
| --- | --- |
| Data records | 569 |
| Pandas columns | 33 |
| Numeric tumor features | 30 |
| Identifier | `id`, a public UCI record identifier; exclude from model inputs |
| Target | `diagnosis`: `B` = Benign, `M` = Malignant |
| Benign records | 357 |
| Malignant records | 212 |
| Fully duplicated rows | 0 |
| Duplicated 30-feature records | 0 |
| Missing numeric-feature values | 0 |
| Empty column | `Unnamed: 32`, all 569 values missing in Pandas |

The original header ends with a comma and therefore declares an extra unnamed
column. Its 569 data rows each have 32 explicit fields; Pandas fills the omitted
last field with a missing value and names it `Unnamed: 32`. This formatting
quirk is intentionally preserved, not repaired during setup.

The 30 measurements are the mean, standard error (`_se`), and worst (`_worst`)
values for radius, texture, perimeter, area, smoothness, compactness, concavity,
concave points, symmetry, and fractal dimension. Existing spaces in names such
as `concave points_mean` have not been normalized.

## Public source, attribution, and redistribution

Public source: [UCI Breast Cancer Wisconsin (Diagnostic)](https://archive.ics.uci.edu/dataset/17/breast+cancer+wisconsin+diagnostic).

Citation: Wolberg, W., Mangasarian, O., Street, N., & Street, W. (1993).
*Breast Cancer Wisconsin (Diagnostic)* [Dataset]. UCI Machine Learning Repository.
[DOI: 10.24432/C5DW2B](https://doi.org/10.24432/C5DW2B).

UCI lists this dataset under
[Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/),
which permits redistribution with attribution, a license link, and disclosure
of modifications. This notice provides that credit and link. No endorsement by
the creators is implied. This is the dataset's license, not a license for the
project's source code.

The supplied CSV is a header-bearing representation of UCI's `wdbc.data`, with
an additional empty column declared in its header. Every supplied record ID and
diagnosis and all 17,070 numeric feature values were compared in row order with
`wdbc.data` in the [official UCI archive](https://archive.ics.uci.edu/static/public/17/breast%2Bcancer%2Bwisconsin%2Bdiagnostic.zip).
All 569 records match. The reference archive was downloaded only for a read-only
comparison; it was not used to replace the supplied CSV. The intermediate
distributor of the user's CSV is not established by this comparison.

Publication review found only these original public record IDs, B/M labels,
numeric measurements, and the empty field. There are no added patient names,
contact details, addresses, dates of birth, or free-text identity fields. The
retained IDs match the already public UCI IDs; they are not model features.

The project has made no content changes to the supplied CSV; only its filename
and location changed. Preexisting differences from UCI's headerless format are
described above. Verified on 11 December 2026.

## File integrity

Original and repository copy: **125,204 bytes**, SHA-256:

```text
1425d9affa78ba8e53afc81d0ef8a19069ee10c4b21fe89b3cf514071b12ee33
```

Check the repository copy from the project root in PowerShell:

```powershell
Get-FileHash data/raw/breast_cancer.csv -Algorithm SHA256
```

For any future replacement, review its source, redistribution terms, contents,
and schema again, and update this document before publishing it.
