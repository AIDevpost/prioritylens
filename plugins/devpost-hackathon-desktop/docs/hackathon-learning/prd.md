# Product Requirements Document

## Product Summary

PriorityLens is an internal product prioritization dashboard for Product teams. It imports a Productboard export, normalizes feature and request data, ranks features by customer demand, organization value, RICE signals, and estimated engineering capacity, then presents an explainable recommendation for what the team should prioritize next.

The product is not meant to replace Productboard or automate final product decisions. It is a planning aid that turns scattered prioritization signals into a clearer decision surface for PMs, product leadership, and cross-functional stakeholders.

## Target User

Primary users:

- Product managers preparing roadmap or planning discussions
- Product leadership reviewing tradeoffs across competing initiatives

Secondary viewers:

- Engineering leads estimating what can fit into a cycle
- Sales, success, and support teams who need visibility into why work is prioritized
- Executives who need a concise summary of demand and capacity tradeoffs

## Core User Journey

1. A PM opens PriorityLens before a planning meeting.
2. They upload a Productboard CSV/export file.
3. The app parses the export and shows a validation summary.
4. The PM confirms or adjusts key scoring fields, including request count, organization size/value, RICE inputs, and effort size.
5. The app calculates a priority score for each feature.
6. The PM reviews a ranked list of features and opens detail panels to understand why specific items ranked high or low.
7. The PM checks the capacity view to see what top-ranked work can fit into the next planning window.
8. The PM shares or exports the ranked recommendation for discussion with engineering, leadership, and customer-facing teams.

## Epics And User Stories

### Epic 1: Import Productboard Export

- As a PM, I want to upload a Productboard export so that I can start prioritizing without setting up an API integration.

Acceptance criteria:

- User can upload a CSV file from the dashboard.
- App validates that required columns are present or identifies missing fields.
- App shows a clear import summary: total features, total customer requests, and fields detected.
- App handles malformed rows without crashing.
- If a file cannot be parsed, the app shows a useful error and lets the user try again.

### Epic 2: Normalize Prioritization Signals

- As a PM, I want the app to map exported data into prioritization fields so that Productboard data becomes usable for ranking.

Acceptance criteria:

- App identifies or lets the user map feature name, description, request count, organization value/size, RICE fields, and effort size.
- App supports missing optional fields with sensible defaults.
- App displays warnings when important ranking inputs are missing.
- App preserves raw imported data for feature detail review.

### Epic 3: Rank Features

- As a PM, I want a ranked feature list so that I can quickly see what the team should consider next.

Acceptance criteria:

- Dashboard shows features sorted by priority score.
- Each row includes feature name, customer request count, organization value/size, RICE summary, estimated effort, and final priority score.
- User can sort and filter by score, request count, organization value, effort, status, and planning window.
- App labels top recommendations clearly.
- Ranking is recalculated when inputs or filters change.

### Epic 4: Explain Recommendations

- As a PM, I want to understand why a feature ranked highly so that I can defend the recommendation in planning conversations.

Acceptance criteria:

- User can open a feature detail panel.
- Detail panel shows the contributing factors behind the score.
- Detail panel explains the recommendation in plain language.
- App distinguishes strong customer demand, strategic organization value, high RICE score, and low/high effort.
- App flags cases where a feature ranks highly but has high effort or low confidence.

### Epic 5: Estimate Development Capacity

- As a PM, I want to compare top-ranked work against estimated engineering capacity so that recommendations are realistic.

Acceptance criteria:

- Each feature has an effort estimate using XS, S, M, L, or XL.
- App converts size labels into capacity points for planning.
- User can set a planning capacity budget.
- Capacity view shows how many top-ranked features fit within the budget.
- App shows total estimated capacity consumed by selected or recommended features.
- App identifies tradeoffs when high-ranked work exceeds available capacity.

### Epic 6: Share Planning Output

- As a PM, I want to export or share the recommendation so that cross-functional teams can review the rationale.

Acceptance criteria:

- App provides a shareable internal summary view or export.
- Export includes ranked features, priority scores, capacity estimates, and reasoning.
- Export does not expose unnecessary raw customer detail by default.
- Summary is readable by non-PM stakeholders.

## Edge Cases

- Productboard export is missing RICE fields.
- Organization size/value is unavailable or inconsistently formatted.
- Several features tie for priority score.
- A feature has many requests but very high effort.
- A feature has high RICE score but low customer demand.
- Imported data contains duplicate feature rows.
- Customer request counts are blank or zero.
- Effort estimates are missing.
- User uploads the wrong file type.
- User wants to demo the product without a real Productboard export.

## Empty States And First-Run Experience

- First-run state should explain that the user can upload a Productboard export or use sample data.
- Empty dashboard should show one clear upload action and one sample-data action.
- If no features match filters, show a message that explains how to clear filters.
- If ranking cannot be calculated, show which fields are missing.

## What We Are Building

- CSV upload/import flow for Productboard export data
- Field mapping and validation summary
- Ranked feature table
- Explainable priority score
- Feature detail panel
- Capacity planning view
- Filters and sorting
- Export/shareable planning summary
- Sample dataset for demo reliability

## What We Would Add With More Time

- Live Productboard API integration
- Authentication and internal permissions
- Two-way sync back to Productboard
- Integration with Jira, Linear, or GitHub issues
- Salesforce/customer revenue enrichment
- Advanced capacity planning by team or sprint
- Saved planning scenarios
- Collaborative comments and approval workflow

## Submission Proof Points

- Demonstrates a clear internal Product workflow.
- Uses Productboard data as the practical source of truth.
- Produces an explainable ranked recommendation, not just a static table.
- Shows engineering capacity tradeoffs alongside priority.
- Has a strong demo path using a sample export.
- Keeps scope credible for a hackathon by avoiding live API/auth complexity.
