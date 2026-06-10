/* app.js — Neisha Thai sandbox. Hash router + role-based views over the
   in-memory DB. Recreates the real Flask app's flows with no backend. */
(function () {
  "use strict";
  const DB = window.DB;
  const app = () => document.getElementById("app");
  const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* ---------- toast ---------- */
  function toast(msg, good) {
    let host = document.querySelector(".toast-host");
    if (!host) { host = document.createElement("div"); host.className = "toast-host"; document.body.appendChild(host); }
    const t = document.createElement("div");
    t.className = "toasty" + (good ? " good" : "");
    t.textContent = msg;
    host.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  /* ---------- chrome (demo bar + nav) ---------- */
  function demoBar() {
    const s = DB.session;
    const roleSel = s.role ? `
      <div class="role-switch">
        <span style="color:#cfd4dc">View as</span>
        <select onchange="NEISHA.switchRole(this.value)">
          ${["customer", "employee", "manager"].map(r => `<option value="${r}" ${s.role === r ? "selected" : ""}>${cap(r)}</option>`).join("")}
        </select>
      </div>` : "";
    return `<div class="demo-bar">
      <span class="tag">Live demo</span>
      <b>Neisha Thai — Digital Operations System</b>
      <span style="color:#9aa0aa">Sandbox · no backend · data resets on reload</span>
      <span class="spacer"></span>
      ${roleSel}
      <a class="back" href="../Enny Nguyen — Portfolio.html#work" onclick="if(window.parent!==window){window.parent.postMessage('neisha-close','*');event.preventDefault();}">← Back to portfolio</a>
    </div>`;
  }

  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function nav() {
    const s = DB.session;
    let links = "";
    if (s.role === "customer") links = navLinks([["#/customer", "Dashboard"], ["#/customer/history", "Rewards History"], ["#/customer/redeem", "Redeem Rewards"], ["#/customer/profile", "My Profile"]]);
    else if (s.role === "employee") links = navLinks([["#/employee", "Dashboard"], ["#/employee/inventory", "Inventory"], ["#/employee/points", "Points Input"], ["#/employee/schedule", "Schedule"]]);
    else if (s.role === "manager") links = navLinks([["#/manager", "Dashboard"], ["#/manager/inventory", "Manage Inventory"], ["#/manager/add", "Add Inventory"], ["#/manager/users", "Manage Users"], ["#/manager/points", "Points Input"], ["#/manager/schedule", "Schedule"]]);
    const right = s.role
      ? `<li class="nav-item"><span class="nav-link nav-greet">Hello, ${esc(s.name)}</span></li><li class="nav-item"><a class="nav-link" href="#/logout">Logout</a></li>`
      : `<li class="nav-item"><a class="nav-link" href="#/login">Login</a></li>`;
    return `<nav class="navbar navbar-expand-lg navbar-light bg-white">
      <div class="container-fluid" style="max-width:1120px">
        <a class="navbar-brand" href="#/"><img src="assets/neisha-logo.png" alt="Neisha Thai"></a>
        <ul class="navbar-nav me-auto">${links}</ul>
        <ul class="navbar-nav">${right}</ul>
      </div>
    </nav>`;
  }
  function navLinks(items) {
    const h = location.hash || "#/";
    return items.map(([href, label]) => `<li class="nav-item"><a class="nav-link ${h === href ? "active" : ""}" href="${href}">${label}</a></li>`).join("");
  }

  function shell(inner, opts) {
    opts = opts || {};
    const chrome = opts.bare ? "" : demoBar() + (opts.noNav ? "" : nav());
    app().innerHTML = chrome + inner;
  }

  /* ---------- routes ---------- */
  function landing() {
    shell(`
      <section class="landing" style="background-image:url('assets/hero-dish.png')">
        <div class="landing-panel">
          <div class="eyebrow">Est. 1999 · Northern Virginia</div>
          <h1>Welcome to<br><span>NEISHA THAI</span> CUISINE</h1>
          <p>An oasis of Thai culinary craft — and the staff &amp; loyalty platform that keeps it running. Sign in to explore the customer, employee, and manager portals.</p>
          <div class="landing-cta">
            <a class="btn btn-gold" href="#/login">Enter the portal</a>
            <a class="btn btn-ghost" href="#/login">View demo roles</a>
          </div>
        </div>
      </section>`, { noNav: true });
  }

  function login() {
    shell(`
      <div class="login-wrap">
        <div class="login-art" style="background-image:url('assets/login-dish.png')">
          <div class="art-copy">
            <h2>Join our loyalty program</h2>
            <p>Earn points on every order. Exclusive deals for our loyal guests.</p>
          </div>
        </div>
        <div class="login-form">
          <h2>Customer &amp; Staff Log in</h2>
          <div class="sub">Welcome back to Neisha Thai.</div>
          <form onsubmit="NEISHA.formLogin(event)">
            <input class="form-control" type="email" placeholder="Enter Email" value="jamie@example.com" required>
            <input class="form-control" type="password" placeholder="Password" value="demo" required>
            <button class="btn-login w-100" type="submit">Log In</button>
          </form>
          <div class="demo-creds">
            <div class="lbl">Demo — one click to explore any role</div>
            <div class="role-cards">
              <div class="role-card" onclick="NEISHA.loginAs('customer')"><div class="ic">🎟️</div><div class="nm">Customer</div><div class="ds">Points &amp; rewards</div></div>
              <div class="role-card" onclick="NEISHA.loginAs('employee')"><div class="ic">🧑‍🍳</div><div class="nm">Employee</div><div class="ds">Inventory &amp; shifts</div></div>
              <div class="role-card" onclick="NEISHA.loginAs('manager')"><div class="ic">🗂️</div><div class="nm">Manager</div><div class="ds">Full operations</div></div>
            </div>
          </div>
        </div>
      </div>`, { noNav: true });
  }

  /* ----- CUSTOMER ----- */
  function custDash() {
    if (!guard("customer")) return;
    const r = DB.rewards;
    shell(page(`
      <div class="crumbs">Customer portal</div>
      <h1>Hi, ${esc(DB.session.name)} 👋</h1>
      <div class="lead-sub">Here's your loyalty summary.</div>
      <div class="stat-grid">
        <div class="stat-card accent"><div class="k">Points balance</div><div class="v">${r.points}</div><div class="sm" style="color:rgba(255,255,255,.75)">Worth up to $${Math.floor(r.points / 10)} in rewards</div></div>
        <div class="stat-card"><div class="k">Lifetime visits</div><div class="v">${DB.transactions.length}</div></div>
        <div class="stat-card"><div class="k">Rewards redeemed</div><div class="v">${DB.redeemed.length}</div></div>
      </div>
      <div class="tiles">
        <div class="tile" onclick="location.hash='#/customer/redeem'"><div class="ic">🎁</div><h3>Redeem rewards</h3><p>Spend points on free dishes &amp; discounts.</p></div>
        <div class="tile" onclick="location.hash='#/customer/history'"><div class="ic">🧾</div><h3>Rewards history</h3><p>Your points, visits, and redemptions.</p></div>
        <div class="tile" onclick="location.hash='#/customer/profile'"><div class="ic">⚙️</div><h3>My profile</h3><p>Update your name and email.</p></div>
      </div>`));
  }

  function custHistory() {
    if (!guard("customer")) return;
    shell(page(`
      <div class="crumbs">Customer portal</div>
      <h1>Rewards history</h1>
      <div class="lead-sub">Points balance: <b>${DB.rewards.points}</b></div>
      <div class="panel mt-section"><div class="panel-head">Transactions</div>
        <table class="inv"><thead><tr><th>Date</th><th>Amount</th><th>Points earned</th></tr></thead><tbody>
        ${DB.transactions.map(t => `<tr><td>${t.date}</td><td>$${t.amount.toFixed(2)}</td><td>+${t.points}</td></tr>`).join("")}
        </tbody></table>
      </div>
      <div class="panel mt-section"><div class="panel-head">Redeemed rewards</div>
        <table class="inv"><thead><tr><th>Date</th><th>Reward</th><th>Points spent</th></tr></thead><tbody>
        ${DB.redeemed.length ? DB.redeemed.map(r => `<tr><td>${r.date}</td><td>${esc(r.title)}</td><td>−${r.cost}</td></tr>`).join("") : `<tr><td colspan="3" class="muted">No redemptions yet.</td></tr>`}
        </tbody></table>
      </div>`));
  }

  let redeemSel = new Set();
  function custRedeem() {
    if (!guard("customer")) return;
    redeemSel = new Set();
    render();
    function render() {
      const pts = DB.rewards.points;
      let spend = 0; redeemSel.forEach(id => spend += DB.promotions.find(p => p.id === id).cost);
      shell(page(`
        <div class="crumbs">Customer portal</div>
        <h1>Redeem your rewards</h1>
        <div class="lead-sub">Current points: <b>${pts}</b> · selecting <b>${redeemSel.size}</b> · spending <b>${spend}</b> · remaining <b>${pts - spend}</b></div>
        <div class="promo-grid">
          ${DB.promotions.map(p => {
            const locked = p.cost > pts && !redeemSel.has(p.id);
            const sel = redeemSel.has(p.id);
            return `<div class="promo ${sel ? "sel" : ""} ${locked ? "locked" : ""}" ${locked ? "" : `onclick="NEISHA.togglePromo(${p.id})"`}>
              <div class="check">✓</div>
              <div class="top"><span class="nm">${esc(p.title)}</span><span class="cost">${p.cost} pts</span></div>
              <div class="ds">${esc(p.desc)}${locked ? " · <span style='color:#b11226'>not enough points</span>" : ""}</div>
            </div>`;
          }).join("")}
        </div>
        <div class="mt-section">
          <button class="btn btn-primary" ${redeemSel.size && spend <= pts ? "" : "disabled"} onclick="NEISHA.doRedeem()">Redeem selected (${spend} pts)</button>
        </div>`));
    }
    window.NEISHA.togglePromo = (id) => { redeemSel.has(id) ? redeemSel.delete(id) : redeemSel.add(id); render(); };
    window.NEISHA.doRedeem = () => {
      let spend = 0; redeemSel.forEach(id => spend += DB.promotions.find(p => p.id === id).cost);
      if (!redeemSel.size || spend > DB.rewards.points) return;
      const today = new Date().toISOString().slice(0, 10);
      redeemSel.forEach(id => { const p = DB.promotions.find(x => x.id === id); DB.redeemed.unshift({ id: DB._ids.txn++, title: p.title, cost: p.cost, date: today }); });
      DB.rewards.points -= spend;
      toast("Rewards redeemed! Show this to your server.", true);
      location.hash = "#/customer/history";
    };
  }

  function custProfile() {
    if (!guard("customer")) return;
    const u = DB.users.find(x => x.id === 5);
    shell(page(`
      <div class="crumbs">Customer portal</div>
      <h1>My profile</h1>
      <div class="lead-sub">Update your account details.</div>
      <div class="panel" style="max-width:520px"><div style="padding:22px">
        <form onsubmit="NEISHA.saveProfile(event)">
          <label class="form-label">Name</label>
          <input id="pf-name" class="form-control mb-3" value="${esc(u.name)}">
          <label class="form-label">Email</label>
          <input id="pf-email" class="form-control mb-3" type="email" value="${esc(u.email)}">
          <button class="btn btn-primary">Save changes</button>
        </form>
      </div></div>`));
    window.NEISHA.saveProfile = (e) => { e.preventDefault(); u.name = document.getElementById("pf-name").value; u.email = document.getElementById("pf-email").value; DB.session.name = u.name; toast("Profile updated", true); custProfile(); };
  }

  /* ----- EMPLOYEE ----- */
  function empDash() {
    if (!guard("employee")) return;
    const next = DB.shifts[0];
    shell(page(`
      <div class="crumbs">Employee portal</div>
      <h1>Welcome, ${esc(DB.session.name)}</h1>
      <div class="lead-sub">Your shift &amp; inventory tools.</div>
      <div class="stat-grid">
        <div class="stat-card accent"><div class="k">Next shift</div><div class="v" style="font-size:24px">${next.date}</div><div class="sm" style="color:rgba(255,255,255,.75)">${next.type} · ${next.position}</div></div>
        <div class="stat-card"><div class="k">Upcoming shifts</div><div class="v">${DB.shifts.length}</div></div>
        <div class="stat-card"><div class="k">Inventory items</div><div class="v">${DB.inventory.length}</div></div>
      </div>
      <div class="tiles">
        <div class="tile" onclick="location.hash='#/employee/inventory'"><div class="ic">📦</div><h3>Inventory</h3><p>Check stock and update counts.</p></div>
        <div class="tile" onclick="location.hash='#/employee/schedule'"><div class="ic">📅</div><h3>Schedule</h3><p>Your shifts &amp; time-off requests.</p></div>
        <div class="tile" onclick="location.hash='#/employee/points'"><div class="ic">➕</div><h3>Points input</h3><p>Add loyalty points for a customer.</p></div>
      </div>`));
  }

  function inventoryView(canDelete) {
    const role = DB.session.role;
    shell(page(`
      <div class="crumbs">${cap(role)} portal</div>
      <h1>Inventory</h1>
      <div class="lead-sub">${canDelete ? "Update quantities, or add and remove items." : "Check stock levels and update counts."}</div>
      ${canDelete ? `<a class="btn btn-primary mb-3" href="#/manager/add">Add new inventory item</a>` : ""}
      <div class="panel"><div class="sched-scroll">
      <table class="inv"><thead><tr><th>Item</th><th>Quantity</th><th>Units</th><th>Supplier</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody id="inv-body">
      ${DB.inventory.map(it => `<tr data-id="${it.id}">
        <td>${esc(it.item)}</td>
        <td><input type="number" min="0" step="0.01" value="${it.quantity}" data-q="${it.id}"></td>
        <td>${esc(it.units)}</td>
        <td>${esc(it.supplier)}</td>
        <td><span class="pill ${it.quantity < 20 ? "low" : "ok"}">${it.quantity < 20 ? "Low" : "OK"}</span></td>
        <td>
          <button class="btn btn-success btn-sm me-2" onclick="NEISHA.invUpdate(${it.id})">Update</button>
          ${canDelete ? `<button class="btn btn-danger btn-sm" onclick="NEISHA.invDelete(${it.id})">Delete</button>` : ""}
        </td>
      </tr>`).join("")}
      </tbody></table>
      </div></div>`));
    window.NEISHA.invUpdate = (id) => { const it = DB.inventory.find(x => x.id === id); it.quantity = parseFloat(document.querySelector(`[data-q="${id}"]`).value) || 0; toast("Item updated", true); inventoryView(canDelete); };
    window.NEISHA.invDelete = (id) => { DB.inventory = DB.inventory.filter(x => x.id !== id); toast("Item deleted"); inventoryView(canDelete); };
  }
  function empInv() { if (!guard("employee")) return; inventoryView(false); }
  function mgrInv() { if (!guard("manager")) return; inventoryView(true); }

  function mgrAdd() {
    if (!guard("manager")) return;
    shell(page(`
      <div class="crumbs">Manager portal</div>
      <h1>Add inventory item</h1>
      <div class="lead-sub">New stock is added to the shared inventory.</div>
      <div class="panel" style="max-width:560px"><div style="padding:22px">
        <form onsubmit="NEISHA.addItem(event)">
          <label class="form-label">Item</label><input id="ai-item" class="form-control mb-3" required placeholder="e.g. Lemongrass">
          <div class="row">
            <div class="col"><label class="form-label">Quantity</label><input id="ai-qty" type="number" min="0" step="0.01" class="form-control mb-3" required value="20"></div>
            <div class="col"><label class="form-label">Units</label><input id="ai-units" class="form-control mb-3" placeholder="OZ / EA / Cups" value="OZ"></div>
          </div>
          <label class="form-label">Supplier</label><input id="ai-sup" class="form-control mb-3" placeholder="e.g. US Foods" value="US Foods">
          <button class="btn btn-primary">Add item</button>
          <a class="btn btn-secondary ms-2" href="#/manager/inventory">Cancel</a>
        </form>
      </div></div>`));
    window.NEISHA.addItem = (e) => {
      e.preventDefault();
      DB.inventory.push({ id: DB._ids.inv++, item: document.getElementById("ai-item").value, quantity: parseFloat(document.getElementById("ai-qty").value) || 0, units: document.getElementById("ai-units").value, supplier: document.getElementById("ai-sup").value });
      toast("Inventory item added", true);
      location.hash = "#/manager/inventory";
    };
  }

  function pointsInput() {
    const role = DB.session.role;
    shell(page(`
      <div class="crumbs">${cap(role)} portal</div>
      <h1>Points input</h1>
      <div class="lead-sub">Add loyalty points to a customer after a purchase.</div>
      <div class="panel" style="max-width:540px"><div style="padding:22px">
        <form onsubmit="NEISHA.addPoints(event)">
          <label class="form-label">Customer email</label>
          <input id="pi-email" class="form-control mb-3" type="email" value="jamie@example.com" required>
          <div class="row">
            <div class="col"><label class="form-label">Purchase amount ($)</label><input id="pi-amt" class="form-control mb-3" type="number" step="0.01" value="40.00"></div>
            <div class="col"><label class="form-label">Points to add</label><input id="pi-pts" class="form-control mb-3" type="number" value="40" required></div>
          </div>
          <button class="btn btn-primary">Add points</button>
        </form>
        <p class="muted mt-3" style="font-size:13px">Demo customer: <b>jamie@example.com</b> (currently ${DB.rewards.points} pts)</p>
      </div></div>`));
    window.NEISHA.addPoints = (e) => {
      e.preventDefault();
      const email = document.getElementById("pi-email").value.trim();
      const pts = parseInt(document.getElementById("pi-pts").value) || 0;
      const amt = parseFloat(document.getElementById("pi-amt").value) || 0;
      const cust = DB.users.find(u => u.email === email && u.role === "customer");
      if (!cust) { toast("Customer not found"); return; }
      DB.rewards.points += pts;
      DB.transactions.unshift({ id: DB._ids.txn++, amount: amt, points: pts, date: new Date().toISOString().slice(0, 10) });
      toast(`Added ${pts} points to ${cust.name}`, true);
      pointsInput();
    };
  }
  function empPoints() { if (!guard("employee")) return; pointsInput(); }
  function mgrPoints() { if (!guard("manager")) return; pointsInput(); }

  function scheduleGrid(highlightMine) {
    return `<div class="panel"><div class="panel-head">Weekly schedule</div><div class="sched-scroll" style="padding:14px">
      <table class="sched"><thead><tr><th></th>${DB.days.map(d => `<th>${d}</th>`).join("")}</tr></thead><tbody>
      ${DB.schedule.filter(r => !highlightMine || r.mine).map(r => `<tr><td class="name">${esc(r.name)}</td>${r.row.map(c => c === "N/A" ? `<td class="cell off">N/A</td>` : `<td class="cell ${highlightMine && r.mine ? "mine" : ""}">${c}</td>`).join("")}</tr>`).join("")}
      </tbody></table></div></div>`;
  }

  function empSched() {
    if (!guard("employee")) return;
    shell(page(`
      <div class="crumbs">Employee portal</div>
      <h1>My schedule</h1>
      <div class="lead-sub">Your shifts this week and time-off requests.</div>
      ${scheduleGrid(true)}
      <div class="panel mt-section"><div class="panel-head">Upcoming shifts</div>
        ${DB.shifts.map(s => `<div class="shift-row"><span class="date">${s.date}</span><span class="type">${s.type}</span><span class="pos">${s.position}</span></div>`).join("")}
      </div>
      <div class="panel mt-section"><div style="padding:20px">
        <div style="font-weight:600;margin-bottom:12px">Request time off</div>
        <form class="row g-2" onsubmit="NEISHA.reqOff(event)">
          <div class="col-auto"><input id="to-date" type="date" class="form-control" required></div>
          <div class="col-auto"><select id="to-shift" class="form-select"><option>All Day</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></div>
          <div class="col-auto"><button class="btn btn-primary">Submit request</button></div>
        </form>
      </div></div>`));
    window.NEISHA.reqOff = (e) => { e.preventDefault(); const d = document.getElementById("to-date").value; if (!d) return; DB.timeOff.push({ id: DB._ids.off++, employee: DB.session.name, date: d, shift: document.getElementById("to-shift").value, status: "pending" }); toast("Time-off request submitted", true); e.target.reset(); };
  }

  function mgrSched() {
    if (!guard("manager")) return;
    render();
    function render() {
      shell(page(`
        <div class="crumbs">Manager portal</div>
        <h1>Schedule</h1>
        <div class="lead-sub">All staff shifts, plus pending time-off requests.</div>
        ${scheduleGrid(false)}
        <div class="panel mt-section"><div class="panel-head">Create a shift</div><div style="padding:20px">
          <form class="row g-2" onsubmit="NEISHA.createShift(event)">
            <div class="col-auto"><select id="cs-emp" class="form-select">${DB.users.filter(u => u.role === "employee").map(u => `<option>${esc(u.name)}</option>`).join("")}</select></div>
            <div class="col-auto"><input id="cs-date" type="date" class="form-control" required></div>
            <div class="col-auto"><select id="cs-type" class="form-select"><option>Morning</option><option>Afternoon</option><option>Evening</option></select></div>
            <div class="col-auto"><select id="cs-pos" class="form-select"><option>Server</option><option>Chef</option><option>Host</option></select></div>
            <div class="col-auto"><button class="btn btn-primary">Create shift</button></div>
          </form>
        </div></div>
        <div class="panel mt-section"><div class="panel-head">Time-off requests</div>
          ${DB.timeOff.length ? DB.timeOff.map(r => `<div class="shift-row">
            <span class="date">${r.date}</span><span class="type">${esc(r.employee)} · ${r.shift}</span>
            <span class="pos" style="background:${r.status === "approved" ? "#e7f6ec" : r.status === "rejected" ? "#fdecec" : "#fff3e0"}">${cap(r.status)}</span>
            ${r.status === "pending" ? `<button class="btn btn-success btn-sm ms-2" onclick="NEISHA.handleOff(${r.id},'approved')">Approve</button><button class="btn btn-outline-danger btn-sm ms-1" onclick="NEISHA.handleOff(${r.id},'rejected')">Reject</button>` : ""}
          </div>`).join("") : `<div class="shift-row muted">No pending requests.</div>`}
        </div>`));
    }
    window.NEISHA.createShift = (e) => { e.preventDefault(); const d = document.getElementById("cs-date").value; if (!d) return; toast(`Shift created for ${document.getElementById("cs-emp").value}`, true); e.target.reset(); };
    window.NEISHA.handleOff = (id, status) => { const r = DB.timeOff.find(x => x.id === id); r.status = status; toast(`Request ${status}`, true); render(); };
  }

  /* ----- MANAGER: users ----- */
  function mgrUsers() {
    if (!guard("manager")) return;
    render();
    function render() {
      shell(page(`
        <div class="crumbs">Manager portal</div>
        <h1>Manage users</h1>
        <div class="lead-sub">All accounts across roles.</div>
        <div class="panel"><div class="sched-scroll">
          <table class="inv"><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead><tbody>
          ${DB.users.map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}</td><td><span class="pill ${u.role === "manager" ? "low" : "ok"}">${cap(u.role)}</span></td>
            <td>${u.role === "manager" ? `<span class="muted" style="font-size:13px">protected</span>` : `<button class="btn btn-outline-danger btn-sm" onclick="NEISHA.delUser(${u.id})">Delete</button>`}</td></tr>`).join("")}
          </tbody></table>
        </div></div>
        <div class="panel mt-section"><div class="panel-head">Add a user</div><div style="padding:20px">
          <form class="row g-2" onsubmit="NEISHA.addUser(event)">
            <div class="col-auto"><input id="nu-name" class="form-control" placeholder="Name" required></div>
            <div class="col-auto"><input id="nu-email" class="form-control" type="email" placeholder="Email" required></div>
            <div class="col-auto"><select id="nu-role" class="form-select"><option value="customer">Customer</option><option value="employee">Employee</option><option value="manager">Manager</option></select></div>
            <div class="col-auto"><button class="btn btn-primary">Add user</button></div>
          </form>
        </div></div>`));
    }
    window.NEISHA.addUser = (e) => { e.preventDefault(); DB.users.push({ id: DB._ids.user++, name: document.getElementById("nu-name").value, email: document.getElementById("nu-email").value, role: document.getElementById("nu-role").value }); toast("User added", true); render(); };
    window.NEISHA.delUser = (id) => { DB.users = DB.users.filter(u => u.id !== id); toast("User deleted"); render(); };
  }

  function mgrDash() {
    if (!guard("manager")) return;
    const low = DB.inventory.filter(i => i.quantity < 20).length;
    shell(page(`
      <div class="crumbs">Manager portal</div>
      <h1>Operations dashboard</h1>
      <div class="lead-sub">Everything across Neisha Thai at a glance.</div>
      <div class="stat-grid">
        <div class="stat-card accent"><div class="k">Team members</div><div class="v">${DB.users.filter(u => u.role !== "customer").length}</div><div class="sm" style="color:rgba(255,255,255,.75)">across all roles</div></div>
        <div class="stat-card"><div class="k">Inventory items</div><div class="v">${DB.inventory.length}</div><div class="sm">${low} running low</div></div>
        <div class="stat-card"><div class="k">Pending time-off</div><div class="v">${DB.timeOff.filter(r => r.status === "pending").length}</div></div>
        <div class="stat-card"><div class="k">Active promotions</div><div class="v">${DB.promotions.length}</div></div>
      </div>
      <div class="tiles">
        <div class="tile" onclick="location.hash='#/manager/inventory'"><div class="ic">📦</div><h3>Manage inventory</h3><p>Update, add, or remove stock.</p></div>
        <div class="tile" onclick="location.hash='#/manager/schedule'"><div class="ic">📅</div><h3>Schedule</h3><p>Shifts &amp; time-off approvals.</p></div>
        <div class="tile" onclick="location.hash='#/manager/users'"><div class="ic">👥</div><h3>Manage users</h3><p>Add or remove accounts.</p></div>
        <div class="tile" onclick="location.hash='#/manager/points'"><div class="ic">➕</div><h3>Points input</h3><p>Credit a customer's loyalty points.</p></div>
      </div>`));
  }

  /* ---------- helpers ---------- */
  function page(inner) { return `<div class="page">${inner}</div>`; }
  function guard(role) {
    if (DB.session.role !== role) { location.hash = "#/login"; return false; }
    return true;
  }

  /* ---------- public actions ---------- */
  window.NEISHA = {
    loginAs(role) {
      const u = DB.users.find(x => x.role === role);
      DB.session = { role, name: u.name, userId: u.id };
      location.hash = "#/" + role;
    },
    formLogin(e) { e.preventDefault(); this.loginAs("customer"); },
    switchRole(role) { this.loginAs(role); },
  };

  /* ---------- router ---------- */
  const routes = {
    "#/": landing, "": landing, "#/login": login,
    "#/logout": () => { DB.session = { role: null, name: null, userId: null }; location.hash = "#/"; },
    "#/customer": custDash, "#/customer/history": custHistory, "#/customer/redeem": custRedeem, "#/customer/profile": custProfile,
    "#/employee": empDash, "#/employee/inventory": empInv, "#/employee/points": empPoints, "#/employee/schedule": empSched,
    "#/manager": mgrDash, "#/manager/inventory": mgrInv, "#/manager/add": mgrAdd, "#/manager/users": mgrUsers, "#/manager/points": mgrPoints, "#/manager/schedule": mgrSched
  };
  function route() {
    const fn = routes[location.hash] || landing;
    fn();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  window.addEventListener("DOMContentLoaded", route);
  if (document.readyState !== "loading") route();
})();
