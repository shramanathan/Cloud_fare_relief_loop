export interface Env {
  DB: any;
  AI: any; // kept for architecture, but NOT used (no charges)
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });

const escapeHtml = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1) Raw feedback for the dashboard
    if (url.pathname === "/api/feedback") {
      const { results } = await env.DB.prepare(
        "SELECT id, source, author, text, created_at FROM feedback ORDER BY created_at DESC, id DESC"
      ).all();

      return json({ count: results.length, feedback: results });
    }

    // 2) PM brief (MOCK output: no AI calls, no charges)
    if (url.pathname === "/api/brief") {
      const mock = {
        top_blocker: {
          summary:
            "First-time developers are blocked during initial Worker deploy due to unclear auth errors and missing next-step guidance.",
          why_it_matters:
            "This breaks the promise of “deploy in seconds,” increases abandonment during onboarding, and risks losing new builders at the highest-intent moment.",
          example_quotes: [
            "Our GitHub Action deployment fails with “Authentication error” even with tokens set.",
            "I followed the guide but keep getting an auth error when I run wrangler deploy.",
          ],
        },
        top_clusters: [
          {
            cluster_name: "Deploy/Auth friction (Wrangler)",
            customer_goal: "Deploy a Worker reliably (local + CI/CD)",
            pain:
              "Auth/permission errors aren’t actionable. Users can’t tell if the issue is token scope, account selection, or transient behavior.",
            urgency: "BLOCKED",
            value_if_fixed:
              "Higher activation, fewer abandoned deploys, and less support load. More trust in CI/CD on Cloudflare.",
            example_quotes: [
              "Hard to tell whether the issue is token scope, account selection, or a transient platform issue.",
              "Retrying sometimes works, which makes it hard to trust the deployment workflow.",
            ],
          },
          {
            cluster_name: "Local vs Production mismatch (D1 + bindings)",
            customer_goal: "Have consistent behavior between local dev and production",
            pain:
              "Developers hit “no such table” and other mismatches, often unsure whether migrations ran or which database they’re connected to.",
            urgency: "DEGRADED",
            value_if_fixed:
              "Less time lost debugging environment drift and faster time-to-first-success for database-backed apps.",
            example_quotes: [
              "D1 works in production but locally I get “no such table”… the mismatch is confusing.",
              "I’m not sure whether migrations ran, which DB I’m pointing at, or how to inspect it cleanly.",
            ],
          },
          {
            cluster_name: "Docs vs reality (examples + configuration)",
            customer_goal: "Follow docs/examples to ship quickly",
            pain:
              "Docs and example repos diverge. Users waste time debugging hidden config requirements and lose confidence.",
            urgency: "DEGRADED",
            value_if_fixed:
              "Lower onboarding friction, fewer GitHub issues, and a more predictable developer experience.",
            example_quotes: [
              "The example repo has extra config that isn’t mentioned.",
              "Wasted an hour debugging before realizing the guide was incomplete.",
            ],
          },
        ],
        what_to_fix_today: [
          "Make Wrangler deploy/auth errors actionable (cause + exact next step + link to fix)",
          "Add a guided “first success” path: Worker + D1 + migration + deploy (opinionated template)",
          "Ship a Local↔Prod parity checklist + diagnostics (which DB? did migrations run? what changed?)",
        ],
        pm_brief:
          "This dataset shows a high-intent failure point: developers are blocked at deploy due to unclear authentication/permission errors, often in CI/CD. A close second is local-vs-prod drift (especially D1 tables/migrations), which slows time-to-build. The fastest customer value is to make failures actionable, ship an opinionated first-success template, and add parity diagnostics so builders can self-serve fixes.",
      };

      // Lightweight “metrics” (quantification layer)
      // Includes long-tail bucket so totals align with the dataset size.
      const metrics = [
        {
          theme: "Deploy/Auth friction (Wrangler)",
          count: 8,
          priority: "P0 – Blocking",
        },
        {
          theme: "Local vs Production mismatch (D1 + bindings)",
          count: 5,
          priority: "P1 – High friction",
        },
        {
          theme: "Docs vs reality (examples + configuration)",
          count: 4,
          priority: "P2 – Efficiency drag",
        },
        {
          theme: "Other / Long tail",
          count: 4,
          priority: "Monitor",
        },
      ];

      return json({ ...mock, metrics });
    }

    // 3) Dashboard UI (renders cards, not raw JSON)
    if (url.pathname === "/" || url.pathname === "/dashboard") {
      return new Response(
        `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Relief Loop</title>
  <style>
    body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial;margin:24px;max-width:1040px;line-height:1.35}
    h1{margin:0 0 6px}
    .muted{color:#6b7280;font-size:14px;margin:0 0 16px}
    .row{display:flex;gap:12px;flex-wrap:wrap}
    .card{border:1px solid #e5e7eb;border-radius:14px;padding:16px;margin:12px 0;background:#fff}
    .card h3{margin:0 0 8px;font-size:16px}
    .pill{display:inline-block;font-size:12px;border:1px solid #e5e7eb;border-radius:999px;padding:4px 10px;margin-left:8px;color:#374151}
    .grid{display:grid;grid-template-columns:1fr;gap:12px}
    @media(min-width:900px){.grid{grid-template-columns:1fr 1fr 1fr}}
    button{padding:10px 12px;border-radius:10px;border:1px solid #e5e7eb;background:#fff;cursor:pointer}
    button:hover{background:#f9fafb}
    ul{margin:8px 0 0 18px}
    .quote{border-left:3px solid #e5e7eb;padding-left:10px;color:#374151;margin:8px 0}
    .mono{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace}
    .right{margin-left:auto}
    .topbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
    .small{font-size:12px;color:#6b7280}
    .section{margin-top:14px}
    .error{color:#b91c1c}
    .pre{white-space:pre-wrap;word-break:break-word;background:#0b1020;color:#e5e7eb;padding:12px;border-radius:12px;overflow:auto}
    .kpi{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}
    .kpi .chip{border:1px solid #e5e7eb;border-radius:999px;padding:6px 10px;font-size:12px;color:#374151;background:#fff}
  </style>
</head>
<body>
  <div class="topbar">
    <div>
      <h1>Relief Loop</h1>
      <p class="muted">A PM-first feedback triage dashboard. (AI layer mocked to avoid charges.)</p>
    </div>
    <div class="right row">
      <button id="refresh">Refresh brief</button>
      <button id="toggleRaw">Toggle raw feedback</button>
      <span class="small">Uses <span class="mono">/api/brief</span> + <span class="mono">/api/feedback</span></span>
    </div>
  </div>

  <div id="brief"></div>

  <div id="rawWrap" class="card" style="display:none">
    <h3>Raw feedback</h3>
    <div id="raw" class="pre">Loading...</div>
  </div>

<script>
  const briefEl = document.getElementById('brief');
  const rawWrap = document.getElementById('rawWrap');
  const rawEl = document.getElementById('raw');

  const escapeHtml = (s) => (s ?? "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#39;");

  function renderBrief(data) {
    const blocker = data.top_blocker || {};
    const clusters = data.top_clusters || [];
    const fixes = data.what_to_fix_today || [];
    const pmBrief = data.pm_brief || "";
    const metrics = data.metrics || [];

    const blockerQuotes = (blocker.example_quotes || []).map(q => \`<div class="quote">“\${escapeHtml(q)}”</div>\`).join("");

    const metricChips = metrics.length
      ? \`<div class="kpi">\${metrics.map(m =>
          \`<span class="chip">\${escapeHtml(m.theme)}:
            <strong>\${escapeHtml(String(m.count))}</strong>
            \${m.priority ? \` · \${escapeHtml(m.priority)}\` : ""}
          </span>\`
        ).join("")}</div>\`
      : "";

    const clusterCards = clusters.map(c => {
      const urgency = c.urgency || "DEGRADED";
      const quotes = (c.example_quotes || []).map(q => \`<div class="quote">“\${escapeHtml(q)}”</div>\`).join("");
      return \`
        <div class="card">
          <h3>\${escapeHtml(c.cluster_name || "Cluster")} <span class="pill">\${escapeHtml(urgency)}</span></h3>
          <div class="small"><strong>Customer goal:</strong> \${escapeHtml(c.customer_goal || "")}</div>
          <div class="section"><strong>Pain:</strong> \${escapeHtml(c.pain || "")}</div>
          <div class="section"><strong>Value if fixed:</strong> \${escapeHtml(c.value_if_fixed || "")}</div>
          \${quotes ? \`<div class="section"><strong>Examples</strong>\${quotes}</div>\` : ""}
        </div>\`;
    }).join("");

    const fixList = fixes.map(x => \`<li>\${escapeHtml(x)}</li>\`).join("");

    briefEl.innerHTML = \`
      <div class="card">
        <h3>🚨 Who is blocked right now?</h3>
        <div><strong>\${escapeHtml(blocker.summary || "")}</strong></div>
        <div class="section">\${escapeHtml(blocker.why_it_matters || "")}</div>
        \${blockerQuotes ? \`<div class="section"><strong>Evidence</strong>\${blockerQuotes}</div>\` : ""}
        \${metricChips ? \`<div class="section"><strong>Volume (sample)</strong>\${metricChips}</div>\` : ""}
      </div>

      <div class="card">
        <h3>⏱ What to fix today</h3>
        <ul>\${fixList}</ul>
      </div>

      <div class="section">
        <h2 style="margin:10px 0 6px;font-size:18px">Top clusters</h2>
        <div class="grid">\${clusterCards}</div>
      </div>

      \${pmBrief ? \`
      <div class="card">
        <h3>📝 PM Brief</h3>
        <div>\${escapeHtml(pmBrief)}</div>
      </div>\` : ""}
    \`;
  }

  async function loadBrief() {
    briefEl.innerHTML = '<div class="card">Loading brief...</div>';
    try {
      const res = await fetch('/api/brief');
      const data = await res.json();
      renderBrief(data);
    } catch (e) {
      briefEl.innerHTML = '<div class="card error">Failed to load /api/brief. Check wrangler dev output.</div>';
    }
  }

  async function loadRaw() {
    rawEl.textContent = "Loading...";
    try {
      const res = await fetch('/api/feedback');
      const data = await res.json();
      rawEl.textContent = JSON.stringify(data, null, 2);
    } catch (e) {
      rawEl.textContent = "Failed to load /api/feedback.";
    }
  }

  document.getElementById('refresh').onclick = loadBrief;
  document.getElementById('toggleRaw').onclick = async () => {
    const show = rawWrap.style.display === "none";
    rawWrap.style.display = show ? "block" : "none";
    if (show) await loadRaw();
  };

  // initial load
  loadBrief();
</script>
</body>
</html>`,
        { headers: { "content-type": "text/html; charset=utf-8" } }
      );
    }

    return new Response("Not found", { status: 404 });
  },
};
