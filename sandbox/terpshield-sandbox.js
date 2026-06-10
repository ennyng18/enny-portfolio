/* ============================================================
   TerpShield sandbox — interactive schema explorer + SQL console
   ============================================================ */
(function () {
  const tabsEl   = document.getElementById('tabs');
  const fieldsEl = document.getElementById('fields');
  const titleEl  = document.getElementById('tblTitle');
  const sqlEl    = document.getElementById('sql');
  const hlEl     = document.getElementById('hl');
  const runBtn   = document.getElementById('runBtn');
  const resultsEl= document.getElementById('results');
  const schemaWrap = document.getElementById('schemaWrap');
  const erdEl    = document.getElementById('erd');
  const modeToggle = document.getElementById('modeToggle');

  let active = 'Case';

  /* ---------- syntax highlight ---------- */
  const KEYWORDS = /\b(SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|INNER|OUTER|ON|GROUP|BY|ORDER|HAVING|AS|AND|OR|NOT|IN|COUNT|SUM|AVG|MIN|MAX|CASE|WHEN|THEN|ELSE|END|DESC|ASC|LIMIT|DISTINCT|MONTH|YEAR|DAY)\b/g;
  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function highlight(src){
    // protect strings & comments first via placeholder tokens
    const store = [];
    let s = esc(src);
    s = s.replace(/(--[^\n]*)/g, m => { store.push('<span class="tok-com">'+m+'</span>'); return '%%TK'+(store.length-1)+'%%'; });
    s = s.replace(/(&#39;|')(.*?)(&#39;|')/g, m => { store.push('<span class="tok-str">'+m+'</span>'); return '%%TK'+(store.length-1)+'%%'; });
    s = s.replace(KEYWORDS, m => '<span class="tok-key">'+m+'</span>');
    s = s.replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
    s = s.replace(/%%TK(\d+)%%/g, (_, i) => store[i]);
    return s;
  }
  function paint(){ hlEl.innerHTML = highlight(sqlEl.value) + '\n'; }
  sqlEl.addEventListener('input', paint);

  /* ---------- entity tabs ---------- */
  ENTITY_ORDER.forEach(name => {
    const b = document.createElement('button');
    b.className = 'tab' + (name === active ? ' on' : '');
    b.textContent = name;
    b.addEventListener('click', () => selectEntity(name));
    tabsEl.appendChild(b);
  });

  function selectEntity(name){
    active = name;
    [...tabsEl.children].forEach(c => c.classList.toggle('on', c.textContent === name));
    const ent = ENTITIES[name];
    titleEl.textContent = name.toUpperCase() + ' — FIELDS TABLE';
    fieldsEl.innerHTML = ent.fields.map(f => {
      const badge = f.key === 'PK' ? '<span class="pk">PK</span>'
                  : f.key === 'FK' ? '<span class="fk">FK</span>' : '';
      return `<div class="field">
        <div class="left">${badge}<span class="fname">${f.name}</span></div>
        <div class="right"><div class="ftype">${f.type}</div><div class="fdesc">${f.desc}</div></div>
      </div>`;
    }).join('');
    sqlEl.value = ent.sql;
    paint();
    resetResults();
  }

  /* ---------- mode toggle ---------- */
  modeToggle.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      modeToggle.querySelectorAll('button').forEach(b => b.classList.remove('on'));
      btn.classList.add('on');
      const erd = btn.dataset.mode === 'erd';
      erdEl.classList.toggle('show', erd);
      schemaWrap.classList.toggle('hide', erd);
    });
  });

  /* ---------- results ---------- */
  function resetResults(){
    resultsEl.innerHTML = `<div class="res-empty">
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#5f6e90" stroke-width="1.6"><ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>
      <p>Run the SQL query to pull records from the campus-safety repository.</p>
      <p class="tip">Tip: switch entities above to load a matching analytical query, then Execute.</p>
    </div>`;
  }

  // best-effort: figure out which compiled query the editor text maps to
  function detectQuery(){
    const t = sqlEl.value.toLowerCase();
    if (t.includes("status = 'cbe'") || t.includes('cbe')) return ENTITIES.Disposition;
    if (t.includes("sex = 'male'") || (t.includes('group by') && t.includes('charge'))) return ENTITIES.Arrest;
    if (t.includes('crimewindow') || t.includes('arresttime') || t.includes('when a.')) return ENTITIES.Location;
    if (t.includes('month(') || t.includes('= 1')) return ENTITIES.Case;
    return ENTITIES[active];
  }

  function renderResult(res){
    const ths = res.columns.map(c => `<th class="${c.num?'num':''}">${c.label}</th>`).join('');
    const trs = res.rows.map(r => '<tr>' + res.columns.map(c =>
      `<td class="${c.num?'num':''}">${r[c.key]}</td>`).join('') + '</tr>').join('');
    resultsEl.innerHTML = `
      <div class="res-head">
        <span class="q">query ok · ${res.rows.length} row${res.rows.length===1?'':'s'} returned</span>
        <span class="count">▌ ${res.rows.length} ✓</span>
      </div>
      <table class="res"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>
      <div class="res-find"><span class="dot">▸ finding&nbsp;&nbsp;</span>${res.finding}</div>`;
  }

  function execute(){
    runBtn.disabled = true;
    const oldHTML = runBtn.innerHTML;
    runBtn.innerHTML = '<span class="tri">▦</span> Running…';
    resultsEl.innerHTML = `<div class="res-empty"><p>Executing against TerpShield&nbsp;DB…</p></div>`;
    setTimeout(() => {
      try {
        const q = detectQuery();
        renderResult(q.run());
      } catch (e) {
        resultsEl.innerHTML = `<div class="res-empty"><p style="color:#e08a8a">Query error — reset an entity tab to restore a valid query.</p></div>`;
      }
      runBtn.disabled = false;
      runBtn.innerHTML = oldHTML;
    }, 480);
  }
  runBtn.addEventListener('click', execute);
  sqlEl.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); execute(); }
  });

  /* ---------- init ---------- */
  selectEntity('Case');
})();
