-- Content update 2026-12-30: bring the site in line with the 2026 resume and remove
-- unprofessional or outdated content. Removed items are set to state = 'draft' (hidden),
-- not deleted, so any of them can be brought back with one UPDATE.
-- Take a pg_dump before running. Runs in one transaction.
BEGIN;

-- Profile ------------------------------------------------------------------
UPDATE profile SET
  headline = 'Finance and Information Systems student at Loyola Marymount University',
  summary  = 'Finance and Information Systems & Business Analytics student at Loyola Marymount University (expected May 2029), with internships in investment banking, equity research, regulatory compliance and operations strategy.',
  location = 'Los Angeles, CA',
  bio = 'I''m interested in both sides of a business: what the numbers say, and the systems that produce them. That''s why I''m earning two degrees at LMU, in Finance and in Information Systems & Business Analytics.
My internships run from IPO due diligence at Guotai Junan Securities and equity research at Tiger Brokers to regulatory compliance at Guardian Regulatory Consulting and demand forecasting and expansion strategy at Jiaxing Xinchengda Fashion.
At LMU I''m an analyst with the Lion Cub Fund, where my team''s Uber pitch won the stock pitch competition and a $5,000 investment from the LMU Endowment Fund. I went to high school in Shanghai before moving to Los Angeles for college.'
WHERE id = 1;

UPDATE link SET url = 'mailto:ztao@lion.lmu.edu' WHERE id = 3;

-- Education ----------------------------------------------------------------
UPDATE education SET
  degree = 'B.B.A. in Finance and B.B.A. in Information Systems & Business Analytics',
  field_of_study = 'Finance; Information Systems & Business Analytics',
  start_date = NULL,
  end_date = '2029-05-31',
  honors = 'GPA 3.7/4.0 · GRE 334/340 (Q170, V164) · Coursework: Valuation & Financial Statement Analysis, Portfolio Management'
WHERE id = 1;

UPDATE education SET state = 'draft' WHERE id = 2;  -- Shanghai American School (not on the resume)

INSERT INTO education (school, degree, field_of_study, start_date, end_date, honors, state, sort_order, profile_id)
VALUES ('University of California, San Diego', 'Concurrent enrollment', NULL, '2026-09-01', '2026-12-31',
        'Multivariable Calculus, Linear Algebra, Probability & Statistics for Deep Learning', 'published', 1, 1);

-- Experience (shown highest sort_order first) ----------------------------------
UPDATE experience SET
  role = 'Strategy & Operations Intern',
  company = 'Jiaxing Xinchengda Fashion Co.',
  employment_type = 'Internship',
  start_date = '2023-06-01', end_date = NULL, location = 'Jiaxing, China', sort_order = 5,
  description = 'Led a demand forecasting project across operations, sales and leadership, building a machine learning model on 5 years of orders that reduced forecast error 15% across 1,000+ SKUs and cut estimated inventory cost by $140,000 (about 2% of company value).
Convinced the VP of Operations to visit Vietnam as the lead expansion site over Bangladesh and India by modeling cost and lead time by country and benchmarking 20+ manufacturers; Vietnam delivered 10 days faster at 6% lower landed cost.
Presented both to the CEO and 5 department heads; the forecast now sets monthly purchasing for the top 200 SKUs.'
WHERE id = 4;

UPDATE experience SET
  role = 'Compliance Intern',
  company = 'Guardian Regulatory Consulting',
  employment_type = 'Internship',
  start_date = '2026-05-01', end_date = '2026-08-31', location = 'Hong Kong', sort_order = 4,
  description = 'Diagnosed compliance gaps for 10 clients managing a combined US$100M against Hong Kong securities regulator (SFC) rules, including new climate risk requirements, and drafted each client''s fixes; all 10 adopted them before their next review.
Built an automated Python check mapped to SFC requirements that cut due diligence review time 60% and exposed 50 non-compliant client files across 5 accounts; the team adopted it as its standard first check.
Initiated and prototyped a tool automating the monthly liquid capital filing to the regulator, including minimum capital and early warning tests; projected to save 30 minutes per filing, about 60 analyst hours a year across the client base.'
WHERE id = 5;

UPDATE experience SET
  role = 'Dealing Intern',
  company = 'Tiger Brokers',
  employment_type = 'Internship',
  start_date = '2025-06-01', end_date = '2025-08-31', location = 'Hong Kong', sort_order = 3,
  description = 'Originated and pitched an independent investment thesis on Chalco (aluminum producer) with 31.6% one-year upside, backed by DCF, comparables and its 2 biggest risks; the asset management team added it to its watchlist, the only intern pitch adopted.
Distilled equity research on Pop Mart, BYD and Chalco into 3 infographics for retail investors with no finance background, sent by the advisory team to 3,000+ clients and reused as the format for 4 later reports.'
WHERE id = 1;

UPDATE experience SET
  role = 'Investment Banking Intern',
  company = 'Guotai Junan Securities',
  employment_type = 'Internship',
  start_date = '2024-06-01', end_date = '2024-08-31', location = 'Shanghai, China', sort_order = 2,
  description = 'Uncovered 4 inconsistencies in the financial due diligence of an automotive power electronics company preparing for IPO, including a mismatched investor stake and unit costs calculated on two different bases; all 4 were corrected before filing.
Benchmarked the IPO valuation against 5 comparable companies in carbon fiber composites and high-voltage relays, profiling product mix, customer base and technical positioning from primary filings to support the proposed valuation range.
Synthesized 5 executive interviews into the working notes the deal team used to track 15+ open IPO readiness issues.'
WHERE id = 2;

UPDATE experience SET state = 'draft' WHERE id = 3;  -- internship not on the 2026 resume

-- Leadership: employment_type 'Leadership' puts these under their own heading.
INSERT INTO experience (role, company, employment_type, start_date, end_date, location, description, state, sort_order, profile_id)
VALUES ('Analyst', 'Lion Cub Fund, LMU', 'Leadership', '2026-06-01', NULL, 'Los Angeles, CA',
'Won the stock pitch competition and a $5,000 LMU Endowment Fund investment in Uber by recommending BUY with a $93 price target against a $66.71 price (39% upside), leading a team of 3 and building a probability-weighted exit P/E model.
Argued the market priced robotaxis as a threat though they complete ~30% more rides on Uber than on their own apps.',
'published', 1, 1);

INSERT INTO experience (role, company, employment_type, start_date, end_date, location, description, state, sort_order, profile_id)
VALUES ('Secretary (since 2025) & Member', 'Chinese Students and Scholars Association, LMU', 'Leadership', '2023-01-01', NULL, 'Los Angeles, CA',
'Led a 5-person committee to deliver 6 cultural and academic events for 180 attendees, raising average attendance 50% YoY.
Founded a peer mentoring program and mentored 20 students on coursework, raising their grades about 15% on average; 2 passed courses they had been failing.',
'published', 0, 1);

-- Projects -------------------------------------------------------------------
UPDATE project SET state = 'draft' WHERE slug = 'career-platform';

UPDATE project SET
  title = 'Software Comps & Earnings Reaction Study',
  summary = 'An independent study: a Python pipeline that turns SEC filings into financials and valuation multiples for 16 software peers, and an event study of 469 earnings releases.',
  role = 'Independent project',
  impact = 'Revenue growth explains valuation multiples about 3.8x more than free cash flow margin; HubSpot''s price implied about 10% growth against 21% actual. Across 469 earnings releases (8.1% average two-day move relative to the market), revenue acceleration predicts the share price reaction.',
  start_date = '2026-05-01', end_date = '2026-09-30'
WHERE slug = 'sec-edgar-earnings-analytics';

-- Skills ---------------------------------------------------------------------
UPDATE skill SET sort_order = 0 WHERE id = 1;                              -- Financial modeling (DCF)
UPDATE skill SET sort_order = 1 WHERE id = 2;                              -- Comparable company analysis
UPDATE skill SET sort_order = 2 WHERE id = 11;                             -- Valuation & FSA
UPDATE skill SET sort_order = 3 WHERE id = 3;                              -- Equity research
UPDATE skill SET sort_order = 4 WHERE id = 4;                              -- Financial due diligence
INSERT INTO skill (name, category, state, sort_order) VALUES ('Regulatory compliance (SFC)', 'finance', 'published', 5);
UPDATE skill SET name = 'Excel (Microsoft Office Specialist)', sort_order = 6 WHERE id = 5;
INSERT INTO skill (name, category, state, sort_order) VALUES ('PowerPoint', 'tool', 'published', 7);
UPDATE skill SET sort_order = 8 WHERE id = 6;                              -- Bloomberg
UPDATE skill SET name = 'Python (pandas)', sort_order = 9 WHERE id = 7;
UPDATE skill SET name = 'SQL', sort_order = 10 WHERE id = 12;
UPDATE skill SET name = 'Demand forecasting (machine learning)', sort_order = 11 WHERE id = 23;
UPDATE skill SET sort_order = 12 WHERE id = 25;                            -- Event studies
UPDATE skill SET sort_order = 13 WHERE id = 24;                            -- Regression
UPDATE skill SET sort_order = 14 WHERE id = 10;                            -- Mandarin Chinese
UPDATE skill SET sort_order = 15 WHERE id = 26;                            -- English
-- Hidden: pandas, Matplotlib, NumPy, Jupyter, REST APIs, ETL, Data validation, DB design,
-- GitHub & Codespaces, Railway, Azure VMs, Cloudflare DNS (class tools, too granular).
UPDATE skill SET state = 'draft' WHERE id IN (8, 9, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22);

-- Certifications -------------------------------------------------------------
UPDATE certification SET name = 'Bloomberg Market Concepts (BMC)' WHERE id = 6;
UPDATE certification SET name = 'Bloomberg Finance Fundamentals (BFF)' WHERE id = 7;
-- Hidden: DataCamp course certificates (not on the resume).
UPDATE certification SET state = 'draft' WHERE id IN (1, 2, 5);

COMMIT;
