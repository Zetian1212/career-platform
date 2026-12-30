-- Content update 2026-12-30 (second): new LinkedIn URL; add the Microsoft equity research
-- report and the NBA fantasy draft model as independent projects; publish this website as a project. Take a pg_dump before running. One transaction.
BEGIN;

-- About text on the home page (one paragraph per line).
UPDATE profile SET bio = 'I grew up in Shanghai and moved to Los Angeles for college. I like figuring out why things work the way they do, whether that''s a company''s numbers, the systems behind them or a basketball team''s rotation.
I''m a swimmer (9th at Junior Nationals) and a lifelong Lakers fan, and every fall I play fantasy basketball, which is mostly an excuse to build spreadsheets about players.
My favorite way to spend an evening is a game of Avalon. I love deduction games: reading the table, working out who''s bluffing and making the call before you''re sure. That''s why you had to catch the killer before you could get in: I wanted to share a little of that with everyone who visits. Thanks for playing.' WHERE id = 1;

UPDATE link SET url = 'https://www.linkedin.com/in/zetiantao' WHERE id = 1;  -- was /in/zetian-tao-b375132b1

UPDATE project SET
  title = 'zetiantao.me (this website)',
  summary = 'The site you''re on: a resume and projects site I built and run myself, with FastAPI and Jinja on an AWS EC2 server and PostgreSQL on Amazon RDS.',
  problem = 'Keep the site''s content in a database, so an update is one SQL change rather than a code edit, and keep the site up when the database is not.',
  impact = 'Every page reads from PostgreSQL, and a cached profile keeps the site up if the database fails. It started in GitHub Codespaces, moved from an Azure VM with SQLite to Railway with PostgreSQL, and now runs on AWS (EC2 and RDS) behind nginx with HTTPS and Cloudflare DNS, with an automated test suite and consent-based analytics.',
  role = 'Sole developer',
  technology = 'Python, FastAPI, Jinja, PostgreSQL, AWS EC2, Amazon RDS, nginx, Cloudflare, pytest',
  repo_url = 'https://github.com/Zetian1212/career-platform',
  featured = false,
  sort_order = 4,
  state = 'published'
WHERE slug = 'career-platform';

-- Source: ~/Desktop/Everything/University/Projects + Self Study/MSFT_Equity_Research_Report.docx
INSERT INTO project (title, slug, summary, problem, role, technology, impact, start_date, featured, state, sort_order, created_at, updated_at)
VALUES ('Microsoft Equity Research Report', 'msft-equity-research',
  'An equity research report on Microsoft with a linked three-statement model and a DCF, using only information public on September 14, 2024. Rating: HOLD, with a 12-month price target of $404.',
  'Was Microsoft worth buying at $430.59, after a year of 15.7% revenue growth, while spending on AI data centers was holding back its free cash flow?',
  'Independent project',
  'Excel, three-statement model, DCF, SEC 10-K filings',
  'Revenue grew 15.7% to $245.1bn in FY2024 and operating margin reached 44.6%, but cash capex rose 58% to $44.5bn. The DCF gives $359 a share and the probability-weighted value is $399, against a bear case of $336 (-21%) and a bull case of $452 (+6%): the price already reflected close to the bull case. The rule: buy below about $354, sell above about $453.',
  '2024-09-01', false, 'published', 2, now(), now());

-- Source: ~/Downloads/fantasy_projections_2026-27.xlsx
INSERT INTO project (title, slug, summary, problem, role, technology, impact, start_date, featured, state, sort_order, created_at, updated_at)
VALUES ('NBA Fantasy Draft Model, 2026-27', 'nba-fantasy-draft-model',
  'A draft model for a 12-team, nine-category fantasy basketball league that ranks players on projected per-game value, cuts their expected games for injuries, and plans each round from 300 simulated drafts.',
  'Draft rankings mostly follow average draft position, which says little about how a player helps across nine categories or how many games he is likely to miss.',
  'Independent project',
  'Excel, z-scores, draft simulation, FantasyPros, Basketball Monster',
  'Each player is scored in every category against a 156-player pool, with FG% and FT% weighted by shot volume (estimated from each player''s 2025-26 free-throw rate). Projected games are cut for current injuries, age and injury history, and missed games are valued against a replacement-level waiver pickup. The result is a 150-player draft order for the 5th pick, plus a list of players to avoid.',
  '2026-10-01', false, 'published', 3, now(), now());

COMMIT;
