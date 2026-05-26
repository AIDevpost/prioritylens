# Project Scope

## Project Name Candidates

- PriorityLens
- Product Priority Command Center
- SignalRank

## One-Line Summary

An internal product prioritization dashboard that imports a Productboard export, ranks features by customer demand, organization size/value, and RICE inputs, then shows what the product team can realistically prioritize based on estimated development capacity.

## Target User

Primary user: Product managers and product leadership.

Secondary viewers: engineering leads, customer-facing teams, and leadership stakeholders who need to understand why certain work is being prioritized.

This is internal-only and not public-facing.

## Problem

Product teams often have many competing feature requests, but prioritization discussions are scattered across customer feedback, account importance, RICE scores, and engineering capacity. The team needs a clear way to see which features have the strongest signal and what can realistically fit into the next planning cycle.

## Core Workflow

1. Upload or import a Productboard export file.
2. Normalize feature/request fields into a dashboard-friendly format.
3. Calculate a priority score using:
   - number of customer requests
   - size or value of requesting organizations
   - RICE score inputs
   - estimated development capacity
4. Show a ranked feature list with explainable scoring.
5. Show a capacity summary for the highest-ranked work.
6. Let the product team share the view cross-functionally as a planning artifact.

## What We Are Building

- Productboard export upload/import flow
- Ranked feature table
- Priority score formula combining demand, org size/value, and RICE
- Capacity estimate per feature
- Capacity summary for top-ranked features
- Filters for segment, org size, status, and planning window
- Explainability panel that shows why a feature ranked where it did
- Shareable internal planning view or export

## What We Are Not Building

- Live Productboard API integration
- Authentication or permissions model
- Full roadmap publishing system
- Two-way Productboard sync
- Public-facing customer portal
- Advanced forecasting or resource management
- Automated final decisions without product team review

## Inspiration And References

- Productboard-style prioritization matrices: useful for comparing value, demand, and effort.
- RICE scoring: useful as one structured input into ranking, especially when paired with customer demand.
- Roadmap planning dashboards: useful for translating ranked work into Now/Next/Later or capacity-aware planning.

The MVP should avoid becoming just a spreadsheet clone. Its value is explaining the priority recommendation and showing capacity tradeoffs clearly.

## Demo Path

1. Start with a sample Productboard export.
2. Upload the export into the dashboard.
3. Show the dashboard calculating priority scores.
4. Review the ranked feature list.
5. Click into a top feature and show why it ranks highly.
6. Open the capacity view and show whether the top work fits into the next planning window.
7. End with a clear recommendation: which features Product should prioritize next and what tradeoffs the team must accept.

## Submission Story

Product teams are overloaded with signals but still make priority decisions through meetings, spreadsheets, and scattered context. This project turns Productboard export data into a clear, explainable prioritization dashboard. It helps Product decide what to prioritize next by combining customer demand, organization value, RICE scoring, and development capacity into one internal decision surface.

## MVP Assumptions

- Productboard data comes from a CSV/export file.
- Organization size/value is available as a field or can be approximated from the export.
- RICE values are included in the export or can be entered manually after import.
- Dev capacity can be estimated with a simple size scale: XS, S, M, L, XL.
- The dashboard makes recommendations, but Product owns the final decision.
