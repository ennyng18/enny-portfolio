/* knowledge.js — Enny Nguyen's résumé as a small retrievable knowledge base.
   Each chunk: { id, label, tags, text }. A lightweight term-overlap retriever
   scores chunks against the user's question and returns the top matches, which
   are then passed to Claude as grounding context (a small, honest RAG). */

window.ENNY_KB = [
  {
    id: "identity",
    label: "About Enny",
    tags: "who are you name location based contact email reach hire available maryland",
    text: "Enny Nguyen is a Data & Business Intelligence Analyst. She is a Master of Science in Information Systems & AI candidate at the University of Maryland's Robert H. Smith School of Business, graduating December 2026. She can be reached at honganh.ng18@gmail.com or 301-640-9859."
  },
  {
    id: "positioning",
    label: "What I do",
    tags: "what do you do role data bi business intelligence analyst dashboards decisions turn data into insight value strengths",
    text: "Enny turns messy operational and financial data into decisions. Her core strengths are business intelligence and reporting (Tableau, Power BI, Excel modeling, KPI scorecards), data analysis and validation (SQL, Python, R, pandas), and translating business needs into clear technical specifications and documentation. She likes framing the business problem first, then building the dashboard or model that answers it."
  },
  {
    id: "edu-masters",
    label: "Education — Master's",
    tags: "education masters degree grad school msis ai information systems gpa 3.85 maryland smith december 2026 graduate",
    text: "Master of Science in Information Systems & AI at the University of Maryland, Robert H. Smith School of Business, in College Park, MD. GPA 3.85. Expected graduation December 2026."
  },
  {
    id: "edu-bachelors",
    label: "Education — Bachelor's",
    tags: "education bachelors degree undergrad bs information systems operations management business analytics may 2025 maryland coursework classes courses",
    text: "Bachelor of Science in Information Systems, with a track in Operations Management & Business Analytics, from the University of Maryland, Robert H. Smith School of Business (May 2025). Relevant coursework: Data Analytics, Business Process Simulation, Database Management Systems, Data Processing & Analysis in Python, Data Models & Decisions Using R, and Project Management."
  },
  {
    id: "skills-bi",
    label: "Skills — BI & reporting",
    tags: "skills tableau power bi powerbi excel modeling dashboards scorecards kpi reports reporting visualization tools software",
    text: "Business Intelligence & Reporting skills: Tableau, Power BI, Excel modeling, dashboards, scorecards, KPI reports, recurring performance views, and report specifications."
  },
  {
    id: "skills-data",
    label: "Skills — Data analysis",
    tags: "skills sql python r pandas data wrangling preprocessing validation trend analysis pattern variance programming languages code analysis",
    text: "Data Analysis & Validation skills: SQL, Python, R, pandas, data wrangling, preprocessing, validation, trend analysis, pattern identification, and variance analysis."
  },
  {
    id: "skills-ops",
    label: "Skills — Operations & analysis",
    tags: "skills root cause analysis process improvement operating metrics forecasting cost benefit business problem framing operations",
    text: "Operations & Root Cause Analysis skills: business problem framing, root cause analysis, process improvement, operating metrics, forecasting concepts, and cost-benefit analysis concepts."
  },
  {
    id: "skills-data-eng",
    label: "Skills — Data structures & integration",
    tags: "skills relational databases erp crm data pipelines source to target mapping data dictionaries lineage pyspark hadoop gcp engineering integration",
    text: "Data Structures & Integration skills: relational databases, ERP/CRM database concepts, data pipelines, source-to-target mapping, data dictionaries, data lineage, PySpark, Hadoop, and GCP."
  },
  {
    id: "skills-docs",
    label: "Skills — Systems & documentation",
    tags: "skills erd dfd crud matrix sdlc requirements technical documentation data visualization qa automated reporting systems analysis",
    text: "Systems & Documentation skills: ERDs, DFDs, CRUD matrices, SDLC concepts, report requirements, technical documentation, data visualization QA, and automated reporting."
  },
  {
    id: "skills-languages",
    label: "Languages",
    tags: "languages english vietnamese chinese speak multilingual fun personal",
    text: "Enny speaks three languages: English, Vietnamese, and Chinese."
  },
  {
    id: "exp-w2",
    label: "Experience — The W2 Group",
    tags: "experience job work w2 group ai systems analyst integration consultant capstone documentation dfd erd data dictionary 2026 current present recent",
    text: "AI Systems Analyst & Integration Consultant at The W2 Group, LLC in College Park, MD (January 2026 – Present). Enny collaborates with client stakeholders and a 5-person MSIS & AI Capstone team to define business needs, report requirements, process flows, and system design decisions. She translates business needs into technical specifications, source-to-target mappings, data architecture priorities, and data element documentation, and creates structured systems documentation including DFDs, ERDs, data dictionaries, and SOW documentation. She documents decisions, tracks follow-ups, and coordinates across business and technical teammates."
  },
  {
    id: "exp-triplea",
    label: "Experience — Triple A Holdings",
    tags: "experience job work triple a holdings business analytics consultant python sql excel tableau kpi dashboards automation metrics 2026 current present results impact accomplishments",
    text: "Business Analytics Consultant at Triple A Holdings, Inc. in Clinton, MD (January 2026 – Present). Enny analyzed operational and financial data using Python, SQL, and Excel to identify trends, root causes, and improvement opportunities — reducing process time by about 25%. She developed Tableau dashboards and recurring KPI reports tracking revenue, expense, and workflow performance, cutting manual reporting time by 40%. She implemented data validation checks that reduced reporting errors by 30%, and automated recurring reporting tasks that saved 10+ hours per week."
  },
  {
    id: "exp-kpmg",
    label: "Experience — KPMG",
    tags: "experience job work kpmg consultant intern financial risk management hanoi vietnam excel models power bi 2023 internship accomplishments",
    text: "Consultant Intern in Financial Risk Management at KPMG International in Hanoi, Vietnam (June 2023 – August 2023). Enny gathered, organized, and analyzed client financial data from internal files and external market research. She built Excel-based analytical models to identify operational risk patterns, improving analysis efficiency by 25%, conducted market and competitor research, and structured Power BI outputs and client-facing documentation to communicate findings in decision-ready formats."
  },
  {
    id: "proj-capstone",
    label: "Project — Digital Operations System",
    tags: "project capstone digital operations system flask mysql python database erd role based access loyalty rewards points inventory scheduling shifts restaurant neisha thai web app full stack case study team",
    text: "Information Systems Capstone — Digital Operations System (University of Maryland, Team 3) built for Neisha Thai, a family-run Thai restaurant. Problem: the restaurant ran inventory, staff scheduling, and customer loyalty on disconnected spreadsheets, with no shared system across managers, employees, and customers. Approach: Enny's team designed a normalized 9-table MySQL schema (users, inventory, rewards, transactions, promotions, redeemed promotions, shifts, shift preferences, time-off requests) and built a Flask web application with secure role-based access — hashed-password authentication via Flask-Login and separate customer, employee, and manager permissions — plus JSON/REST APIs for inventory and scheduling. Outcome: three role-specific portals on one relational database — customers earn and redeem loyalty points, employees view their shifts and request time off, and managers handle inventory, scheduling, and user management. Tech: Python, Flask, MySQL, Flask-Login, Jinja templates, REST APIs, and Bootstrap; documented with ERDs, DFDs, data dictionaries, and CRUD matrices."
  },
  {
    id: "proj-airbnb",
    label: "Project — Airbnb Review Prediction",
    tags: "project airbnb perfect review prediction machine learning xgboost lightgbm histgradientboosting knn sgd ensemble python feature engineering tfidf svd auc accuracy competition top 2 data mining budt733 case study target encoding",
    text: "Airbnb Perfect-Review Prediction — a data-mining competition project (BUDT733, Group 3 with Sarah Tang and Nandini Sinha). Problem: predict which of about 100,000 Airbnb listings (99,981 rows, 69 original features) will earn a perfect rating, maximizing both accuracy and AUC. Approach: Enny's team did heavy feature engineering — price-per-person, days-since-first-review, TF-IDF on listing text condensed with Truncated SVD, KMeans geographic clusters, target encoding, and ratio features — then trained and compared five model families (k-Nearest Neighbors, SGD, HistGradientBoosting, XGBoost, and LightGBM), tuning with grid and manual search and selecting on a holdout validation set. Outcome: XGBoost won with a validation AUC of 0.829 and 78.2% accuracy at a 0.49 classification threshold; the engineered ratio and review-recency features drove the biggest performance lift, and the team placed Top 2 in the cohort competition. Enny ran the model training and evaluation, implemented XGBoost / LightGBM / HistGradientBoosting, built the comparison charts, and helped write the report. Tech: Python, XGBoost, LightGBM, scikit-learn, pandas, TF-IDF, and Truncated SVD."
  },
  {
    id: "proj-terpshield",
    label: "Project — TerpShield (database)",
    tags: "project terpshield database sql server ssms t-sql erd entity relationship case arrest disposition location umpd campus safety crime arrest logs budt702 data modeling referential integrity foreign key excel data cleaning queries",
    text: "TerpShield — a relational database project (BUDT702 Database Systems, Group 2 with Emily Charron, Sophie Waldman, and Nandini Sinha). Problem: turn the University of Maryland Police Department's public 2024 arrest reports and daily crime/incident logs into a queryable database that answers real campus-safety questions. Approach: Enny's team modeled four entities — Case, Arrest, Disposition, and Location — into a normalized Microsoft SQL Server schema (schema [Shield]) with primary keys, foreign keys, and referential-integrity business rules; they cleaned thousands of raw rows in Excel (standardizing charges like DUI, stripping problem punctuation) and filtered out unmatched records so foreign-key constraints held. Outcome: four analytical SQL queries surfaced the insights — how many offenses were arrested in January 2024, the most common offense committed by males, how many cases were under CBE, and the peak crime hour, which turned out to be at night. Tech: Microsoft SQL Server, SSMS, T-SQL, ERD design, and Excel for data cleaning. It shows Enny's data-modeling and SQL fundamentals on real-world public data."
  },
  {
    id: "proj-salebot",
    label: "Side project — Subdued Sale Bot",
    tags: "side project hobby fun personal subdued sale bot web scraping scraper python beautifulsoup requests telegram github actions cron automation deals price drop discount api personal build code",
    text: "Subdued Sale Bot — a personal side project. Problem: Enny shops one clothing brand (Subdued) a lot and kept manually checking for markdowns, but good sizes sell out fast. Approach: she built a Python bot that pulls deals two ways — the store's search API across 10 product categories and its promo pages scraped with BeautifulSoup — and flags anything under a price threshold or 10%+ off, deduping against a JSON memory file so it only reports new drops. Outcome: it runs itself every 6 hours on GitHub Actions and sends her Telegram alerts; it's hands-off price monitoring that has caught 60+ deals with no server and no manual checking. Tech: Python, requests, BeautifulSoup, the Telegram Bot API, GitHub Actions (cron), and JSON state. It shows Enny likes to automate tedious things with small, practical tools."
  },
  {
    id: "proj-bloombooth",
    label: "Side project — Bloombooth",
    tags: "side project hobby fun personal bloombooth photobooth photo booth camera webcam pictures frames stickers customize customizable community board wall likes feedback i was here web app react canvas webrtc supabase postgres realtime telegram build code",
    text: "Bloombooth — a personal side project. It's a retro photo-booth web app built with React, the Canvas API, and WebRTC for live camera capture. You take a picture in the browser, then make it your own with switchable frames and customizable stickers composed on a canvas. A Supabase (Postgres) database powers a real-time shared community wall where people post their favorite shots, like others' photos, and leave feedback that's delivered to Enny via the Telegram Bot API. It's a playful, full-stack web app (live at ennyng18.github.io/bloombooth). It shows Enny's creative, user-experience-minded side and her full-stack range — building something fun and interactive, not just analytical."
  },
  {
    id: "availability",
    label: "What I'm looking for",
    tags: "availability looking for roles hire hiring opportunities job seeking data bi analyst full time graduate 2026 want fit interested",
    text: "Enny is looking for Data Analyst and Business Intelligence Analyst roles where she can turn data into decisions — building dashboards, KPI reporting, and analysis that helps teams act. She is completing her MSIS & AI master's in December 2026 and is open to opportunities. The best way to start a conversation is email: honganh.ng18@gmail.com."
  }
];

/* Lightweight retriever: term-overlap scoring with light tag weighting. */
(function () {
  const STOP = new Set("a an and the of to in on for with is are was were be been do does what who how why when where which that this you your i my me about tell can could would should her she his he they it as at or".split(" "));
  function toks(s) {
    return (s.toLowerCase().match(/[a-z0-9.]+/g) || [])
      .map(w => w.replace(/^\.+|\.+$/g, ""))
      .filter(w => w.length > 1 && !STOP.has(w));
  }
  window.ennyRetrieve = function (query, k = 4) {
    const q = toks(query);
    if (!q.length) return window.ENNY_KB.slice(0, 2);
    const scored = window.ENNY_KB.map(chunk => {
      const hay = (chunk.tags + " " + chunk.text).toLowerCase();
      const tagToks = new Set(toks(chunk.tags));
      let score = 0;
      for (const t of q) {
        if (tagToks.has(t)) score += 3;          // strong: explicit tag hit
        else if (hay.includes(t)) score += 1;    // weak: body mention
      }
      return { chunk, score };
    }).filter(s => s.score > 0)
      .sort((a, b) => b.score - a.score);
    // attach score so callers can gauge confidence (RAG-style fallback)
    const top = scored.slice(0, k).map(s => { s.chunk._score = s.score; return s.chunk; });
    // Nothing matched — let the caller decide on a fallback.
    if (!top.length) return [];
    return top;
  };
})();
