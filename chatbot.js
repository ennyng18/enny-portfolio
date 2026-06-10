/* chatbot.js — OFFLINE résumé chat for static hosting (GitHub Pages).
   No backend, no API keys. Answers are first-person, grounded in knowledge.js
   via the same lightweight retriever, mapped to canned responses in Enny's voice. */

(function () {
  "use strict";

  const EMAIL = "honganh.ng18@gmail.com";

  // RAG fallback: shown verbatim when retrieval isn't confident enough to answer.
  const FALLBACK = `I was not provided the answer for this question. Please feel free to reach out to Enny at ${EMAIL} for any questions.`;
  // Minimum top-chunk score to count as a confident match (a tag hit scores 3).
  const MIN_CONFIDENCE = 3;

  /* First-person answers keyed to knowledge.js chunk ids.
     The retriever picks the best-matching chunk; we speak it in Enny's voice. */
  const SAY = {
    identity: `I'm Enny Nguyen, a Data & Business Intelligence Analyst and an MS in Information Systems & AI candidate at the University of Maryland's Smith School (graduating December 2026). The fastest way to reach me is ${EMAIL} or 301-640-9859.`,
    positioning: `I turn messy operational and financial data into decisions. My core strengths are BI and reporting (Tableau, Power BI, Excel modeling, KPI scorecards), data analysis and validation (SQL, Python, R, pandas), and translating business needs into clear specs and documentation. I like to frame the business problem first, then build the dashboard or model that answers it.`,
    "edu-masters": `I'm finishing my M.S. in Information Systems & AI at the University of Maryland's Robert H. Smith School of Business, with a 3.85 GPA — expected December 2026.`,
    "edu-bachelors": `I earned my B.S. in Information Systems (Operations Management & Business Analytics track) from UMD's Smith School in May 2025. My coursework covered Data Analytics, Business Process Simulation, Database Management Systems, Python, R, and Project Management.`,
    "skills-bi": `On the BI and reporting side I work in Tableau, Power BI, and Excel modeling — building dashboards, scorecards, KPI reports, and recurring performance views with clear report specs.`,
    "skills-data": `For data analysis I use SQL, Python, R, and pandas — data wrangling, preprocessing, validation, and trend, pattern, and variance analysis.`,
    "skills-ops": `On the operations side I'm strong at business problem framing, root cause analysis, process improvement, and working operating metrics and cost-benefit tradeoffs.`,
    "skills-data-eng": `For data structures and integration I work with relational databases, ERP/CRM concepts, data pipelines, source-to-target mapping, data dictionaries and lineage, plus PySpark, Hadoop, and GCP.`,
    "skills-docs": `For systems and documentation I produce ERDs, DFDs, CRUD matrices, data dictionaries, report requirements, and reporting QA — the unglamorous parts that make reporting reliable.`,
    "skills-languages": `I speak three languages: English, Vietnamese, and Chinese.`,
    "exp-w2": `At The W2 Group I'm an AI Systems Analyst & Integration Consultant (Jan 2026–present). I work with client stakeholders and a 5-person MSIS & AI capstone team to define business needs and system design, then turn them into technical specs, source-to-target mappings, and structured docs — DFDs, ERDs, data dictionaries, and SOWs.`,
    "exp-triplea": `At Triple A Holdings I'm a Business Analytics Consultant (Jan 2026–present). I analyzed operational and financial data in Python, SQL, and Excel to find root causes — cutting process time ~25% — built Tableau dashboards and KPI reports that cut manual reporting 40%, added validation checks that reduced errors 30%, and automated reporting to save 10+ hours a week.`,
    "exp-kpmg": `At KPMG I was a Consultant Intern in Financial Risk Management in Hanoi (summer 2023). I built Excel-based analytical models for operational risk patterns — improving analysis efficiency ~25% — and structured Power BI outputs and client-facing docs into decision-ready formats.`,
    "proj-capstone": `My capstone, the Digital Operations System for Neisha Thai, replaced disconnected spreadsheets with one system. My team designed a normalized 9-table MySQL schema and built a Flask app with secure role-based access — separate customer, employee, and manager portals on one database, with loyalty points, shift scheduling, and inventory management. There's a live demo right on this page.`,
    "proj-airbnb": `Probably my favorite: Airbnb Perfect-Review Prediction, a data-mining competition. We engineered high-signal features from 69 raw fields and compared five model families — XGBoost won at 0.829 AUC and 78% accuracy, and we placed Top 2 in the cohort. I ran the model training and evaluation.`,
    "proj-terpshield": `TerpShield turned UMD Police's public 2024 arrest and incident logs into a queryable SQL Server database. We modeled four entities with full referential integrity, cleaned thousands of rows in Excel, and wrote analytical queries — including finding that crime peaks at night. There's an interactive SQL sandbox on this page.`,
    "proj-salebot": `My Subdued Sale Bot is a personal automation project. It's a Python bot that pulls deals from a store's search API and promo pages (BeautifulSoup), flags markdowns, and dedupes against JSON memory — running every 6 hours on GitHub Actions and pinging me on Telegram. It's caught 60+ deals with no server and no manual checking.`,
    "proj-bloombooth": `Bloombooth is a retro photo-booth web app I built with React, the Canvas API, and WebRTC for live camera capture. You take a picture, then customize it with switchable frames and stickers composed on a canvas. A Supabase (Postgres) backend powers a real-time community wall where people post their shots, like others, and leave feedback that reaches me through the Telegram Bot API. It's the playful, full-stack side of my work — there's a live demo linked on this page.`,
    availability: `I'm looking for Data Analyst and Business Intelligence Analyst roles where I can turn data into decisions — dashboards, KPI reporting, and analysis that helps teams act. I finish my MSIS & AI master's in December 2026 and I'm open to opportunities. The best way to start a conversation is email: ${EMAIL}.`
  };

  /* Intent shortcuts that should win regardless of retrieval. */
  function intent(qRaw) {
    const q = " " + qRaw.toLowerCase() + " ";
    const has = (...words) => words.some(w => q.includes(w));

    if (has(" hi ", " hey ", " hello ", " yo ", "howdy"))
      return `Hi! I'm Enny's assistant — ask me about her skills, experience, projects, or what she's looking for. Try one of the suggestions, or just type a question.`;

    if (has("email", "contact", "reach", "get in touch", "phone", "call you", "hire you", "how do i"))
      return `The best way to reach me is email — ${EMAIL} — or by phone at 301-640-9859. I'd love to hear from you.`;

    if (has("best project", "most impressive", "favorite project", "favourite project", "proud", "coolest"))
      return `${SAY["proj-airbnb"]} If you want something more product-shaped, my Neisha Thai capstone has a full working demo on this page too.`;

    if (has("impact", "results", "achievements", "accomplishments", "outcomes", "metrics you", "what results"))
      return `A few results I'm proud of: at Triple A Holdings I cut process time ~25%, cut manual reporting 40%, reduced reporting errors 30%, and automated 10+ hours of work a week. At KPMG my Excel risk models lifted analysis efficiency ~25%. And in a data-mining competition my XGBoost model hit 0.829 AUC and placed Top 2.`;

    if (has("experience", "work history", "where have you worked", "jobs", "career"))
      return `${SAY["exp-triplea"]} I'm also an AI Systems Analyst & Integration Consultant at The W2 Group, and before that interned in Financial Risk Management at KPMG in Hanoi.`;

    if (has("education", "school", "degree", "study", "studying", "gpa", "college", "university", "graduate"))
      return `${SAY["edu-masters"]} I also earned my B.S. in Information Systems (Operations Management & Business Analytics) from UMD in May 2025.`;

    return null;
  }

  async function answer(question) {
    const chunks = window.ennyRetrieve(question, 3);
    const forced = intent(question);
    if (forced) {
      return { text: forced, chunks };
    }
    const top = chunks[0];
    // Only answer when retrieval is confident AND we have a voiced response.
    if (top && (top._score || 0) >= MIN_CONFIDENCE && SAY[top.id]) {
      return { text: SAY[top.id], chunks };
    }
    // Otherwise: honest RAG fallback, no sources.
    return { text: FALLBACK, chunks: [] };
  }

  /* ---- a single chat instance bound to a log + form ---- */
  function wireChat(root) {
    const log = root.querySelector("[data-log]");
    const form = root.querySelector("[data-form]");
    const input = form.querySelector("input");
    const send = form.querySelector("button");
    let busy = false;

    function scrollDown() { log.scrollTop = log.scrollHeight; }

    function addUser(t) {
      const el = document.createElement("div");
      el.className = "msg user";
      el.textContent = t;
      log.appendChild(el);
      scrollDown();
    }

    function addTyping() {
      const el = document.createElement("div");
      el.className = "msg bot";
      el.innerHTML = '<div class="body"><span class="typing"><i></i><i></i><i></i></span></div>';
      log.appendChild(el);
      scrollDown();
      return el;
    }

    function fillBot(el, text, chunks) {
      const sources = chunks && chunks.length
        ? `<div class="sources"><span class="lbl">sourced from</span>${chunks.map(c => `<span>${c.label}</span>`).join("")}</div>`
        : "";
      el.innerHTML = `<div class="body">${escapeHtml(text)}</div>${sources}`;
      scrollDown();
    }

    function escapeHtml(s) {
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    async function ask(q) {
      if (busy || !q.trim()) return;
      busy = true; send.disabled = true; input.value = "";
      addUser(q);
      const typingEl = addTyping();
      const { text, chunks } = await answer(q);
      // small, natural-feeling delay so the typing indicator reads as "thinking"
      setTimeout(() => {
        fillBot(typingEl, text, chunks);
        busy = false; send.disabled = false;
        input.focus();
      }, 480);
    }

    form.addEventListener("submit", (e) => { e.preventDefault(); ask(input.value); });
    return { ask };
  }

  /* ---- boot ---- */
  document.addEventListener("DOMContentLoaded", () => {
    const inline = document.querySelector("#chat-inline");
    const dock = document.querySelector("#chat-dock");
    const inlineApi = inline ? wireChat(inline) : null;
    wireChat(dock);

    document.querySelectorAll(".ask-suggest button").forEach(btn => {
      btn.addEventListener("click", () => {
        inlineApi && inlineApi.ask(btn.dataset.q || btn.textContent);
      });
    });

    const fab = document.querySelector("#chat-fab");
    const dockEl = document.querySelector("#chat-dock");
    const closeBtn = dockEl && dockEl.querySelector(".close");
    let opened = false;
    function openDock() {
      dockEl.classList.remove("closed");
      fab.classList.add("hide");
      if (!opened) {
        opened = true;
        const log = dockEl.querySelector("[data-log]");
        const el = document.createElement("div");
        el.className = "msg bot";
        el.innerHTML = '<div class="body">Hi! I\u2019m Enny\u2019s assistant \u2014 ask me anything about her work, skills, projects, or what she\u2019s looking for.</div>';
        log.appendChild(el);
      }
      setTimeout(() => dockEl.querySelector("input").focus(), 220);
    }
    function closeDock() { dockEl.classList.add("closed"); fab.classList.remove("hide"); }
    fab && fab.addEventListener("click", openDock);
    closeBtn && closeBtn.addEventListener("click", closeDock);
  });
})();
