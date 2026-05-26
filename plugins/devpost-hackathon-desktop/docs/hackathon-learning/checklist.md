# Build Checklist

## Build Preferences

- **Build mode:** Autonomous
- **Comprehension checks:** N/A
- **Git:** Commit after the app runs, after core scoring works, and after final polish if this is in a git repo
- **Verification:** Yes
- **Check-in cadence:** Balanced

## Checklist

- [ ] **1. Scaffold the React app**
  Spec ref: `spec.md > Stack`
  What to build: Create the PriorityLens React + Vite + TypeScript app with a clean app shell and baseline stylesheet.
  Acceptance: The app runs locally and shows the PriorityLens empty state.
  Verify: Run `npm install`, `npm run dev`, and open the local app.

- [ ] **2. Add sample Productboard-style data**
  Spec ref: `spec.md > File Structure > src/data/sample-productboard-export.csv`
  What to build: Create a realistic sample CSV with feature names, descriptions, request counts, organization value, RICE inputs, effort size, and status.
  Acceptance: Demo can run without real Productboard data.
  Verify: Load sample data from the empty state and confirm rows appear.

- [ ] **3. Implement CSV import and parsing**
  Spec ref: `spec.md > Components And Responsibilities > UploadPanel`
  What to build: Add CSV upload using Papa Parse, parse rows, handle malformed files, and show import success/error states.
  Acceptance: User can upload a CSV; invalid file types or parse failures show clear errors.
  Verify: Upload the sample CSV and an invalid file manually.

- [ ] **4. Implement field detection and mapping**
  Spec ref: `spec.md > Components And Responsibilities > FieldMappingPanel`
  What to build: Detect likely Productboard export columns and let the user confirm mappings for feature name, description, request count, organization value, RICE fields, and effort size.
  Acceptance: Missing required fields are highlighted; optional fields use defaults.
  Verify: Test with sample headers and at least one renamed-column variant.

- [ ] **5. Build scoring and capacity utilities**
  Spec ref: `spec.md > Scoring Formula` and `spec.md > Components And Responsibilities > CapacityPlanner`
  What to build: Implement RICE calculation, normalized priority scoring, reasoning strings, effort size-to-points mapping, and capacity budget calculations.
  Acceptance: Every imported feature receives rank, priority score, effort points, and explanation factors.
  Verify: Add unit-style checks or console/manual checks against known sample rows.

- [ ] **6. Render ranked feature dashboard**
  Spec ref: `spec.md > Components And Responsibilities > FeatureRankingTable`
  What to build: Create the ranked table with rank, feature, request count, organization value, RICE, effort, priority score, and recommendation flag.
  Acceptance: Features are sorted by priority score and can be selected.
  Verify: Load sample data and confirm the highest-scoring feature appears first.

- [ ] **7. Add filters and summary stats**
  Spec ref: `spec.md > Components And Responsibilities > SummaryStats` and `FilterBar`
  What to build: Add total features, total requests, average priority score, recommended effort, and filters for status, effort, and score range.
  Acceptance: Filters update the table and empty states explain when no rows match.
  Verify: Apply filters and confirm dashboard totals/table update correctly.

- [ ] **8. Build feature explanation panel**
  Spec ref: `spec.md > Components And Responsibilities > FeatureDetailPanel`
  What to build: Add selected-feature details with score factor breakdown, plain-language reasoning, and raw imported data.
  Acceptance: PM can explain why a feature ranked high or low.
  Verify: Select top, middle, and low-ranked features and review explanations.

- [ ] **9. Build capacity planner and chart**
  Spec ref: `spec.md > Components And Responsibilities > CapacityPlanner` and `PriorityChart`
  What to build: Let user set a capacity budget, show what top work fits, show remaining/exceeded capacity, and add a value-vs-effort or priority-vs-effort chart.
  Acceptance: Capacity tradeoffs are visible and update when the budget changes.
  Verify: Change capacity budget and confirm included/excluded feature recommendations update.

- [ ] **10. Add export/share summary**
  Spec ref: `spec.md > Components And Responsibilities > ExportSummary`
  What to build: Add a copyable summary and CSV export of ranked recommendations, excluding unnecessary raw customer detail by default.
  Acceptance: Product can share a planning artifact with stakeholders.
  Verify: Generate export and inspect contents.

- [ ] **11. Polish demo flow and empty/error states**
  Spec ref: `prd.md > Empty States And First-Run Experience` and `spec.md > Demo And Submission Flow`
  What to build: Make first-run, sample-data, upload-error, missing-field, no-results, and loaded-dashboard states feel coherent and demo-ready.
  Acceptance: A fresh viewer understands what to do without explanation.
  Verify: Run through the demo path from a clean browser state.

- [ ] **12. Prepare Devpost handoff**
  Spec ref: `prd.md > Submission Proof Points`
  What to build: Gather the project story, screenshots, repo link, demo instructions, and learning docs needed for submission prep.
  Acceptance: The participant has enough material to run `$prepare-submission`.
  Verify: Review handoff materials and confirm the next command is `$prepare-submission`.
