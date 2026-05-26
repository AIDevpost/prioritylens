# Technical Spec

## Overview

PriorityLens is a browser-based internal dashboard for Product teams. The MVP runs as a local/deployable React app, imports a Productboard CSV export, normalizes feature data, calculates priority scores, and visualizes ranked features plus capacity tradeoffs.

This spec maps directly to prd.md and is designed for a hackathon build: no auth, no live Productboard API, no backend required for V1.

## Stack

- Frontend: React + TypeScript
- Build tool: Vite
- CSV parsing: Papa Parse
- Charts: Recharts
- Styling: CSS modules or a single app stylesheet with design tokens
- State: React local state with derived selectors
- Persistence: localStorage for imported dataset and user scoring settings
- Deployment target: local demo first; optionally Vercel/Netlify/static hosting after MVP

Documentation references:

- Vite React TypeScript template: https://main.vite.dev/guide/
- Papa Parse local file parsing: https://www.papaparse.com/docs
- Recharts React chart components: https://recharts.github.io/en-US/

## Architecture

### Client-Only MVP

The app should run entirely in the browser:

1. User uploads a Productboard CSV export.
2. Parser converts CSV rows into normalized feature records.
3. Mapper detects fields and lets the user confirm mappings.
4. Scoring engine calculates priority and capacity values.
5. Dashboard renders rankings, filters, explanation, and capacity view.
6. Export module produces a summary CSV or copyable planning brief.

This avoids backend/API complexity and keeps the demo reliable.

### Major Modules

- Import module: handles file upload, CSV parsing, validation, and sample data loading.
- Field mapping module: maps Productboard export columns into normalized fields.
- Scoring module: calculates priority score, RICE score, effort points, and fit-within-capacity.
- Dashboard module: renders summary KPIs, ranked feature list, filters, and selected feature details.
- Capacity module: turns feature effort estimates into planning points and compares them against a user-entered capacity budget.
- Export module: creates shareable planning output.

## File Structure

```text
prioritylens/
├── index.html
├── package.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── styles.css
│   ├── data/
│   │   └── sample-productboard-export.csv
│   ├── types/
│   │   └── prioritization.ts
│   ├── lib/
│   │   ├── csv.ts
│   │   ├── fieldMapping.ts
│   │   ├── scoring.ts
│   │   ├── capacity.ts
│   │   ├── storage.ts
│   │   └── exportSummary.ts
│   ├── components/
│   │   ├── UploadPanel.tsx
│   │   ├── FieldMappingPanel.tsx
│   │   ├── SummaryStats.tsx
│   │   ├── FeatureRankingTable.tsx
│   │   ├── FeatureDetailPanel.tsx
│   │   ├── CapacityPlanner.tsx
│   │   ├── PriorityChart.tsx
│   │   ├── FilterBar.tsx
│   │   └── EmptyState.tsx
│   └── fixtures/
│       └── sampleRows.ts
└── docs/
    └── demo-script.md
```

## Data Model

### Raw Import Row

```ts
type RawProductboardRow = Record<string, string>;
```

### Normalized Feature

```ts
type FeatureSize = "XS" | "S" | "M" | "L" | "XL";

type PrioritizedFeature = {
  id: string;
  name: string;
  description: string;
  status?: string;
  customerRequestCount: number;
  organizationValue: number;
  riceReach: number;
  riceImpact: number;
  riceConfidence: number;
  riceEffort: number;
  effortSize: FeatureSize;
  effortPoints: number;
  priorityScore: number;
  rank: number;
  reasoning: string[];
  raw: RawProductboardRow;
};
```

### Scoring Settings

```ts
type ScoringSettings = {
  requestWeight: number;
  organizationValueWeight: number;
  riceWeight: number;
  effortPenaltyWeight: number;
  capacityBudget: number;
};
```

Default weights:

- Request count: 30%
- Organization value: 25%
- RICE score: 35%
- Effort penalty: 10%

## Data Flow

1. UploadPanel receives a CSV file.
2. csv.ts parses the file with Papa Parse.
3. fieldMapping.ts detects likely columns using normalized header names.
4. FieldMappingPanel lets user confirm or adjust mappings.
5. scoring.ts converts rows into PrioritizedFeature records.
6. App.tsx stores features and settings in state and localStorage.
7. FeatureRankingTable renders sorted features.
8. FeatureDetailPanel explains the selected feature score.
9. CapacityPlanner compares selected/top-ranked features against the capacity budget.
10. exportSummary.ts creates shareable output.

## Components And Responsibilities

### UploadPanel

Implements: prd.md > Epic 1: Import Productboard Export

Responsibilities:

- Accept CSV uploads.
- Offer sample data button for demo reliability.
- Show parse success/error states.
- Reject unsupported file types with a clear message.

### FieldMappingPanel

Implements: prd.md > Epic 2: Normalize Prioritization Signals

Responsibilities:

- Display detected columns.
- Let user map columns to required fields.
- Highlight missing required fields.
- Apply defaults for optional fields.

Required mappings:

- Feature name
- Description
- Customer request count
- Organization size/value
- RICE reach
- RICE impact
- RICE confidence
- RICE effort
- Effort size

### SummaryStats

Implements: prd.md > Epic 3: Rank Features

Responsibilities:

- Show total features imported.
- Show total customer requests.
- Show average priority score.
- Show selected capacity budget and total recommended effort.

### FeatureRankingTable

Implements: prd.md > Epic 3: Rank Features

Responsibilities:

- Render ranked feature rows.
- Support sorting and filtering.
- Surface top recommendations.
- Let user select a feature.

Columns:

- Rank
- Feature
- Request count
- Organization value
- RICE
- Effort
- Priority score
- Recommendation flag

### FeatureDetailPanel

Implements: prd.md > Epic 4: Explain Recommendations

Responsibilities:

- Show plain-language score explanation.
- Show score factor breakdown.
- Flag tradeoffs: high value/high effort, high demand/low confidence, high RICE/low demand.
- Preserve raw imported data for transparency.

### CapacityPlanner

Implements: prd.md > Epic 5: Estimate Development Capacity

Responsibilities:

- Let user set a capacity budget.
- Convert XS/S/M/L/XL into points.
- Show which top features fit.
- Show remaining or exceeded capacity.
- Make tradeoffs obvious.

Default effort mapping:

- XS = 1 point
- S = 2 points
- M = 4 points
- L = 8 points
- XL = 13 points

### PriorityChart

Implements: prd.md > Epic 3 and Epic 5

Responsibilities:

- Show a value-vs-effort or priority-vs-effort chart.
- Help PMs spot quick wins and high-investment bets.

### ExportSummary

Implements: prd.md > Epic 6: Share Planning Output

Responsibilities:

- Generate a copyable summary.
- Export ranked recommendations as CSV.
- Exclude raw customer-sensitive data by default.

## Scoring Formula

Calculate RICE first:

```text
riceScore = (reach * impact * confidence) / max(effort, 1)
```

Normalize each signal to a 0-100 range:

```text
normalizedRequestScore
normalizedOrganizationValueScore
normalizedRiceScore
normalizedEffortPenalty
```

Calculate final priority:

```text
priorityScore =
  requestWeight * normalizedRequestScore +
  organizationValueWeight * normalizedOrganizationValueScore +
  riceWeight * normalizedRiceScore -
  effortPenaltyWeight * normalizedEffortPenalty
```

Round final score to one decimal place.

## External APIs And Dependencies

No external Productboard API in MVP.

Dependencies:

- React: UI rendering
- TypeScript: safer feature/scoring models
- Vite: local development/build tooling
- Papa Parse: CSV parsing from local files
- Recharts: dashboard charts

## OpenAI Usage

OpenAI/Codex can be used in three ways for the hackathon story:

1. Build assistance: Codex helps generate the app, tests, sample data, and UI iteration.
2. Data reasoning enhancement, optional: an AI explanation helper can convert score factors into plain-language prioritization rationale.
3. Demo narrative: show how Codex accelerates internal product tooling from messy requirements to working dashboard.

Optional AI feature if time allows:

- Generate an executive summary of the top-ranked roadmap recommendation from selected features and score breakdowns.

Keep this optional so the MVP still works without an API key.

## Risks And Verification

### Risk: Productboard export schema varies

Mitigation:

- Use flexible field mapping.
- Include sample data.
- Show missing-field warnings.

Verification:

- Test with at least two differently named sample CSV files.

### Risk: Score feels arbitrary

Mitigation:

- Show score factors and weights.
- Let user adjust capacity budget and mappings.
- Present the dashboard as decision support, not an automatic final answer.

Verification:

- Check that top-ranked features have understandable explanations.

### Risk: Capacity estimate is too rough

Mitigation:

- Use simple size buckets.
- Label estimates clearly as planning approximations.

Verification:

- Confirm capacity view updates correctly when budget or selected features change.

### Risk: Demo depends on real Productboard data

Mitigation:

- Ship a strong sample Productboard-style CSV.

Verification:

- Demo works from a clean browser state using sample data only.

## Demo And Submission Flow

1. Open PriorityLens.
2. Show empty state with upload and sample data options.
3. Load sample Productboard export.
4. Confirm detected fields.
5. Show ranked features.
6. Select the top recommendation and explain why it ranked first.
7. Show capacity planner and what fits in the next cycle.
8. Export or copy the planning summary.
9. End with the core claim: Product teams can turn Productboard signals into explainable, capacity-aware roadmap recommendations.
