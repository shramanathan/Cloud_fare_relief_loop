# Relief Loop — Feedback Triage Prototype (PM Intern Assignment)

## Problem
Feedback arrives from many sources (support tickets, GitHub, community, email). It’s noisy and scattered, making it hard to quickly identify:
- themes
- urgency
- customer value
- what to fix next

## What I built
A lightweight PM-first triage dashboard that:
1) Aggregates feedback into a single database (D1)
2) Exposes an API for raw feedback (`/api/feedback`)
3) Generates a decision-ready brief (`/api/brief`) and renders it into a dashboard:
   - Top blocker
   - What to fix today
   - Top clusters with evidence quotes
   - PM brief

The “AI layer” is mocked in this prototype to avoid usage charges, but the architecture is designed so `/api/brief` can be switched to Workers AI when desired.

## Why this is customer-value centric
The dashboard is optimized for speed-to-action:
- It surfaces the highest-intent failure (“blocked at deploy”) first
- It pairs insights with evidence quotes (reduces debate, increases confidence)
- It outputs a short “what to do today” list designed for immediate execution

## Who it’s for
- Cloudflare PMs handling broad feedback streams  
- DevRel / Support leads triaging issues  
- Onboarding owners improving time-to-first-success  

## What the current dataset suggests
- Highest urgency: Deploy/Auth friction during first deploy (high-intent drop-off)
- Secondary: Local vs Production mismatch (D1 tables/migrations)
- Secondary: Docs vs reality gaps (hidden config, incomplete guides)

## What’s missing (and what I’d add next)

**Missing metrics (current prototype is qualitative).**  
Right now the dashboard summarizes and clusters feedback, but it doesn’t quantify impact. In a real rollout I’d add:

- Volume by theme over time (trendlines)
- Share of users impacted (unique accounts/projects)
- Support cost proxy (ticket count + avg handle time)
- Funnel impact (activation → first deploy success rate → retention)
- Time-to-resolution by theme (before/after fixes)

This would strengthen prioritization by tying themes to measurable business and customer outcomes.

In the absence of metrics in this prototype, I prioritize “blocked at deploy” because it represents a high-intent moment with clear abandonment risk.

## Next steps (if expanding)
- Replace mock brief with Workers AI classification + summarization  
- Auto-label each entry with theme, urgency, and sentiment  
- Add trend charts (theme volume over time, new vs recurring)  
- Push daily digests to Slack/Discord  
- Attach recommended playbooks per cluster (owner, fix pattern, rollout)

## How to run
```bash
npx wrangler dev --local
# open http://localhost:8787

