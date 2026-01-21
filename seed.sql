INSERT INTO feedback (source, author, text, created_at) VALUES
-- Support Tickets
('support', 'first-time-dev',
 'I followed the “Deploy your first Worker” guide but I keep getting an auth error when I run wrangler deploy. The error doesn’t tell me what I did wrong or how to fix it. I’ve been stuck for 45 minutes and honestly might just switch back to Vercel.',
 '2026-01-19'),

('support', 'student-builder',
 'Trying to connect D1 to my Worker for a class project. I keep seeing “permission denied” but I can’t tell if it’s my config, my account, or Cloudflare. I don’t know what step I missed.',
 '2026-01-19'),

-- GitHub Issues
('github', 'edge-dev-92',
 'The docs say adding a binding is enough, but the example repo has extra config that isn’t mentioned. Spent an hour debugging before realizing the guide is incomplete.',
 '2026-01-18'),

('github', 'open-source-maintainer',
 'Rate limiting is powerful, but it’s impossible to tell which rule is being triggered in production. We’re flying blind when something breaks.',
 '2026-01-18'),

-- Community / Discord
('community', 'startup-founder',
 'We love Cloudflare’s speed, but onboarding new engineers is painful. There’s no “happy path” that shows the recommended setup for a typical API. Everyone configures things differently.',
 '2026-01-18'),

('community', 'hackathon-user',
 'Built a Worker in a hackathon and lost half an hour because the error messages assume you already understand Cloudflare’s mental model. For beginners it’s really intimidating.',
 '2026-01-17'),

-- Email / Direct Feedback
('email', 'pm-at-customer',
 'We receive feedback from our own users about latency, but it’s hard to correlate that with what Cloudflare is doing. It would be amazing if Cloudflare surfaced likely root causes instead of raw logs.',
 '2026-01-17'),

('email', 'enterprise-eng',
 'Security defaults are strong, but the terminology is confusing. Our junior engineers are afraid of changing anything because they don’t know what’s “safe.”',
 '2026-01-16');

