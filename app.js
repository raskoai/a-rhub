const icons = {
  dashboard: '<svg viewBox="0 0 24 24"><path d="M4 13h7V4H4v9Zm9 7h7V4h-7v16ZM4 20h7v-5H4v5Z"/></svg>',
  inbox: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4V4Z"/><path d="M4 14h5l2 3h2l2-3h5"/></svg>',
  artists: '<svg viewBox="0 0 24 24"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>',
  team: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-8 0v2"/><circle cx="12" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M2 21v-2a4 4 0 0 1 3-3.87"/></svg>',
  reviews: '<svg viewBox="0 0 24 24"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h10"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 1.98l.05.05a2.1 2.1 0 0 1-2.98 2.98l-.05-.05a1.8 1.8 0 0 0-1.98-.36 1.8 1.8 0 0 0-1.1 1.66V21a2.1 2.1 0 0 1-4.2 0v-.08A1.8 1.8 0 0 0 8.4 19.3a1.8 1.8 0 0 0-1.98.36l-.05.05a2.1 2.1 0 0 1-2.98-2.98l.05-.05A1.8 1.8 0 0 0 3.8 14.7a1.8 1.8 0 0 0-1.66-1.1H2a2.1 2.1 0 0 1 0-4.2h.08A1.8 1.8 0 0 0 3.7 8.3a1.8 1.8 0 0 0-.36-1.98l-.05-.05a2.1 2.1 0 0 1 2.98-2.98l.05.05A1.8 1.8 0 0 0 8.3 3.7h.1A1.8 1.8 0 0 0 9.5 2.08V2a2.1 2.1 0 0 1 4.2 0v.08A1.8 1.8 0 0 0 14.8 3.7h.1a1.8 1.8 0 0 0 1.98-.36l.05-.05a2.1 2.1 0 0 1 2.98 2.98l-.05.05a1.8 1.8 0 0 0-.36 1.98v.1a1.8 1.8 0 0 0 1.66 1.1H22a2.1 2.1 0 0 1 0 4.2h-.08A1.8 1.8 0 0 0 19.4 15Z"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7V5Z" fill="currentColor" stroke="none"/></svg>'
};

const navItems = [
  ["dashboard", "Dashboard"],
  ["inbox", "Demo Inbox"],
  ["artists", "Artists"],
  ["team", "A&R Team"],
  ["reviews", "Reviews"],
  ["settings", "Settings"]
];

const demos = [
  { id: "midnight-pressure", title: "Midnight Pressure", artist: "Nova Vale", genre: "Alt Pop", bpm: 118, date: "Jul 08, 2026", assigned: "Mara Stone", status: "New", ratings: [4, 5, 5, 4] },
  { id: "silver-static", title: "Silver Static", artist: "Saint Vanta", genre: "Electronic R&B", bpm: 96, date: "Jul 07, 2026", assigned: "Keon Ellis", status: "Listening", ratings: [5, 4, 4, 5] },
  { id: "velvet-echo", title: "Velvet Echo", artist: "Iris North", genre: "Dark Pop", bpm: 124, date: "Jul 06, 2026", assigned: "Lena Cross", status: "Under Review", ratings: [4, 4, 5, 5] },
  { id: "chrome-prayer", title: "Chrome Prayer", artist: "Orion Lux", genre: "Hyperpop", bpm: 152, date: "Jul 05, 2026", assigned: "Mara Stone", status: "Accepted", ratings: [5, 5, 4, 5] },
  { id: "low-lit", title: "Low Lit", artist: "Maison Grey", genre: "Indie Soul", bpm: 82, date: "Jul 04, 2026", assigned: "Dante Vale", status: "Rejected", ratings: [3, 3, 2, 3] },
  { id: "black-car", title: "Black Car Theory", artist: "Kairo Nine", genre: "Rap", bpm: 144, date: "Jul 03, 2026", assigned: "Lena Cross", status: "New", ratings: [4, 3, 5, 4] }
];

const artists = [
  { name: "Nova Vale", genre: "Alt Pop", releases: "2 singles planned", contract: "Term sheet drafted", notes: "Sharp visual identity, strong chorus writing.", social: ["IG", "TikTok", "Spotify"] },
  { name: "Saint Vanta", genre: "Electronic R&B", releases: "EP in A&R", contract: "Negotiation", notes: "Excellent vocal tone. Needs producer pairing.", social: ["IG", "YouTube", "DSP"] },
  { name: "Orion Lux", genre: "Hyperpop", releases: "Debut campaign", contract: "Signed", notes: "High velocity fan base and strong short-form metrics.", social: ["TikTok", "Discord", "Spotify"] }
];

const team = [
  { name: "Mara Stone", role: "Head of A&R", demos: 38, signed: 5, avg: "91%" },
  { name: "Keon Ellis", role: "Senior A&R", demos: 27, signed: 3, avg: "86%" },
  { name: "Lena Cross", role: "Scout Lead", demos: 31, signed: 4, avg: "88%" },
  { name: "Dante Vale", role: "Creative Strategy", demos: 19, signed: 2, avg: "82%" }
];

const reviews = [
  { who: "Mara Stone", decision: "Accepted demo", date: "Jul 08, 2026", comment: "Nova Vale has a complete world. Move to final call with legal." },
  { who: "Keon Ellis", decision: "Requested changes", date: "Jul 07, 2026", comment: "Hook is strong. Need a cleaner second verse and less crowded mix." },
  { who: "Lena Cross", decision: "Under review", date: "Jul 06, 2026", comment: "Artist metrics moved 32% week over week. Keep listening panel open." },
  { who: "Dante Vale", decision: "Rejected demo", date: "Jul 04, 2026", comment: "Good voice, but the record does not fit the current signing lane." }
];

let state = {
  route: "dashboard",
  selectedDemo: demos[0].id,
  search: "",
  sidebarOpen: false,
  user: JSON.parse(localStorage.getItem("hollowsUser") || "null")
};

function saveUser(user) {
  localStorage.setItem("hollowsUser", JSON.stringify(user));
  state.user = user;
  render();
}

function initials(name) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2);
}

function setRoute(route) {
  state.route = route;
  state.sidebarOpen = false;
  render();
  requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" }));
}

function setDemo(id) {
  state.selectedDemo = id;
  state.route = "demo-detail";
  render();
  requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" }));
}

function renderLogin() {
  document.querySelector("#app").innerHTML = `
    <main class="login-screen">
      <section class="login-brand">
        <img class="brand-logo" src="./assets/logo.png" alt="TheHollows logo" />
        <div>
          <p class="eyebrow">Internal A&R command system</p>
          <h1>TheHollows A&R Hub</h1>
        </div>
        <div class="brand-meta">
          <span>TheHollows Records</span>
          <span>Global signing operations</span>
        </div>
      </section>
      <section class="login-panel-wrap">
        <form class="login-panel" id="loginForm">
          <p class="eyebrow">Secure label login</p>
          <h2>Enter the review floor.</h2>
          <p class="login-copy">Demo intelligence, artist pipeline, team permissions, and signing decisions in one private workspace.</p>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" type="email" autocomplete="email" value="ar@thehollows.records" required />
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" type="password" autocomplete="current-password" value="hollows2026" required />
          </div>
          <button class="primary-btn" type="submit">Sign In</button>
          <p class="login-hint">Demo database is stored locally in this browser for prototype access.</p>
        </form>
      </section>
    </main>
  `;
  document.querySelector("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#email").value.trim();
    saveUser({ name: "A&R Director", email });
  });
}

function shell(inner) {
  const nav = navItems.map(([key, label]) => `
    <button class="${state.route === key ? "active" : ""}" onclick="setRoute('${key}')">${icons[key]}<span>${label}</span></button>
  `).join("");

  return `
    <div class="app-shell">
      <aside class="sidebar ${state.sidebarOpen ? "open" : ""}">
        <img class="brand-logo" src="./assets/logo.png" alt="TheHollows logo" />
        <div class="label-chip">TheHollows Records</div>
        <nav class="nav">${nav}</nav>
        <div class="sidebar-footer">
          <strong>A&R Signal</strong>
          <span>Weekly scout confidence is up 18%. Three demos are ready for executive review.</span>
        </div>
      </aside>
      <main class="main">
        <header class="topbar">
          <button class="icon-btn mobile-menu" onclick="state.sidebarOpen = !state.sidebarOpen; render()" aria-label="Open menu">${icons.menu}</button>
          <div class="search">${icons.search}<input placeholder="Search demos, artists, reviewers" value="${state.search}" oninput="state.search = this.value; render()" /></div>
          <div class="current-label">Current label: TheHollows Records</div>
          <button class="icon-btn" aria-label="Notifications">${icons.bell}</button>
          <button class="profile" onclick="localStorage.removeItem('hollowsUser'); state.user = null; render()"><span class="avatar">${initials(state.user.name)}</span><span>${state.user.name}</span>${icons.user}</button>
        </header>
        <section class="content">${inner}</section>
      </main>
    </div>
  `;
}

function stat(label, value) {
  return `<article class="stat-card"><span>${label}</span><strong>${value}</strong></article>`;
}

function renderDashboard() {
  return `
    <div class="section-title">
      <div><p class="eyebrow">Dashboard</p><h2>Signing pipeline</h2><p>Live A&R overview for demos, reviewers, artists, and final decisions.</p></div>
      <button class="secondary-btn" onclick="setRoute('inbox')">Review Inbox</button>
    </div>
    <div class="grid stats-grid">
      ${stat("New demos this week", "142")}
      ${stat("Pending reviews", "24")}
      ${stat("Accepted artists", "8")}
      ${stat("Rejected demos", "67")}
      ${stat("Active A&R members", "12")}
    </div>
    <div class="grid dashboard-grid">
      <section class="table-panel">
        <div class="panel-header"><h3>Decision velocity</h3><span>7 day view</span></div>
        <div class="pipeline">
          ${["New", "Listening", "Under Review", "Accepted", "Rejected"].map((name, index) => {
            const values = [142, 57, 24, 8, 67];
            const widths = [92, 48, 32, 18, 56];
            return `<div class="pipeline-row"><span>${name}</span><div class="bar"><i style="width:${widths[index]}%"></i></div><strong>${values[index]}</strong></div>`;
          }).join("")}
        </div>
      </section>
      <section class="table-panel">
        <div class="panel-header"><h3>Priority demos</h3><span>Executive queue</span></div>
        <div class="pipeline">
          ${demos.slice(0, 4).map((demo) => `<button class="secondary-btn" onclick="setDemo('${demo.id}')">${demo.title}</button>`).join("")}
        </div>
      </section>
    </div>
  `;
}

function demoCard(demo) {
  return `
    <button class="demo-card" onclick="setDemo('${demo.id}')" aria-label="Open ${demo.title} by ${demo.artist}">
      <div class="cover"><span class="status">${demo.status}</span></div>
      <div class="demo-meta">
        <h3>${demo.title}</h3>
        <p>${demo.artist}</p>
        <div class="meta-grid">
          <span><strong>${demo.genre}</strong>Genre</span>
          <span><strong>${demo.bpm}</strong>BPM</span>
          <span><strong>${demo.date}</strong>Submitted</span>
          <span><strong>${demo.assigned}</strong>Assigned A&R</span>
        </div>
      </div>
    </button>
  `;
}

function renderInbox() {
  const term = state.search.toLowerCase();
  const filtered = demos.filter((demo) => `${demo.title} ${demo.artist} ${demo.genre} ${demo.status}`.toLowerCase().includes(term));
  return `
    <div class="section-title">
      <div><p class="eyebrow">Demo Inbox</p><h2>Submission control room</h2><p>Professional review queue with assigned owners, metadata, and status movement.</p></div>
      <span class="status">${filtered.length} Visible</span>
    </div>
    <div class="grid demo-grid">${filtered.map(demoCard).join("")}</div>
  `;
}

function stars(value, label) {
  return `<div class="rating-row"><strong>${label}:</strong><div class="stars">${[1, 2, 3, 4, 5].map((n) => `<button class="${n > value ? "dim" : ""}">★</button>`).join("")}</div></div>`;
}

function renderDemoDetail() {
  const demo = demos.find((item) => item.id === state.selectedDemo) || demos[0];
  const bars = Array.from({ length: 52 }, (_, index) => {
    const height = 22 + ((index * 17) % 68);
    return `<i style="height:${height}px"></i>`;
  }).join("");
  return `
    <div class="detail-title">
      <div><p class="eyebrow">Demo page</p><h2>${demo.title}</h2><p>${demo.artist} · ${demo.genre} · ${demo.bpm} BPM · Assigned to ${demo.assigned}</p></div>
      <button class="secondary-btn" onclick="setRoute('inbox')">Back to Inbox</button>
    </div>
    <div class="detail-grid">
      <section class="detail-panel">
        <div class="audio-player">
          <div class="player-row">
            <button class="play" aria-label="Play demo">${icons.play}</button>
            <div class="waveform">${bars}</div>
            <strong>02:48</strong>
          </div>
        </div>
        <div class="ratings">
          ${stars(demo.ratings[0], "Production")}
          ${stars(demo.ratings[1], "Originality")}
          ${stars(demo.ratings[2], "Viral Potential")}
          ${stars(demo.ratings[3], "Artist Potential")}
        </div>
        <div class="actions">
          <button class="primary-btn">Accept Demo</button>
          <button class="secondary-btn">Request Changes</button>
          <button class="danger-btn">Reject Demo</button>
        </div>
      </section>
      <aside class="detail-panel">
        <p class="eyebrow">Artist information</p>
        <h3>${demo.artist}</h3>
        <p class="muted">Strong brand clarity, clean visual language, and measurable short-form lift. Audience skew is 18-28 with above-average saves.</p>
        <div class="meta-grid">
          <span><strong>${demo.date}</strong>Submission date</span>
          <span><strong>${demo.status}</strong>Status</span>
          <span><strong>12.8K</strong>Monthly listeners</span>
          <span><strong>34%</strong>Social growth</span>
        </div>
      </aside>
    </div>
    <div class="detail-grid" style="margin-top:16px">
      <section class="detail-panel">
        <p class="eyebrow">Notes</p>
        <textarea class="field" placeholder="Add private A&R notes">Hook lands in the first 22 seconds. Production has enough negative space for vocal identity. Recommend producer call before final offer.</textarea>
      </section>
      <section class="detail-panel">
        <p class="eyebrow">Internal comments</p>
        <div class="comment"><strong>Mara Stone</strong><p>This sounds expensive without trying too hard. Keep it in executive queue.</p></div>
        <div class="comment"><strong>Keon Ellis</strong><p>Mix reference is close. Artist story needs sharpening before signing memo.</p></div>
      </section>
    </div>
  `;
}

function renderArtists() {
  return `
    <div class="section-title"><div><p class="eyebrow">Artists</p><h2>Signed and developing roster</h2><p>Profiles for releases, social context, notes, and contract state.</p></div></div>
    <div class="grid artist-grid">
      ${artists.map((artist) => `
        <article class="artist-card">
          <div class="portrait">${initials(artist.name)}</div>
          <h3>${artist.name}</h3>
          <p class="muted">${artist.genre}</p>
          <div class="link-row">${artist.social.map((link) => `<span class="mini-link">${link}</span>`).join("")}</div>
          <p class="muted">${artist.notes}</p>
          <div class="contract"><span>${artist.releases}</span><strong>${artist.contract}</strong></div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderTeam() {
  return `
    <div class="section-title"><div><p class="eyebrow">A&R Team</p><h2>Reviewer performance</h2><p>Assigned demos, signing output, and review confidence by team member.</p></div></div>
    <div class="grid team-grid">
      ${team.map((member) => `
        <article class="team-card">
          <div class="portrait">${initials(member.name)}</div>
          <h3>${member.name}</h3>
          <p class="muted">${member.role}</p>
          <div class="meta-grid">
            <span><strong>${member.demos}</strong>Assigned demos</span>
            <span><strong>${member.signed}</strong>Signed artists</span>
            <span><strong>${member.avg}</strong>Review accuracy</span>
            <span><strong>4.8</strong>Avg rating</span>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderReviews() {
  return `
    <div class="section-title"><div><p class="eyebrow">Reviews</p><h2>Decision timeline</h2><p>Audit trail for who reviewed, what changed, and why the call was made.</p></div></div>
    <div class="timeline">
      ${reviews.map((review) => `
        <article class="timeline-item">
          <div><strong>${review.who}</strong><p class="muted">${review.date}</p></div>
          <div><strong>${review.decision}</strong><p class="muted">${review.comment}</p></div>
          <span class="status">Logged</span>
        </article>
      `).join("")}
    </div>
  `;
}

function renderSettings() {
  const groups = [
    ["Team permissions", ["Executive approval required", "Reviewer-only mode", "Contract access"]],
    ["Notifications", ["High-priority demos", "Decision digest", "Comment mentions"]],
    ["Label settings", ["Private submission portal", "Watermarked audio", "Auto-assign demos"]]
  ];
  return `
    <div class="section-title"><div><p class="eyebrow">Settings</p><h2>Label operations</h2><p>Control team permissions, notification policy, and private label configuration.</p></div></div>
    <div class="grid settings-grid">
      ${groups.map(([title, items]) => `
        <section class="detail-panel">
          <h3>${title}</h3>
          <div class="setting-list">
            ${items.map((item) => `<div class="toggle-row"><span>${item}</span><button class="toggle" aria-label="${item} enabled"><i></i></button></div>`).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `;
}

function render() {
  if (!state.user) {
    renderLogin();
    return;
  }

  const views = {
    dashboard: renderDashboard,
    inbox: renderInbox,
    "demo-detail": renderDemoDetail,
    artists: renderArtists,
    team: renderTeam,
    reviews: renderReviews,
    settings: renderSettings
  };

  document.querySelector("#app").innerHTML = shell((views[state.route] || renderDashboard)());
}

window.setRoute = setRoute;
window.setDemo = setDemo;
window.state = state;
window.render = render;
render();
