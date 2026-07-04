const state = {
  step: 0,
  childName: "Aarav",
  childAge: "12",
  guardian: "prateek@email.com",
  consent: {
    allergy: true,
    schoolLabel: true,
    offers: false,
  },
};

const steps = [
  {
    title: "Order dinner in 24 minutes",
    subtext: "KidSafe mode appears only when the order is for a child.",
    render: () => `
      <div class="card restaurant">
        <div class="food">🍱</div>
        <div>
          <h3>Homely Bowls</h3>
          <p class="small">Dal khichdi, curd, fruit cup • 4.6 • Near you</p>
          <div class="tag-row">
            <span class="tag">No spicy default</span>
            <span class="tag">Allergy note supported</span>
          </div>
        </div>
      </div>
      <div class="choice active">
        <div class="row">
          <div>
            <h3>Ordering for a child</h3>
            <p class="small">Use a protected profile for school, tuition, or home delivery.</p>
          </div>
          <span class="check">✓</span>
        </div>
      </div>
      <button class="primary" onclick="next()">Start KidSafe order</button>
    `,
  },
  {
    title: "Create a child profile",
    subtext: "We ask for the minimum data needed to prepare and deliver this order.",
    render: () => `
      <div class="input-group">
        <label>Child first name</label>
        <input value="${state.childName}" oninput="state.childName=this.value" />
      </div>
      <div class="input-group">
        <label>Age</label>
        <input value="${state.childAge}" oninput="state.childAge=this.value" />
      </div>
      <div class="choice active">
        <div class="row">
          <div>
            <h3>Delivery context</h3>
            <p class="small">School gate, 1:15 PM. Rider sees only delivery instructions.</p>
          </div>
          <span class="check">✓</span>
        </div>
      </div>
      <button class="primary" onclick="next()">Continue</button>
    `,
  },
  {
    title: "Plain-language data notice",
    subtext: "Purpose, data, retention, and rights are shown before guardian consent.",
    render: () => `
      <div class="notice-list">
        ${notice("🧾", "Needed for order", "Name, age band, delivery note, allergy note, and guardian contact.")}
        ${notice("⏳", "Kept briefly", "Order data is retained for support and compliance, then child profile can be deleted.")}
        ${notice("🚫", "Never used for ads", "No behavioural monitoring, child tracking, or targeted offers.")}
        ${notice("🛠", "Parent controls", "Access, correct, withdraw consent, or erase the child profile anytime.")}
      </div>
      <button class="primary" onclick="next()">Send consent request</button>
    `,
  },
  {
    title: "Verify guardian",
    subtext: "A one-time verification links consent to the parent or lawful guardian.",
    render: () => `
      <div class="input-group">
        <label>Guardian email or mobile</label>
        <input value="${state.guardian}" oninput="state.guardian=this.value" />
      </div>
      <div class="card">
        <h3>OTP sent</h3>
        <p class="small">Prototype code for verification</p>
        <div class="otp"><div>2</div><div>4</div><div>9</div><div>1</div></div>
      </div>
      <button class="primary" onclick="next()">Verify and review consent</button>
    `,
  },
  {
    title: "Guardian consent",
    subtext: "Essential processing is clear; optional child data uses granular permission.",
    render: () => `
      ${toggle("Delivery and payment processing", "Required to place and deliver this order.", true, "locked")}
      ${toggle("Save allergy note for future child orders", "Helps restaurants avoid ingredients like peanuts.", state.consent.allergy, "allergy")}
      ${toggle("Print school-safe delivery label", "Shows first name and class note only on the package.", state.consent.schoolLabel, "schoolLabel")}
      ${toggle("Personalised offers for this child", "Disabled because child profiles cannot be used for targeted ads.", false, "disabled")}
      <button class="primary" onclick="next()">Allow and place order</button>
    `,
  },
  {
    title: "Order placed in KidSafe mode",
    subtext: "The child receives food. The platform stores only the approved data.",
    render: () => `
      <div class="safe-badge">✓</div>
      <div class="card">
        <div class="row">
          <div>
            <h3>${state.childName}'s khichdi bowl</h3>
            <p class="small">Rider can see delivery note, not age, guardian email, or consent history.</p>
          </div>
          <strong>₹189</strong>
        </div>
      </div>
      <div class="tag-row">
        <span class="tag">No ad profile created</span>
        <span class="tag">Consent logged</span>
        <span class="tag">Profile deletable</span>
      </div>
      <button class="primary" onclick="next()">Open privacy dashboard</button>
    `,
  },
  {
    title: "Child privacy dashboard",
    subtext: "The parent can audit data, change consent, or delete the child profile.",
    render: () => `
      <div class="card">
        <h3>${state.childName}'s data controls</h3>
        <div class="metric">
          <div class="metric-row"><span class="small">Active permissions</span><strong>3</strong></div>
        </div>
        <div class="metric">
          <div class="metric-row"><span class="small">Ad signals</span><strong>0</strong></div>
        </div>
        <div class="metric-row metric"><span class="small">Last consent update</span><b>Today</b></div>
      </div>
      ${toggle("Allergy note", "Used only for child-safe restaurant preparation.", state.consent.allergy, "allergy")}
      ${toggle("School-safe label", "Used only on this order's delivery package.", state.consent.schoolLabel, "schoolLabel")}
      <div class="bottom-bar">
        <button class="secondary" onclick="restart()">Replay</button>
        <button class="ghost" onclick="alert('Deletion request captured in audit log')">Delete profile</button>
      </div>
    `,
  },
];

function notice(icon, title, copy) {
  return `
    <div class="card notice-item">
      <span class="icon">${icon}</span>
      <div>
        <h3>${title}</h3>
        <p class="small">${copy}</p>
      </div>
    </div>
  `;
}

function toggle(title, copy, on, key) {
  const locked = key === "locked";
  const disabled = key === "disabled";
  const toggleClass = `toggle ${on ? "on" : ""} ${locked ? "locked" : ""}`;
  const click = locked || disabled ? "" : `onclick="flip('${key}')"`;
  return `
    <div class="toggle-row" ${click}>
      <div>
        <h3>${title}</h3>
        <p class="small">${copy}</p>
      </div>
      <span class="${toggleClass}"></span>
    </div>
  `;
}

function render() {
  const current = steps[state.step];
  const percent = ((state.step + 1) / steps.length) * 100;
  document.getElementById("app").innerHTML = `
    <div class="app-header">
      <div class="brand-row">
        <div class="brand"><span class="logo">K</span><span>KidSafe</span></div>
        <span class="pill">Step ${state.step + 1}/${steps.length}</span>
      </div>
      <h2>${current.title}</h2>
      <p class="subtext">${current.subtext}</p>
    </div>
    <div class="content">
      <div class="progress"><span style="width:${percent}%"></span></div>
      <div style="height:16px"></div>
      ${current.render()}
    </div>
  `;
}

function next() {
  state.step = Math.min(state.step + 1, steps.length - 1);
  render();
}

function restart() {
  state.step = 0;
  render();
}

function flip(key) {
  state.consent[key] = !state.consent[key];
  render();
}

render();
