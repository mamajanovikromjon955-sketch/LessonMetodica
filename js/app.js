let currentLang = "uz";
let soundEnabled = true;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playTone(type) {
  if (!soundEnabled) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  const now = audioCtx.currentTime;

  if (type === "jump") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.18);
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
    osc.start(now); osc.stop(now + 0.2);
  } else if (type === "splash") {
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.35);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.36);
    osc.start(now); osc.stop(now + 0.36);
  } else if (type === "win") {
    osc.type = "triangle";
    osc.frequency.setValueAtTime(523, now);
    osc.frequency.setValueAtTime(659, now + 0.12);
    osc.frequency.setValueAtTime(784, now + 0.24);
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
    osc.start(now); osc.stop(now + 0.5);
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang] && I18N[lang][key]) el.textContent = I18N[lang][key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (I18N[lang] && I18N[lang][key]) el.placeholder = I18N[lang][key];
  });
  renderMethods();
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.getElementById("soundToggleBtn").addEventListener("click", (e) => {
  soundEnabled = !soundEnabled;
  e.target.textContent = soundEnabled ? "🔊" : "🔇";
});

document.getElementById("fullscreenBtn").addEventListener("click", () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
});

document.querySelectorAll(".nav-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".nav-tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
  });
});

function renderMethods() {
  const query = document.getElementById("methodSearch").value.toLowerCase();
  const subj = document.getElementById("subjectFilter").value;
  const stage = document.getElementById("stageFilter").value;
  const grid = document.getElementById("methodsGrid");
  grid.innerHTML = "";

  const filtered = TEACHING_METHODS.filter(m => {
    const data = m[currentLang];
    const matchText = data.title.toLowerCase().includes(query) || data.desc.toLowerCase().includes(query);
    const matchSubj = subj === "all" || m.subject === subj;
    const matchStage = stage === "all" || m.stage === stage;
    return matchText && matchSubj && matchStage;
  });

  filtered.forEach(m => {
    const data = m[currentLang];
    const card = document.createElement("div");
    card.className = "method-card";
    card.innerHTML = `
      <div class="method-tags">
        <span class="tag">${data.tag}</span>
        <span class="tag fun">⏱ ${m.duration} • ${m.funLevel}</span>
      </div>
      <h3>${data.title}</h3>
      <div class="comic-strip">
        ${m.scenes.map((svg, idx) => `
          <div class="comic-frame">
            ${svg}
            <div class="comic-caption">${data.steps[idx]}</div>
          </div>
        `).join("")}
      </div>
      <p class="method-short">${data.desc}</p>
    `;
    card.addEventListener("click", () => openMethodModal(m));
    grid.appendChild(card);
  });
}

function openMethodModal(m) {
  const data = m[currentLang];
  const modal = document.getElementById("methodModal");
  document.getElementById("modalBody").innerHTML = `
    <span class="tag">${data.tag}</span>
    <h2 style="margin: 10px 0;">${data.title}</h2>
    <div class="comic-strip" style="margin: 14px 0;">
      ${m.scenes.map((svg, idx) => `
        <div class="comic-frame" style="padding: 12px;">
          ${svg}
          <div class="comic-caption" style="font-size:0.85rem;">${data.steps[idx]}</div>
        </div>
      `).join("")}
    </div>
    <p style="font-size:1.05rem; line-height:1.6; color:#1e293b;">${data.desc}</p>
  `;
  modal.classList.remove("hidden");
}

document.getElementById("closeModalBtn").addEventListener("click", () => {
  document.getElementById("methodModal").classList.add("hidden");
});
document.getElementById("methodSearch").addEventListener("input", renderMethods);
document.getElementById("subjectFilter").addEventListener("change", renderMethods);
document.getElementById("stageFilter").addEventListener("change", renderMethods);

const gameMenu = document.getElementById("gameMenu");
const gameArena = document.getElementById("gameArena");
const arenaBody = document.getElementById("arenaBody");
const arenaControls = document.getElementById("arenaControls");

document.querySelectorAll(".game-card").forEach(card => {
  card.addEventListener("click", () => {
    const game = card.dataset.game;
    gameMenu.classList.add("hidden");
    gameArena.classList.remove("hidden");
    if (game === "frog") initFrogGameSetup();
    if (game === "dna") initDnaGame();
    if (game === "protein") initProteinGame();
  });
});

document.getElementById("backToGamesBtn").addEventListener("click", () => {
  gameArena.classList.add("hidden");
  gameMenu.classList.remove("hidden");
});

function initFrogGameSetup() {
  document.getElementById("activeGameTitle").textContent = "🐸 " + I18N[currentLang].gameFrogTitle;
  arenaControls.innerHTML = "";
  const customList = getCustomQuestions();
  const topics = [...new Set(customList.map(q => q.topic))];

  arenaBody.innerHTML = `
    <div class="frog-setup-bar">
      <label><b>Jamoalar soni:</b></label>
      <select id="frogTeamCount" style="width:auto;">
        <option value="2">2 ta guruh (1 vs 1)</option>
        <option value="3">3 ta guruh (1 vs 2 vs 3)</option>
      </select>

      <label><b>Savollar bazasi:</b></label>
      <select id="frogQuestionSource" style="width:auto;">
        <option value="builtin:all">Tayyor: Barcha fanlar aralash</option>
        <option value="builtin:biology">Tayyor: Biologiya</option>
        <option value="builtin:physics">Tayyor: Fizika</option>
        <option value="builtin:geography">Tayyor: Geografiya</option>
        <option value="builtin:math">Tayyor: Matematika / Algebra</option>
        <option value="builtin:history">Tayyor: Tarix</option>
        <option value="builtin:lang_lit">Tayyor: Ona tili va Adabiyot</option>
        <option value="builtin:primary">Tayyor: Boshlangʻich sinf</option>
        ${customList.length ? `<option value="custom:all">⭐ Mening barcha savollarim (${customList.length})</option>` : ""}
        ${topics.map(t => `<option value="topic:${t}">📌 Mavzu: ${t}</option>`).join("")}
      </select>

      <button id="launchFrogBtn" class="btn-primary">${I18N[currentLang].startGameBtn}</button>
    </div>
    <div id="frogBoardContainer"></div>
  `;

  document.getElementById("launchFrogBtn").addEventListener("click", startFrogRace);
  startFrogRace();
}

function startFrogRace() {
  const numTeams = parseInt(document.getElementById("frogTeamCount").value, 10);
  const src = document.getElementById("frogQuestionSource").value;
  let pool = [];

  if (src.startsWith("builtin:")) {
    const key = src.split(":")[1];
    pool = [...BUILTIN_QUESTIONS[key]];
  } else if (src === "custom:all") {
    pool = getCustomQuestions().map(item => ({ q: item.q, opts: item.opts }));
  } else if (src.startsWith("topic:")) {
    const topicName = src.slice(6);
    pool = getCustomQuestions().filter(i => i.topic === topicName).map(i => ({ q: i.q, opts: i.opts }));
  }
  if (pool.length === 0) pool = [...BUILTIN_QUESTIONS.all];

  const totalSteps = 6;
  const teams = Array.from({ length: numTeams }, (_, i) => ({
    id: i,
    name: `${i + 1}-${I18N[currentLang].teamLabel}`,
    pos: 0,
    splashed: false,
    currentQ: null
  }));

  function pickRandomQ() {
    const raw = pool[Math.floor(Math.random() * pool.length)];
    const correctAns = raw.opts[0];
    const shuffled = [...raw.opts].sort(() => Math.random() - 0.5);
    return { q: raw.q, opts: shuffled, correct: correctAns };
  }

  teams.forEach(t => { t.currentQ = pickRandomQ(); });

  function renderPond() {
    const container = document.getElementById("frogBoardContainer");
    container.innerHTML = `
      <div class="frog-lanes teams-${numTeams}">
        ${teams.map(t => `
          <div class="pond-lane">
            <div class="lane-header">
              <span>${t.name}</span>
              <span>${t.pos} / ${totalSteps}</span>
            </div>
            <div class="lily-track">
              ${Array.from({ length: totalSteps + 1 }, (_, step) => {
                const isHere = t.pos === step;
                const isFinish = step === totalSteps;
                return `
                  <div class="lily-step ${isFinish ? "finish" : ""} ${isHere ? "has-frog" : ""}">
                    ${isHere ? `<span class="frog-avatar ${t.splashed ? "splash" : ""}">🐸</span>` : (isFinish ? "🏁 QIRGʻOQ" : `🌿 ${step}`)}
                  </div>
                `;
              }).join("")}
            </div>
            <div class="lane-question-box">
              ${t.pos >= totalSteps
                ? `<div style="text-align:center; padding:16px; font-size:1.3rem; font-weight:900; color:#16a34a;">${I18N[currentLang].winMsg}</div>`
                : `
                  <div class="lane-q-text">${t.currentQ.q}</div>
                  <div class="lane-options">
                    ${t.currentQ.opts.map(opt => `
                      <button class="opt-btn" data-team="${t.id}" data-ans="${opt.replace(/"/g, '&quot;')}">${opt}</button>
                    `).join("")}
                  </div>
                `
              }
            </div>
          </div>
        `).join("")}
      </div>
    `;

    container.querySelectorAll(".opt-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const tId = parseInt(btn.dataset.team, 10);
        const ans = btn.dataset.ans;
        const team = teams[tId];
        if (team.pos >= totalSteps) return;

        if (ans === team.currentQ.correct) {
          team.pos += 1;
          team.splashed = false;
          playTone(team.pos >= totalSteps ? "win" : "jump");
        } else {
          team.pos = Math.max(0, team.pos - 1);
          team.splashed = true;
          playTone("splash");
        }
        team.currentQ = pickRandomQ();
        renderPond();
      });
    });
  }

  renderPond();
}

function initDnaGame() {
  document.getElementById("activeGameTitle").textContent = "🧬 " + I18N[currentLang].gameDnaTitle;
  arenaControls.innerHTML = `<button id="resetDnaBtn" class="btn-primary">🔄 Yangi DNK Zanjiri</button>`;
  document.getElementById("resetDnaBtn").addEventListener("click", initDnaGame);

  const bases = ["A", "T", "G", "C"];
  const compMap = { A: "T", T: "A", G: "C", C: "G" };
  const template = Array.from({ length: 8 }, () => bases[Math.floor(Math.random() * 4)]);
  const totalHbonds = template.reduce((sum, b) => sum + (b === "A" || b === "T" ? 2 : 3), 0);

  const state = [
    { name: "1-Jamoa", built: [], error: "", done: false },
    { name: "2-Jamoa", built: [], error: "", done: false }
  ];

  function renderDna() {
    arenaBody.innerHTML = `
      <div style="text-align:center; margin-bottom:12px; font-weight:700; color:#047857;">
        Komplementarlik qoidasi: A = T (2 ta H-bogʻ) | G ≡ C (3 ta H-bogʻ) • Jami H-bogʻlar: ${totalHbonds} ta
      </div>
      <div class="bio-arena-grid">
        ${state.map((team, idx) => `
          <div class="bio-team-panel">
            <div style="display:flex; justify-content:space-between; font-weight:800; font-size:1.1rem;">
              <span>${team.name}</span>
              <span>${team.built.length} / ${template.length}</span>
            </div>
            <div class="dna-strand">
              ${template.map(b => `<div class="base-pill base-${b}"><span>${b}</span><small style="font-size:9px;">5'</small></div>`).join("")}
            </div>
            <div class="dna-strand">
              ${template.map((_, i) => {
                const val = team.built[i];
                return val
                  ? `<div class="base-pill base-${val}"><span>${val}</span><small style="font-size:9px;">3'</small></div>`
                  : `<div class="base-pill base-empty">?</div>`;
              }).join("")}
            </div>
            ${team.error ? `<div style="color:#dc2626; font-weight:800; text-align:center; margin:8px 0;">${team.error}</div>` : ""}
            ${team.done
              ? `<div style="text-align:center; font-size:1.3rem; font-weight:900; color:#059669; padding:12px;">${I18N[currentLang].winMsg}</div>`
              : `
                <div class="nucleotide-pad">
                  ${bases.map(b => `<button class="nuc-btn base-${b}" data-team="${idx}" data-base="${b}">${b}</button>`).join("")}
                </div>
              `
            }
          </div>
        `).join("")}
      </div>
    `;

    arenaBody.querySelectorAll(".nuc-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const tIdx = parseInt(btn.dataset.team, 10);
        const chosen = btn.dataset.base;
        const team = state[tIdx];
        if (team.done) return;

        const targetBase = template[team.built.length];
        if (compMap[targetBase] === chosen) {
          team.built.push(chosen);
          team.error = "";
          if (team.built.length === template.length) {
            team.done = true;
            playTone("win");
          } else {
            playTone("jump");
          }
        } else {
          team.error = I18N[currentLang].mutationAlert;
          playTone("splash");
        }
        renderDna();
      });
    });
  }

  renderDna();
}

function initProteinGame() {
  document.getElementById("activeGameTitle").textContent = "🧪 " + I18N[currentLang].gameProteinTitle;
  arenaControls.innerHTML = `<button id="resetProtBtn" class="btn-primary">🔄 Yangi i-RNK Zanjiri</button>`;
  document.getElementById("resetProtBtn").addEventListener("click", initProteinGame);

  const codonTable = [
    { mrna: "AUG", trna: "UAC", aa: "Met (Start)" },
    { mrna: "UUU", trna: "AAA", aa: "Fen" },
    { mrna: "GGU", trna: "CCA", aa: "Gli" },
    { mrna: "CAU", trna: "GUA", aa: "Gis" },
    { mrna: "GCU", trna: "CGA", aa: "Ala" },
    { mrna: "UAA", trna: "STOP", aa: "🛑 STOP" }
  ];

  const sequence = [
    codonTable[0],
    codonTable[1 + Math.floor(Math.random() * 4)],
    codonTable[1 + Math.floor(Math.random() * 4)],
    codonTable[1 + Math.floor(Math.random() * 4)],
    codonTable[5]
  ];

  const teams = [
    { name: "1-Ribosoma", step: 0, chain: [], error: "", done: false },
    { name: "2-Ribosoma", step: 0, chain: [], error: "", done: false }
  ];

  function renderProtein() {
    arenaBody.innerHTML = `
      <div style="text-align:center; margin-bottom:12px; font-weight:700; color:#0f766e;">
        i-RNK kodoniga mos t-RNK antikodonini tanlang (A=U, G≡C). Oxirida STOP-kodonni bosing!
      </div>
      <div class="bio-arena-grid">
        ${teams.map((t, idx) => {
          const cur = sequence[t.step];
          const choices = ["UAC", "AAA", "CCA", "GUA", "CGA", "STOP"];
          return `
            <div class="bio-team-panel">
              <div style="display:flex; justify-content:space-between; font-weight:800;">
                <span>${t.name}</span>
                <span>Oʻqilmoqda: <b style="color:#dc2626;">${cur ? cur.mrna : "TAYYOR"}</b></span>
              </div>
              <div style="margin:12px 0; padding:10px; background:#fff; border-radius:10px; border:1px solid #cbd5e1;">
                <div style="font-size:0.8rem; color:#64748b;">i-RNK lentasi:</div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
                  ${sequence.map((s, sIdx) => `
                    <span style="padding:6px 10px; border-radius:8px; font-weight:800; background:${sIdx === t.step ? '#fef08a' : (sIdx < t.step ? '#bbf7d0' : '#f1f5f9')}; border:1px solid #94a3b8;">
                      ${s.mrna}
                    </span>
                  `).join("")}
                </div>
              </div>
              <div style="min-height:42px; padding:8px; background:#ecfdf5; border-radius:10px; font-weight:800; color:#047857;">
                Polipeptid: ${t.chain.length ? t.chain.join(" — ") : "Hali sintezlanmagan..."}
              </div>
              ${t.error ? `<div style="color:#dc2626; font-weight:800; margin-top:8px;">${t.error}</div>` : ""}
              ${t.done
                ? `<div style="text-align:center; font-size:1.3rem; font-weight:900; color:#059669; padding:12px;">${I18N[currentLang].winMsg}</div>`
                : `
                  <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-top:12px;">
                    ${choices.map(trna => `
                      <button class="opt-btn prot-btn" style="text-align:center;" data-team="${idx}" data-trna="${trna}">
                        t-RNK: <b>${trna}</b>
                      </button>
                    `).join("")}
                  </div>
                `
              }
            </div>
          `;
        }).join("")}
      </div>
    `;

    arenaBody.querySelectorAll(".prot-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.team, 10);
        const chosen = btn.dataset.trna;
        const team = teams[idx];
        if (team.done) return;

        const expected = sequence[team.step];
        if (expected.trna === chosen) {
          team.chain.push(expected.aa);
          team.step += 1;
          team.error = "";
          if (team.step >= sequence.length) {
            team.done = true;
            playTone("win");
          } else {
            playTone("jump");
          }
        } else {
          team.error = I18N[currentLang].denatAlert;
          playTone("splash");
        }
        renderProtein();
      });
    });
  }

  renderProtein();
}

function renderCustomQuestions() {
  const listEl = document.getElementById("customQuestionsList");
  const items = getCustomQuestions();
  if (items.length === 0) {
    listEl.innerHTML = `<p style="color:#64748b; margin-top:12px;">Hali shaxsiy savol qoʻshilmagan.</p>`;
    return;
  }
  listEl.innerHTML = items.map(item => `
    <div class="custom-item">
      <div>
        <span class="tag">${item.topic}</span>
        <div style="font-weight:700; margin-top:4px;">${item.q}</div>
        <small style="color:#16a34a;">✅ ${item.opts[0]}</small>
      </div>
      <button class="btn-secondary del-q-btn" data-id="${item.id}">🗑️</button>
    </div>
  `).join("");

  listEl.querySelectorAll(".del-q-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      deleteCustomQuestion(parseInt(btn.dataset.id, 10));
      renderCustomQuestions();
    });
  });
}

document.getElementById("questionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  saveCustomQuestion({
    topic: document.getElementById("qTopic").value.trim(),
    subject: document.getElementById("qSubject").value,
    q: document.getElementById("qText").value.trim(),
    opts: [
      document.getElementById("qOpt0").value.trim(),
      document.getElementById("qOpt1").value.trim(),
      document.getElementById("qOpt2").value.trim()
    ]
  });
  document.getElementById("qText").value = "";
  document.getElementById("qOpt0").value = "";
  document.getElementById("qOpt1").value = "";
  document.getElementById("qOpt2").value = "";
  renderCustomQuestions();
  playTone("jump");
});

document.getElementById("exportJsonBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(getCustomQuestions(), null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "lesson-metodica-savollar.json";
  a.click();
});

let timerSeconds = 60;
let timerInterval = null;

function updateTimerDisplay() {
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const s = String(timerSeconds % 60).padStart(2, "0");
  document.getElementById("timerDisplay").textContent = `${m}:${s}`;
}

document.querySelectorAll(".timer-preset").forEach(btn => {
  btn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = parseInt(btn.dataset.sec, 10);
    updateTimerDisplay();
  });
});

document.getElementById("startTimerBtn").addEventListener("click", () => {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (timerSeconds > 0) {
      timerSeconds -= 1;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      playTone("win");
    }
  }, 1000);
});

document.getElementById("resetTimerBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerSeconds = 60;
  updateTimerDisplay();
});

document.getElementById("pickStudentBtn").addEventListener("click", () => {
  const max = parseInt(document.getElementById("studentCountInput").value, 10) || 31;
  const display = document.getElementById("pickedStudentDisplay");
  let ticks = 0;
  const spin = setInterval(() => {
    display.textContent = "№ " + (Math.floor(Math.random() * max) + 1);
    ticks += 1;
    if (ticks > 12) {
      clearInterval(spin);
      playTone("jump");
    }
  }, 50);
});

const scores = { 1: 0, 2: 0, 3: 0 };
document.querySelectorAll(".score-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const t = btn.dataset.team;
    const d = parseInt(btn.dataset.delta, 10);
    scores[t] += d;
    document.getElementById(`score${t}`).textContent = scores[t];
    playTone(d > 0 ? "jump" : "splash");
  });
});

applyLanguage("uz");
renderCustomQuestions();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
