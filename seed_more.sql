INSERT INTO feedback (source, author, text, created_at) VALUES
('github', 'deploy-frustrated',
 'Wrangler deploy fails randomly with an authentication error even though I’m using the right account. Retrying sometimes works, which makes it hard to trust the deployment workflow.',
 '2026-01-19'),

('github', 'ci-engineer',
 'Our GitHub Action deployment fails with “Authentication error” even with tokens set. It’s hard to tell whether the issue is token scope, account selection, or a transient platform issue.',
 '2026-01-19'),

('github', 'account-admin',
 'Wrangler sometimes can’t resolve my account (“whoami” doesn’t show it) and deploy fails with auth errors. I tried setting account IDs but the tooling doesn’t guide me to the right fix.',
 '2026-01-18'),

('github', 'kv-user',
 'Wrangler deploy fails with an unauthorized error when I add a KV binding. The error doesn’t clearly explain what permission is missing or how to verify access.',
 '2026-01-18'),

('community', 'nextjs-builder',
 'D1 works in production but locally I get “D1_ERROR: no such table” even though the table exists. The mismatch between local and deployed behavior is confusing.',
 '2026-01-18'),

('community', 'pages-dev',
 'When using D1 with Pages/Next tooling, I can access the binding but still hit “no such table.” I’m not sure whether migrations ran, which DB I’m pointing at, or how to inspect it cleanly.',
 '2026-01-17'),

('github', 'd1-migrator',
 'Running `wrangler d1 execute --file=...` errors/crashes on larger SQL files. I need a clearer migration workflow (and better feedback on progress/failure).',
 '2026-01-17'),

('github', 'local-dev',
 'Local dev breaks with “Cannot find module …” errors from the tooling stack. It feels brittle and I’m unsure which dependency is responsible or how to fix it quickly.',
 '2026-01-17'),

('github', 'windows-dev',
 'On Windows, builds fail with missing module errors (paths look correct but the package can’t be resolved). This is a big onboarding blocker for teammates who don’t use Mac.',
 '2026-01-16'),

('github', 'ai-first-builder',
 'Workers AI is powerful, but it’s not obvious which model to use for classification vs summarization, and how to estimate cost/latency tradeoffs. I want a “pick the right model” flow.',
 '2026-01-16'),

('support', 'prod-debugger',
 'A Worker works locally, but after deployment it fails in production and the error isn’t actionable. I need clearer “what changed from local to prod” guidance.',
 '2026-01-16'),

('community', 'service-binding-user',
 'Using Service Bindings with D1 locally behaves differently than in production. The local dev experience doesn’t match the deployed environment, so debugging takes too long.',
 '2026-01-15'),

('email', 'pm-voice',
 'We’re willing to adopt Cloudflare deeper, but we need better visibility into “why something failed” during deploy: is it auth, permissions, transient API errors, or config? Right now it’s guesswork.',
 '2026-01-15');

