// Digital Enforcers - interactive logic, gamification, progress saving

const STORAGE_KEY = "digitalenforcers_progress_v1";
const IS_STATIC_HOST = /\.github\.io$/i.test(location.hostname) || location.protocol === "file:";

const defaultState = {
  completedLessons: [],
  quizScores: {},
  checklist: {},
  lastQuizIndex: 0,
  xp: 0,
  level: 1,
  badges: [],
  streak: 0,
  lastActiveDate: null,
  gameWins: { phish: 0, scam: 0, pw: 0, url: 0, wwyd: 0, breach: 0, deepfake: 0, incident: 0, privacy: 0, setup: 0 },
  examBest: 0,
  certificates: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed, gameWins: { ...defaultState.gameWins, ...(parsed.gameWins || {}) } };
  } catch (e) {
    return { ...defaultState };
  }
}

let state = loadState();
let quizIndex = state.lastQuizIndex || 0;
let quizAnswered = false;

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  updateAllUI();
  scheduleSync();
}

/* ---------- Auth & API ---------- */
const TOKEN_KEY = "digitalenforcers_token";
const USER_KEY = "digitalenforcers_user";
function getToken() { return localStorage.getItem(TOKEN_KEY); }
function getUser() { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch (e) { return null; } }
function setAuth(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  updateAuthUI();
}
function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  updateAuthUI();
}
async function apiFetch(path, opts = {}) {
  const token = getToken();
  const headers = { "Content-Type": "application/json", ...(opts.headers || {}) };
  if (token) headers["Authorization"] = "Bearer " + token;
  const res = await fetch(path, { ...opts, headers });
  if (!res.ok) {
    let msg = "Request failed";
    try { const j = await res.json(); msg = j.detail || msg; } catch (e) {}
    throw new Error(msg);
  }
  return res.json();
}
let syncTimer = null;
function scheduleSync() {
  if (!getToken()) return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(pushProgress, 600);
}
async function pushProgress() {
  if (!getToken()) return;
  try {
    await apiFetch("/api/progress", {
      method: "PUT",
      body: JSON.stringify({
        completedLessons: state.completedLessons,
        quizScores: state.quizScores,
        checklist: state.checklist,
        lastQuizIndex: state.lastQuizIndex || 0,
        xp: state.xp, level: state.level, badges: state.badges,
        streak: state.streak, lastActiveDate: state.lastActiveDate,
        gameWins: state.gameWins
      })
    });
  } catch (e) { console.warn("sync failed", e); }
}
async function pullProgress() {
  if (!getToken()) return;
  try {
    const p = await apiFetch("/api/progress");
    state.completedLessons = p.completedLessons || [];
    state.quizScores = p.quizScores || {};
    state.checklist = p.checklist || {};
    state.lastQuizIndex = p.lastQuizIndex || 0;
    if (typeof p.xp === "number") state.xp = p.xp;
    if (typeof p.level === "number") state.level = p.level;
    if (Array.isArray(p.badges)) state.badges = p.badges;
    if (typeof p.streak === "number") state.streak = p.streak;
    if (p.lastActiveDate) state.lastActiveDate = p.lastActiveDate;
    if (p.gameWins) state.gameWins = { ...defaultState.gameWins, ...p.gameWins };
    quizIndex = state.lastQuizIndex || 0;
    pullCertificates();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    updateAllUI(); renderModules(); renderChecklist(); renderQuiz();
  } catch (e) { console.warn("pull failed", e); }
}

async function pullCertificates() {
  if (!getToken()) return;
  try {
    const data = await apiFetch("/api/certificates");
    if (Array.isArray(data.certificates)) {
      const mapped = data.certificates.map(c => ({ code: c.code, score: c.score, total: c.total, issued_at: c.issued_at, username: getUser()?.username || "Learner" }));
      state.certificates = mapped;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      renderCertificates();
    }
  } catch (e) { console.warn("cert pull failed", e); }
}

/* ---------- Gamification ---------- */
function addXP(amount) {
  const before = state.level;
  state.xp += amount;
  state.level = Math.floor(state.xp / 100) + 1;
  if (state.level > before) {
    confetti();
    toast("Level up! You are now level " + state.level);
  }
  checkBadges();
}

function unlockBadge(id) {
  if (state.badges.includes(id)) return;
  state.badges.push(id);
  const b = badgesDef.find(x => x.id === id);
  if (b) { confetti(); toast("Badge unlocked: " + b.icon + " " + b.name); }
}

function checkBadges() {
  const total = modules.reduce((a, m) => a + m.lessons.length, 0);
  const done = state.completedLessons.length;
  if (done >= 1) unlockBadge("first_lesson");
  if (done >= Math.ceil(total / 2)) unlockBadge("halfway");
  if (done >= total && total > 0) unlockBadge("graduate");
  const quizTotal = quizQuestions.length;
  const quizCorrect = Object.values(state.quizScores).filter(Boolean).length;
  if (quizCorrect === quizTotal && quizTotal > 0) unlockBadge("quiz_ace");
  if (state.gameWins.phish > 0) unlockBadge("phish_spotter");
  if (state.gameWins.scam > 0) unlockBadge("scam_slayer");
  if (state.gameWins.pw > 0) unlockBadge("pw_pro");
  if (state.gameWins.url > 0) unlockBadge("url_detective");
  if (state.gameWins.wwyd > 0) unlockBadge("decision_maker");
  if (state.gameWins.breach > 0) unlockBadge("breach_matcher");
  if (state.streak >= 3) unlockBadge("streak_3");
  if (state.certificates.length > 0 || (state.examBest && state.examBest >= 0.75)) unlockBadge("exam_pass");
  const allGames = Object.values(state.gameWins).every(v => v > 0);
  if (allGames) unlockBadge("game_master");
}

function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastActiveDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (state.lastActiveDate === yesterday) {
    state.streak += 1;
  } else {
    state.streak = 1;
  }
  state.lastActiveDate = today;
}

function confetti() {
  const wrap = document.createElement("div");
  wrap.className = "confetti";
  const colors = ["#1f4d4d", "#d97706", "#3d7a4a", "#b33a2b", "#e8a838"];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement("div");
    p.className = "confetti-piece";
    p.style.left = Math.random() * 100 + "%";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDelay = (Math.random() * 0.4) + "s";
    p.style.transform = "rotate(" + (Math.random() * 360) + "deg)";
    wrap.appendChild(p);
  }
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 1800);
}

function toast(msg) {
  const t = document.createElement("div");
  t.textContent = msg;
  t.style.cssText = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#1c1c1c;color:#fff;padding:12px 20px;border-radius:10px;font-size:14px;z-index:300;box-shadow:0 8px 24px rgba(0,0,0,.2);";
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2400);
}

/* ---------- Real-world reveal helper ---------- */
function realWorldCard(text, videoId) {
  if (!text && !videoId) return "";
  let html = `<div class="realworld-card"><strong>Real world:</strong> ${text || ""}`;
  if (videoId) {
    html += `<div class="video-embed" style="margin-top:10px;"><iframe src="https://www.youtube.com/embed/${videoId}" title="Real world scenario" frameborder="0" allowfullscreen loading="lazy"></iframe></div>`;
  }
  html += `</div>`;
  return html;
}

/* ---------- Modules & Lessons ---------- */
function renderModules() {
  const grid = document.getElementById("moduleGrid");
  if (!grid) return;
  grid.innerHTML = "";
  modules.forEach(m => {
    const doneCount = m.lessons.filter(l => state.completedLessons.includes(m.id + "::" + l.title)).length;
    const allDone = doneCount === m.lessons.length && m.lessons.length > 0;
    const card = document.createElement("div");
    card.className = "module-card" + (allDone ? " done" : "");
    card.innerHTML = `
      ${allDone ? '<span class="badge-done">Done</span>' : ''}
      <div class="mc-icon">${m.icon}</div>
      <h3>${m.title}</h3>
      <p>${m.desc}</p>
      <div class="mc-meta"><span>${m.lessons.length} lessons</span><span>${doneCount}/${m.lessons.length} done</span></div>
    `;
    card.addEventListener("click", () => openModule(m.id));
    grid.appendChild(card);
  });
}

function openModule(moduleId) {
  const m = modules.find(x => x.id === moduleId);
  if (!m) return;
  const view = document.getElementById("lessonView");
  const content = document.getElementById("lessonContent");
  let html = `<div class="lesson"><h1>${m.icon} ${m.title}</h1><p class="lead">${m.desc}</p>`;
  if (m.videoId) {
    html += `<div class="video-embed"><iframe src="https://www.youtube.com/embed/${m.videoId}" title="${m.title}" frameborder="0" allowfullscreen loading="lazy"></iframe></div>`;
  }
  m.lessons.forEach((l) => {
    const key = moduleId + "::" + l.title;
    const done = state.completedLessons.includes(key);
    html += `
      <div style="margin-top:20px; padding:20px; border:1px solid var(--border); border-radius:12px; background:var(--bg);">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
          <h2 style="margin:0;">${l.title}</h2>
          ${done ? '<span style="color:var(--success); font-weight:600;">✓ Done</span>' : ''}
        </div>
        <div style="margin-top:12px;">${l.body}</div>
        ${realWorldCard(l.realWorld, l.videoId || m.videoId)}
        <div class="lesson-actions">
          <button class="btn btn-primary btn-sm" data-complete="${key}">${done ? "Completed" : "Mark as done"}</button>
        </div>
      </div>
    `;
  });
  html += `</div>`;
  content.innerHTML = html;
  view.style.display = "block";
  view.scrollIntoView({ behavior: "smooth" });
  content.querySelectorAll("[data-complete]").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-complete");
      if (!state.completedLessons.includes(key)) {
        state.completedLessons.push(key);
        updateStreak();
        addXP(10);
        saveState();
        const lesson = m.lessons.find(l => key === moduleId + "::" + l.title);
        if (lesson && lesson.realWorld) toast("Real world: " + lesson.realWorld.slice(0, 60) + "...");
      }
      openModule(moduleId);
    });
  });
}

const backBtn = document.getElementById("backToModules");
if (backBtn) backBtn.addEventListener("click", () => {
  document.getElementById("lessonView").style.display = "none";
  renderModules();
});

/* ---------- Quiz ---------- */
function renderQuiz() {
  const box = document.getElementById("quizBox");
  if (!box) return;
  if (quizIndex >= quizQuestions.length) {
    box.innerHTML = `
      <div class="quiz-q">You finished all questions!</div>
      <p>Great work. Reset to try again.</p>
      <button class="btn btn-primary btn-sm" id="restartQuiz">Restart quiz</button>
    `;
    const b = document.getElementById("restartQuiz");
    if (b) b.addEventListener("click", () => { quizIndex = 0; state.lastQuizIndex = 0; saveState(); renderQuiz(); });
    return;
  }
  const q = quizQuestions[quizIndex];
  quizAnswered = false;
  box.innerHTML = `
    <div class="quiz-q">Q${quizIndex + 1}/${quizQuestions.length}: ${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((o, i) => `<button class="quiz-option" data-i="${i}">${o}</button>`).join("")}
    </div>
    <div class="quiz-feedback" id="quizFeedback"></div>
    <div class="quiz-nav">
      <span class="quiz-score">Score: ${Object.values(state.quizScores).filter(Boolean).length}/${quizQuestions.length}</span>
      <button class="btn btn-primary btn-sm" id="nextQ" disabled>Next</button>
    </div>
  `;
  box.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const chosen = parseInt(btn.getAttribute("data-i"));
      const correct = chosen === q.answer;
      box.querySelectorAll(".quiz-option").forEach((b, i) => {
        b.classList.add("disabled");
        if (i === q.answer) b.classList.add("correct");
        if (i === chosen && !correct) b.classList.add("wrong");
      });
      const fb = document.getElementById("quizFeedback");
      fb.textContent = correct ? "Correct!" : "Not quite. The right answer is highlighted.";
      fb.className = "quiz-feedback " + (correct ? "correct" : "wrong");
      if (correct) {
        state.quizScores[quizIndex] = true;
        updateStreak();
        addXP(10);
      } else {
        state.quizScores[quizIndex] = false;
      }
      saveState();
      // real world reveal with video
      const fbEl = document.getElementById("quizFeedback");
      fbEl.insertAdjacentHTML("afterend", realWorldCard(q.realWorld, q.videoId));
      document.getElementById("nextQ").disabled = false;
    });
  });
  document.getElementById("nextQ").addEventListener("click", () => {
    quizIndex++;
    state.lastQuizIndex = quizIndex;
    saveState();
    renderQuiz();
  });
}

/* ---------- Games ---------- */
// gameMeta provided by data.js

let currentGame = "phish";
let phishIndex = 0, foundSuspicious = 0, totalSuspicious = 0;
let scamIndex = 0, scamScore = 0;
let urlIndex = 0, urlScore = 0;
let wwydIndex = 0, wwydScore = 0;
let breachIndex = 0, breachScore = 0;
let deepfakeIndex = 0, deepfakeScore = 0;
let incidentIndex = 0, incidentScore = 0;
let privacyIndex = 0, privacyScore = 0;
let setupIndex = 0, setupScore = 0;

function renderGameTabs() {
  const tabs = document.getElementById("gameTabs");
  if (!tabs) return;
  tabs.innerHTML = gameMeta.map(g => `<button class="tab ${g.id === currentGame ? "active" : ""}" data-game="${g.id}">${g.name}</button>`).join("");
  tabs.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentGame = tab.getAttribute("data-game");
      renderGame();
    });
  });
}

function renderGame() {
  const area = document.getElementById("gameArea");
  if (!area) return;
  if (currentGame === "phish") renderPhishGame(area);
  else if (currentGame === "scam") renderScamGame(area);
  else if (currentGame === "pw") renderPwLab(area);
  else if (currentGame === "url") renderUrlGame(area);
  else if (currentGame === "wwyd") renderWwydGame(area);
  else if (currentGame === "breach") renderBreachGame(area);
  else if (currentGame === "deepfake") renderDeepfakeGame(area);
  else if (currentGame === "incident") renderIncidentGame(area);
  else if (currentGame === "privacy") renderPrivacyGame(area);
  else if (currentGame === "setup") renderSetupGame(area);
}

function renderPhishGame(area) {
  const email = phishEmails[phishIndex % phishEmails.length];
  const badCount = (email.body.match(/data-bad="1"/g) || []).length;
  totalSuspicious = badCount;
  foundSuspicious = 0;
  area.innerHTML = `
    <h3 class="game-title">Spot the phish</h3>
    <p class="game-sub">Click every part of this email that looks suspicious. Found: <span id="foundCount">0</span>/${badCount}</p>
    <div class="game-email">
      <div class="email-head">From: ${email.from}<br/>Subject: ${email.subject}</div>
      <div id="emailBody">${email.body}</div>
    </div>
    <div class="game-feedback" id="gameFeedback"></div>
    <div style="margin-top:14px;">
      <button class="btn btn-primary btn-sm" id="checkPhish">Check</button>
      <button class="btn btn-ghost btn-sm" id="nextPhish">Next email</button>
    </div>
    ${realWorldCard("Phishing emails trick people into revealing credentials; one click can compromise an account.", "XBkzBrXlle0")}
  `;
  area.querySelectorAll(".suspicious").forEach(span => {
    span.addEventListener("click", () => {
      if (span.classList.contains("found")) return;
      span.classList.add("found");
      foundSuspicious++;
      document.getElementById("foundCount").textContent = foundSuspicious;
    });
  });
  document.getElementById("checkPhish").addEventListener("click", () => {
    const fb = document.getElementById("gameFeedback");
    if (foundSuspicious >= totalSuspicious) {
      fb.textContent = "Great eye! You found all the red flags.";
      fb.className = "game-feedback good";
      state.gameWins.phish = (state.gameWins.phish || 0) + 1;
      updateStreak();
      addXP(15);
      saveState();
      confetti();
    } else {
      fb.textContent = "You missed some. Try again or move to the next email.";
      fb.className = "game-feedback bad";
    }
  });
  document.getElementById("nextPhish").addEventListener("click", () => {
    phishIndex++;
    renderPhishGame(area);
  });
}

function renderScamGame(area) {
  const s = scamScenarios[scamIndex % scamScenarios.length];
  area.innerHTML = `
    <h3 class="game-title">Scam or safe?</h3>
    <p class="game-sub">Score: ${scamScore}/${scamScenarios.length}</p>
    <div class="game-card">${s.text}</div>
    <div class="choice-row">
      <button class="choice-btn" data-choice="scam">Scam</button>
      <button class="choice-btn" data-choice="safe">Safe</button>
    </div>
    <div class="game-feedback" id="scamFeedback"></div>
    ${realWorldCard(s.realWorld, s.videoId)}
  `;
  area.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-choice");
      const fb = document.getElementById("scamFeedback");
      if (choice === s.answer) {
        btn.classList.add("correct");
        fb.textContent = "Correct! " + s.why;
        fb.className = "game-feedback good";
        scamScore++;
        updateStreak();
        addXP(10);
        saveState();
      } else {
        btn.classList.add("wrong");
        fb.textContent = "Wrong. " + s.why;
        fb.className = "game-feedback bad";
      }
      area.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      setTimeout(() => {
        scamIndex++;
        if (scamIndex >= scamScenarios.length) {
          if (scamScore >= scamScenarios.length - 1) {
            state.gameWins.scam = (state.gameWins.scam || 0) + 1;
            saveState();
            confetti();
            toast("Scam Slayer unlocked!");
          }
          scamIndex = 0; scamScore = 0;
        }
        renderScamGame(area);
      }, 1800);
    });
  });
}

function renderPwLab(area) {
  area.innerHTML = `
    <h3 class="game-title">Password lab</h3>
    <p class="game-sub">Build the strongest password you can. Watch the meter and tips.</p>
    <div class="pw-lab">
      <input type="text" id="pwInput" class="pw-lab" placeholder="Type a password..." />
      <div class="strength-bar" style="margin-top:12px;"><div class="strength-fill" id="pwFill"></div></div>
      <p class="strength-text" id="pwText">Start typing</p>
      <ul id="pwTips" style="margin-top:12px; color:var(--muted); font-size:14px;"></ul>
    </div>
    ${realWorldCard("Strong unique passwords stop credential stuffing attacks.", "vKPGZHoHX8k")}
  `;
  const input = document.getElementById("pwInput");
  input.addEventListener("input", () => {
    const v = input.value;
    const r = scorePassword(v);
    const fill = document.getElementById("pwFill");
    fill.style.width = r.score + "%";
    fill.style.background = r.color;
    document.getElementById("pwText").textContent = r.label;
    const tipsEl = document.getElementById("pwTips");
    tipsEl.innerHTML = r.tips.map(t => `<li>${t}</li>`).join("");
    if (r.score >= 80 && v.length > 0 && !state.gameWins.pw) {
      state.gameWins.pw = 1;
      updateStreak();
      addXP(15);
      saveState();
      confetti();
      toast("Password Pro unlocked!");
    }
  });
}

function renderUrlGame(area) {
  const u = urlPairs[urlIndex % urlPairs.length];
  const realFirst = Math.random() > 0.5;
  const options = realFirst ? [u.real, u.fake] : [u.fake, u.real];
  area.innerHTML = `
    <h3 class="game-title">URL detective</h3>
    <p class="game-sub">Score: ${urlScore}/${urlPairs.length}. Which URL is the real one?</p>
    <div class="choice-row">
      ${options.map((o, i) => `<button class="choice-btn url-choice" data-i="${i}" data-val="${o}">${o}</button>`).join("")}
    </div>
    <div class="game-feedback" id="urlFeedback"></div>
    ${realWorldCard(u.note, u.videoId || "XBkzBrXlle0")}
  `;
  area.querySelectorAll(".url-choice").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.getAttribute("data-val");
      const fb = document.getElementById("urlFeedback");
      if (val === u.real) {
        btn.classList.add("correct");
        fb.textContent = "Correct! " + u.note;
        fb.className = "game-feedback good";
        urlScore++;
        updateStreak();
        addXP(10);
        saveState();
      } else {
        btn.classList.add("wrong");
        fb.textContent = "Wrong. " + u.note;
        fb.className = "game-feedback bad";
      }
      area.querySelectorAll(".url-choice").forEach(b => b.disabled = true);
      setTimeout(() => {
        urlIndex++;
        if (urlIndex >= urlPairs.length) {
          if (urlScore >= urlPairs.length - 1) {
            state.gameWins.url = (state.gameWins.url || 0) + 1;
            saveState();
            confetti();
            toast("URL Detective unlocked!");
          }
          urlIndex = 0; urlScore = 0;
        }
        renderUrlGame(area);
      }, 1800);
    });
  });
}

function renderWwydGame(area) {
  const s = wwydScenarios[wwydIndex % wwydScenarios.length];
  area.innerHTML = `
    <h3 class="game-title">What would you do?</h3>
    <p class="game-sub">Score: ${wwydScore}/${wwydScenarios.length}</p>
    <div class="game-card">${s.text}</div>
    <div class="choice-row">
      ${s.choices.map((c, i) => `<button class="choice-btn" data-i="${i}">${c}</button>`).join("")}
    </div>
    <div class="game-feedback" id="wwydFeedback"></div>
    ${realWorldCard(s.realWorld, s.videoId)}
  `;
  area.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.getAttribute("data-i"));
      const fb = document.getElementById("wwydFeedback");
      if (i === s.answer) {
        btn.classList.add("correct");
        fb.textContent = "Correct! " + s.why;
        fb.className = "game-feedback good";
        wwydScore++;
        updateStreak();
        addXP(10);
        saveState();
      } else {
        btn.classList.add("wrong");
        fb.textContent = "Not the best choice. " + s.why;
        fb.className = "game-feedback bad";
      }
      area.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      setTimeout(() => {
        wwydIndex++;
        if (wwydIndex >= wwydScenarios.length) {
          if (wwydScore >= wwydScenarios.length - 1) {
            state.gameWins.wwyd = (state.gameWins.wwyd || 0) + 1;
            saveState();
            confetti();
            toast("Decision Maker unlocked!");
          }
          wwydIndex = 0; wwydScore = 0;
        }
        renderWwydGame(area);
      }, 1800);
    });
  });
}

function renderBreachGame(area) {
  const s = breachScenarios[breachIndex % breachScenarios.length];
  area.innerHTML = `
    <h3 class="game-title">Breach match</h3>
    <p class="game-sub">Score: ${breachScore}/${breachScenarios.length}. Which mistake caused this disaster?</p>
    <div class="game-card">${s.disaster}</div>
    <div class="choice-row">
      ${s.options.map((o, i) => `<button class="choice-btn" data-i="${i}">${o}</button>`).join("")}
    </div>
    <div class="game-feedback" id="breachFeedback"></div>
    ${realWorldCard(s.realWorld, s.videoId)}
  `;
  area.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.getAttribute("data-i"));
      const fb = document.getElementById("breachFeedback");
      if (i === s.answer) {
        btn.classList.add("correct");
        fb.textContent = "Correct! That was the root cause.";
        fb.className = "game-feedback good";
        breachScore++;
        updateStreak();
        addXP(15);
        saveState();
      } else {
        btn.classList.add("wrong");
        fb.textContent = "Not quite. The root cause is highlighted.";
        fb.className = "game-feedback bad";
        area.querySelectorAll(".choice-btn")[s.answer].classList.add("correct");
      }
      area.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      setTimeout(() => {
        breachIndex++;
        if (breachIndex >= breachScenarios.length) {
          if (breachScore >= breachScenarios.length - 1) {
            state.gameWins.breach = (state.gameWins.breach || 0) + 1;
            saveState();
            confetti();
            toast("Breach Matcher unlocked!");
          }
          breachIndex = 0; breachScore = 0;
        }
        renderBreachGame(area);
      }, 2000);
    });
  });
}

function renderDeepfakeGame(area) {
  const s = deepfakeScenarios[deepfakeIndex % deepfakeScenarios.length];
  area.innerHTML = `
    <h3 class="game-title">Deepfake or real?</h3>
    <p class="game-sub">Score: ${deepfakeScore}/${deepfakeScenarios.length}</p>
    <div class="game-card">${s.text}</div>
    <div class="choice-row">
      <button class="choice-btn" data-choice="real">Real</button>
      <button class="choice-btn" data-choice="fake">Fake</button>
    </div>
    <div class="game-feedback" id="dfFeedback"></div>
    ${realWorldCard(s.realWorld, s.videoId)}
  `;
  area.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-choice");
      const fb = document.getElementById("dfFeedback");
      if (choice === s.answer) {
        btn.classList.add("correct");
        fb.textContent = "Correct! " + s.why;
        fb.className = "game-feedback good";
        deepfakeScore++;
        updateStreak();
        addXP(10);
        saveState();
      } else {
        btn.classList.add("wrong");
        fb.textContent = "Wrong. " + s.why;
        fb.className = "game-feedback bad";
      }
      area.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      setTimeout(() => {
        deepfakeIndex++;
        if (deepfakeIndex >= deepfakeScenarios.length) {
          if (deepfakeScore >= deepfakeScenarios.length - 1) {
            state.gameWins.deepfake = (state.gameWins.deepfake || 0) + 1;
            saveState();
            confetti();
            toast("Deepfake Spotter unlocked!");
          }
          deepfakeIndex = 0; deepfakeScore = 0;
        }
        renderDeepfakeGame(area);
      }, 1800);
    });
  });
}

function renderIncidentGame(area) {
  const s = incidentScenarios[incidentIndex % incidentScenarios.length];
  area.innerHTML = `
    <h3 class="game-title">Incident response</h3>
    <p class="game-sub">Score: ${incidentScore}/${incidentScenarios.length}</p>
    <div class="game-card">${s.text}</div>
    <div class="choice-row">
      ${s.choices.map((c, i) => `<button class="choice-btn" data-i="${i}">${c}</button>`).join("")}
    </div>
    <div class="game-feedback" id="incFeedback"></div>
    ${realWorldCard(s.realWorld, s.videoId)}
  `;
  area.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.getAttribute("data-i"));
      const fb = document.getElementById("incFeedback");
      if (i === s.answer) {
        btn.classList.add("correct");
        fb.textContent = "Correct! " + s.why;
        fb.className = "game-feedback good";
        incidentScore++;
        updateStreak();
        addXP(12);
        saveState();
      } else {
        btn.classList.add("wrong");
        fb.textContent = "Not quite. " + s.why;
        fb.className = "game-feedback bad";
        area.querySelectorAll(".choice-btn")[s.answer].classList.add("correct");
      }
      area.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      setTimeout(() => {
        incidentIndex++;
        if (incidentIndex >= incidentScenarios.length) {
          if (incidentScore >= incidentScenarios.length - 1) {
            state.gameWins.incident = (state.gameWins.incident || 0) + 1;
            saveState();
            confetti();
            toast("Incident Responder unlocked!");
          }
          incidentIndex = 0; incidentScore = 0;
        }
        renderIncidentGame(area);
      }, 1800);
    });
  });
}

function renderPrivacyGame(area) {
  const s = privacyScenarios[privacyIndex % privacyScenarios.length];
  area.innerHTML = `
    <h3 class="game-title">Privacy leak</h3>
    <p class="game-sub">Score: ${privacyScore}/${privacyScenarios.length}</p>
    <div class="game-card">${s.text}</div>
    <div class="choice-row">
      ${s.choices.map((c, i) => `<button class="choice-btn" data-i="${i}">${c}</button>`).join("")}
    </div>
    <div class="game-feedback" id="privFeedback"></div>
    ${realWorldCard(s.realWorld, s.videoId)}
  `;
  area.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.getAttribute("data-i"));
      const fb = document.getElementById("privFeedback");
      if (i === s.answer) {
        btn.classList.add("correct");
        fb.textContent = "Correct! " + s.why;
        fb.className = "game-feedback good";
        privacyScore++;
        updateStreak();
        addXP(10);
        saveState();
      } else {
        btn.classList.add("wrong");
        fb.textContent = "Not quite. " + s.why;
        fb.className = "game-feedback bad";
      }
      area.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      setTimeout(() => {
        privacyIndex++;
        if (privacyIndex >= privacyScenarios.length) {
          if (privacyScore >= privacyScenarios.length - 1) {
            state.gameWins.privacy = (state.gameWins.privacy || 0) + 1;
            saveState();
            confetti();
            toast("Privacy Guardian unlocked!");
          }
          privacyIndex = 0; privacyScore = 0;
        }
        renderPrivacyGame(area);
      }, 1800);
    });
  });
}

function renderSetupGame(area) {
  const s = setupScenarios[setupIndex % setupScenarios.length];
  area.innerHTML = `
    <h3 class="game-title">Secure setup</h3>
    <p class="game-sub">Score: ${setupScore}/${setupScenarios.length}</p>
    <div class="game-card">${s.text}</div>
    <div class="choice-row">
      ${s.choices.map((c, i) => `<button class="choice-btn" data-i="${i}">${c}</button>`).join("")}
    </div>
    <div class="game-feedback" id="setupFeedback"></div>
    ${realWorldCard(s.realWorld, s.videoId)}
  `;
  area.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = parseInt(btn.getAttribute("data-i"));
      const fb = document.getElementById("setupFeedback");
      if (i === s.answer) {
        btn.classList.add("correct");
        fb.textContent = "Correct! " + s.why;
        fb.className = "game-feedback good";
        setupScore++;
        updateStreak();
        addXP(10);
        saveState();
      } else {
        btn.classList.add("wrong");
        fb.textContent = "Not quite. " + s.why;
        fb.className = "game-feedback bad";
      }
      area.querySelectorAll(".choice-btn").forEach(b => b.disabled = true);
      setTimeout(() => {
        setupIndex++;
        if (setupIndex >= setupScenarios.length) {
          if (setupScore >= setupScenarios.length - 1) {
            state.gameWins.setup = (state.gameWins.setup || 0) + 1;
            saveState();
            confetti();
            toast("Setup Pro unlocked!");
          }
          setupIndex = 0; setupScore = 0;
        }
        renderSetupGame(area);
      }, 1800);
    });
  });
}

function scorePassword(pw) {
  let score = 0;
  const tips = [];
  if (pw.length === 0) return { score: 0, color: "var(--danger)", label: "Start typing", tips: [] };
  if (pw.length >= 8) score += 20; else tips.push("Make it at least 12 characters.");
  if (pw.length >= 12) score += 20;
  if (pw.length >= 16) score += 10;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score += 15; else tips.push("Mix uppercase and lowercase letters.");
  if (/\d/.test(pw)) score += 15; else tips.push("Add numbers.");
  if (/[^a-zA-Z0-9]/.test(pw)) score += 20; else tips.push("Add symbols like !@#.");
  if (/123|abc|password|qwerty/i.test(pw)) { score = Math.max(0, score - 30); tips.push("Avoid common patterns like 123 or password."); }
  score = Math.min(100, score);
  let label = "Very weak", color = "var(--danger)";
  if (score >= 80) { label = "Strong"; color = "var(--success)"; }
  else if (score >= 60) { label = "Good"; color = "var(--accent)"; }
  else if (score >= 40) { label = "Fair"; color = "#c9a227"; }
  else if (score >= 20) { label = "Weak"; color = "var(--danger)"; }
  if (tips.length === 0) tips.push("Excellent! This password is strong.");
  return { score, color, label, tips };
}

function setupHeroPw() {
  const input = document.getElementById("heroPw");
  if (!input) return;
  input.addEventListener("input", () => {
    const r = scorePassword(input.value);
    const fill = document.getElementById("strengthFill");
    fill.style.width = r.score + "%";
    fill.style.background = r.color;
    document.getElementById("strengthText").textContent = r.label;
  });
}

/* ---------- Case studies ---------- */
function renderCaseStudies() {
  const el = document.getElementById("caseList");
  if (!el) return;
  el.innerHTML = caseStudies.map(c => `
    <div class="case-card">
      <div class="case-head">
        <h3>${c.title}</h3>
        <span class="case-year">${c.year}</span>
      </div>
      <p><strong>The small mistake:</strong> ${c.mistake}</p>
      <p><strong>The disaster:</strong> ${c.disaster}</p>
      <p class="case-lesson"><strong>Lesson:</strong> ${c.lesson}</p>
      ${c.videoId ? `<div class="video-embed" style="margin-top:10px;"><iframe src="https://www.youtube.com/embed/${c.videoId}" title="${c.title}" frameborder="0" allowfullscreen loading="lazy"></iframe></div>` : ""}
    </div>
  `).join("");
}

/* ---------- News ---------- */
function renderNews() {
  const el = document.getElementById("newsList");
  if (!el) return;
  el.innerHTML = newsItems.map(n => `
    <div class="news-card">
      <div class="news-date">${n.date}</div>
      <h3>${n.title}</h3>
      <p>${n.summary}</p>
      <p class="news-takeaway"><strong>Takeaway:</strong> ${n.takeaway}</p>
      ${n.videoId ? `<div class="video-embed" style="margin-top:10px;"><iframe src="https://www.youtube.com/embed/${n.videoId}" title="${n.title}" frameborder="0" allowfullscreen loading="lazy"></iframe></div>` : ""}
    </div>
  `).join("");
}

/* ---------- Tips & Checklist ---------- */
function renderTips() {
  const grid = document.getElementById("tipsGrid");
  if (!grid) return;
  grid.innerHTML = tips.map(t => `
    <div class="tip-card">
      <div class="tip-icon">${t.icon}</div>
      <h3>${t.title}</h3>
      <p>${t.text}</p>
    </div>
  `).join("");
}

function renderChecklist() {
  const box = document.getElementById("checklistBox");
  if (!box) return;
  box.innerHTML = checklistItems.map((item, i) => {
    const checked = !!state.checklist[i];
    return `<label class="check-item ${checked ? "checked" : ""}"><input type="checkbox" data-i="${i}" ${checked ? "checked" : ""} /><span>${item}</span></label>`;
  }).join("");
  box.querySelectorAll("input").forEach(inp => {
    inp.addEventListener("change", () => {
      const i = inp.getAttribute("data-i");
      const wasChecked = !!state.checklist[i];
      state.checklist[i] = inp.checked;
      if (inp.checked && !wasChecked) { updateStreak(); addXP(5); }
      saveState();
      renderChecklist();
    });
  });
}

/* ---------- Badges ---------- */
function renderBadges() {
  const box = document.getElementById("badgesBox");
  if (!box) return;
  box.innerHTML = badgesDef.map(b => {
    const unlocked = state.badges.includes(b.id);
    return `<span class="badge ${unlocked ? "unlocked" : ""}" title="${b.desc}">${b.icon} ${b.name}</span>`;
  }).join("");
}

/* ---------- Progress UI ---------- */
function totalLessons() {
  return modules.reduce((a, m) => a + m.lessons.length, 0);
}

function updateAllUI() {
  const total = totalLessons();
  const done = state.completedLessons.length;
  const pct = total ? Math.round(done / total * 100) : 0;
  const ring = document.getElementById("ringFg");
  if (ring) {
    const circ = 2 * Math.PI * 52;
    ring.style.strokeDasharray = circ;
    ring.style.strokeDashoffset = circ * (1 - pct / 100);
  }
  const ringPct = document.getElementById("ringPct");
  if (ringPct) ringPct.textContent = pct + "%";
  const progressText = document.getElementById("progressText");
  if (progressText) progressText.textContent = `${done} of ${total} lessons done`;
  const xpPill = document.getElementById("xpPill");
  if (xpPill) xpPill.textContent = `Lv ${state.level} · ${state.xp} XP`;
  const streakText = document.getElementById("streakText");
  if (streakText) streakText.textContent = `${state.streak || 0} day${state.streak === 1 ? "" : "s"}`;
  renderBadges();
  const list = document.getElementById("progressList");
  if (list) {
    list.innerHTML = modules.map(m => {
      const d = m.lessons.filter(l => state.completedLessons.includes(m.id + "::" + l.title)).length;
      const doneAll = d === m.lessons.length && m.lessons.length > 0;
      return `<div class="progress-item ${doneAll ? "done" : ""}"><span class="dot"></span><span>${m.icon} ${m.title}</span><span style="margin-left:auto; color:var(--muted);">${d}/${m.lessons.length}</span></div>`;
    }).join("");
  }
  renderModules();
  const sm = document.getElementById("statModules"); if (sm) sm.textContent = modules.length;
  const sl = document.getElementById("statLessons"); if (sl) sl.textContent = totalLessons();
  const sc = document.getElementById("statCases"); if (sc) sc.textContent = caseStudies.length;
  const sg = document.getElementById("statGames"); if (sg) sg.textContent = gameMeta.length;
}

/* ---------- Home continue ---------- */
function dailyTip() {
  const list = (typeof tips !== "undefined" && tips.length) ? tips.map(t => t.title + ": " + t.text) : ["Use unique passwords and 2FA."];
  const day = Math.floor(Date.now() / 86400000);
  return list[day % list.length];
}

function renderDailyTip() {
  const el = document.getElementById("dailyTipText");
  if (el) el.textContent = dailyTip();
}

function renderHomeContinue() {
  const el = document.getElementById("homeContinue");
  if (!el) return;
  const incomplete = modules.filter(m => m.lessons.some(l => !state.completedLessons.includes(m.id + "::" + l.title)));
  const list = (incomplete.length ? incomplete : modules).slice(0, 3);
  el.innerHTML = "";
  list.forEach(m => {
    const doneCount = m.lessons.filter(l => state.completedLessons.includes(m.id + "::" + l.title)).length;
    const card = document.createElement("div");
    card.className = "module-card";
    card.innerHTML = `
      <div class="mc-icon">${m.icon}</div>
      <h3>${m.title}</h3>
      <p>${m.desc}</p>
      <div class="mc-meta"><span>${m.lessons.length} lessons</span><span>${doneCount}/${m.lessons.length} done</span></div>
    `;
    card.addEventListener("click", () => { navigate("learn"); setTimeout(() => openModule(m.id), 50); });
    el.appendChild(card);
  });
}

/* ---------- Library ---------- */
function renderEbooks() {
  const el = document.getElementById("ebookGrid");
  if (!el) return;
  el.innerHTML = ebooks.map(e => `
    <div class="ebook-card">
      <div class="ebook-icon">📖</div>
      <h3>${e.title}</h3>
      <p class="ebook-author">${e.author}</p>
      <p>${e.desc}</p>
      <a class="btn btn-ghost btn-sm" href="${e.link}" target="_blank" rel="noopener">Find / Read</a>
    </div>
  `).join("");
}

function renderVideos() {
  const el = document.getElementById("videoGrid");
  if (!el) return;
  el.innerHTML = videoList.map(v => `
    <div class="video-card">
      <div class="video-embed"><iframe src="https://www.youtube.com/embed/${v.id}" title="${v.title}" frameborder="0" allowfullscreen loading="lazy"></iframe></div>
      <h3>${v.title}</h3>
    </div>
  `).join("");
}

/* ---------- Exam ---------- */
let examIndex = 0;
let examScore = 0;
let examAnswered = false;
let examStarted = false;

function renderExam() {
  const box = document.getElementById("examBox");
  if (!box) return;
  if (!examStarted) {
    box.innerHTML = `
      <div class="exam-intro">
        <p>The exam has ${examQuestions.length} questions. You need 75% to pass and earn your certificate.</p>
        <p>Make sure you have studied the modules and games first.</p>
        <button class="btn btn-primary" id="startExam">Start exam</button>
      </div>
    `;
    document.getElementById("startExam").addEventListener("click", () => {
      examStarted = true;
      examIndex = 0;
      examScore = 0;
      renderExam();
    });
    return;
  }
  if (examIndex >= examQuestions.length) {
    const ratio = examScore / examQuestions.length;
    const passed = ratio >= 0.75;
    state.examBest = Math.max(state.examBest || 0, ratio);
    if (passed) {
      addXP(100);
      checkBadges();
      saveState();
    }
    box.innerHTML = `
      <div class="exam-result">
        <h3>${passed ? "You passed!" : "Not quite."}</h3>
        <p>Score: ${examScore}/${examQuestions.length} (${Math.round(ratio * 100)}%).</p>
        ${passed ? "<p>You can now claim your certificate.</p>" : "<p>Review the modules and try again.</p>"}
        ${passed ? '<button class="btn btn-primary" id="claimCert">Claim certificate</button>' : ''}
        <button class="btn btn-ghost" id="retakeExam" style="margin-left:8px;">Retake</button>
      </div>
    `;
    if (passed) {
      document.getElementById("claimCert").addEventListener("click", () => claimCertificate(examScore, examQuestions.length));
    }
    document.getElementById("retakeExam").addEventListener("click", () => {
      examStarted = false;
      examIndex = 0;
      examScore = 0;
      renderExam();
    });
    return;
  }
  const q = examQuestions[examIndex];
  examAnswered = false;
  box.innerHTML = `
    <div class="quiz-q">Q${examIndex + 1}/${examQuestions.length}: ${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((o, i) => `<button class="quiz-option" data-i="${i}">${o}</button>`).join("")}
    </div>
    <div class="quiz-feedback" id="examFeedback"></div>
    <div class="quiz-nav">
      <span class="quiz-score">Score: ${examScore}/${examQuestions.length}</span>
      <button class="btn btn-primary btn-sm" id="nextExam" disabled>Next</button>
    </div>
  `;
  box.querySelectorAll(".quiz-option").forEach(btn => {
    btn.addEventListener("click", () => {
      if (examAnswered) return;
      examAnswered = true;
      const chosen = parseInt(btn.getAttribute("data-i"));
      const correct = chosen === q.answer;
      box.querySelectorAll(".quiz-option").forEach((b, i) => {
        b.classList.add("disabled");
        if (i === q.answer) b.classList.add("correct");
        if (i === chosen && !correct) b.classList.add("wrong");
      });
      const fb = document.getElementById("examFeedback");
      fb.textContent = correct ? "Correct!" : "Not quite.";
      fb.className = "quiz-feedback " + (correct ? "correct" : "wrong");
      if (correct) examScore++;
      fb.insertAdjacentHTML("afterend", realWorldCard(q.realWorld, q.videoId));
      document.getElementById("nextExam").disabled = false;
    });
  });
  document.getElementById("nextExam").addEventListener("click", () => {
    examIndex++;
    renderExam();
  });
}

async function claimCertificate(score, total) {
  let cert = null;
  if (getToken()) {
    try {
      const res = await apiFetch("/api/exam/submit", { method: "POST", body: JSON.stringify({ score, total }) });
      if (res.passed && res.certificate) cert = res.certificate;
      else { toast("Did not pass on server."); return; }
    } catch (e) {
      toast("Could not save certificate: " + e.message);
      return;
    }
  } else {
    cert = { code: "DE-" + Math.random().toString(16).slice(2, 10).toUpperCase(), score, total, issued_at: new Date().toISOString(), username: "Guest" };
  }
  if (cert) {
    state.certificates = state.certificates || [];
    state.certificates.push(cert);
    saveState();
    toast("Certificate earned!");
    showCertificateModal(cert);
    renderCertificates();
  }
}

function showCertificateModal(cert) {
  const backdrop = document.getElementById("certModalBackdrop");
  const content = document.getElementById("certModalContent");
  const user = getUser();
  const name = (user && user.username) ? user.username : (cert.username || "Learner");
  content.innerHTML = `
    <div class="cert-preview" id="certPreview">
      <canvas id="certCanvas" width="900" height="640"></canvas>
    </div>
    <div class="cert-actions">
      <button class="btn btn-primary btn-sm" id="downloadCert">Download PNG</button>
      <button class="btn btn-ghost btn-sm" id="printCert">Print / Save PDF</button>
      <button class="btn btn-ghost btn-sm" id="shareTwitter">Share on X</button>
      <button class="btn btn-ghost btn-sm" id="shareLinkedin">Share on LinkedIn</button>
      <button class="btn btn-ghost btn-sm" id="copyCert">Copy code</button>
    </div>
  `;
  drawCertificate(cert, name);
  backdrop.style.display = "flex";
  document.getElementById("certModalClose").onclick = () => { backdrop.style.display = "none"; };
  backdrop.onclick = (e) => { if (e.target.id === "certModalBackdrop") backdrop.style.display = "none"; };
  document.getElementById("downloadCert").onclick = () => downloadCertificate(cert);
  document.getElementById("printCert").onclick = () => { window.print(); };
  document.getElementById("shareTwitter").onclick = () => {
    const text = encodeURIComponent(`I earned my Digital Enforcers cybersecurity certificate! Code: ${cert.code}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, "_blank");
  };
  document.getElementById("shareLinkedin").onclick = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank");
  };
  document.getElementById("copyCert").onclick = () => {
    navigator.clipboard.writeText(cert.code).then(() => toast("Code copied!"));
  };
}

function drawCertificate(cert, name) {
  const canvas = document.getElementById("certCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  // background
  ctx.fillStyle = "#f6f2ea";
  ctx.fillRect(0, 0, w, h);
  // border
  ctx.strokeStyle = "#1f4d4d";
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, w - 40, h - 40);
  ctx.strokeStyle = "#d97706";
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, w - 80, h - 80);
  // title
  ctx.fillStyle = "#1f4d4d";
  ctx.font = "bold 46px Georgia";
  ctx.textAlign = "center";
  ctx.fillText("Digital Enforcers", w / 2, 110);
  ctx.font = "20px Inter, sans-serif";
  ctx.fillStyle = "#6b6560";
  ctx.fillText("Certificate of Completion", w / 2, 150);
  // name
  ctx.fillStyle = "#1c1c1c";
  ctx.font = "bold 34px Georgia";
  ctx.fillText(name, w / 2, 260);
  ctx.font = "18px Inter, sans-serif";
  ctx.fillStyle = "#6b6560";
  ctx.fillText("has successfully completed the Cybersecurity Final Exam", w / 2, 300);
  // score
  ctx.fillStyle = "#1f4d4d";
  ctx.font = "bold 26px Georgia";
  ctx.fillText(`Score: ${cert.score}/${cert.total} (${Math.round(cert.score / cert.total * 100)}%)`, w / 2, 360);
  // code + date
  ctx.font = "14px monospace";
  ctx.fillStyle = "#6b6560";
  ctx.fillText(`Certificate code: ${cert.code}`, w / 2, 430);
  ctx.fillText(`Issued: ${new Date(cert.issued_at).toLocaleDateString()}`, w / 2, 455);
  // footer
  ctx.font = "12px Inter, sans-serif";
  ctx.fillText("Digital Enforcers — Free cybersecurity education", w / 2, 560);
}

function downloadCertificate(cert) {
  const canvas = document.getElementById("certCanvas");
  if (!canvas) return;
  const link = document.createElement("a");
  link.download = `digital-enforcers-certificate-${cert.code}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function renderCertificates() {
  const el = document.getElementById("certList");
  if (!el) return;
  const certs = state.certificates || [];
  if (certs.length === 0) {
    el.innerHTML = `<div class="progress-item"><span class="dot"></span><span>No certificates yet. Pass the final exam to earn one.</span></div>`;
    return;
  }
  el.innerHTML = certs.map(c => `
    <div class="cert-card">
      <div class="cert-icon">📜</div>
      <div>
        <h3>Cybersecurity Certificate</h3>
        <p>Code: ${c.code}</p>
        <p>Score: ${c.score}/${c.total} · ${new Date(c.issued_at).toLocaleDateString()}</p>
      </div>
      <button class="btn btn-ghost btn-sm" onclick='showCertificateModal(${JSON.stringify(c).replace(/'/g, "&#39;")})'>View</button>
    </div>
  `).join("");
}

/* ---------- Leaderboard ---------- */
async function renderLeaderboard() {
  const el = document.getElementById("leaderboardList");
  if (!el) return;
  if (IS_STATIC_HOST) {
    el.innerHTML = '<div class="progress-item"><span class="dot"></span><span>Leaderboard needs the server. Your progress is saved in this browser.</span></div>';
    return;
  }
  try {
    const data = await fetch("/api/leaderboard").then(r => r.json());
    if (!data.leaderboard || data.leaderboard.length === 0) {
      el.innerHTML = '<div class="progress-item"><span class="dot"></span><span>No learners yet. Be the first!</span></div>';
      return;
    }
    el.innerHTML = data.leaderboard.map((u, i) => `
      <div class="progress-item">
        <span class="dot" style="background:${i === 0 ? 'var(--accent)' : 'var(--border)'}"></span>
        <span>${i + 1}. ${u.username}</span>
        <span style="margin-left:auto; color:var(--muted);">${u.xp || 0} XP</span>
      </div>
    `).join("");
  } catch (e) {
    el.innerHTML = '<div class="progress-item"><span class="dot"></span><span>Could not load leaderboard.</span></div>';
  }
}

/* ---------- Auth UI ---------- */
function updateAuthUI() {
  const user = getUser();
  const authArea = document.getElementById("authArea");
  const userArea = document.getElementById("userArea");
  if (user && getToken()) {
    authArea.style.display = "none";
    userArea.style.display = "flex";
    document.getElementById("userChip").textContent = user.username;
  } else {
    authArea.style.display = "flex";
    userArea.style.display = "none";
  }
}

let authMode = "login";
function openAuth(mode) {
  authMode = mode;
  const backdrop = document.getElementById("modalBackdrop");
  backdrop.style.display = "flex";
  document.getElementById("modalTitle").textContent = mode === "login" ? "Log in" : "Sign up";
  document.getElementById("authSubmit").textContent = mode === "login" ? "Log in" : "Create account";
  document.getElementById("emailLabel").style.display = mode === "register" ? "block" : "none";
  document.getElementById("authEmail").style.display = mode === "register" ? "block" : "none";
  document.getElementById("modalSwitch").innerHTML = mode === "login"
    ? 'No account? <a href="#" id="switchMode">Sign up</a>'
    : 'Have an account? <a href="#" id="switchMode">Log in</a>';
  const sw = document.getElementById("switchMode");
  if (sw) sw.addEventListener("click", (e) => { e.preventDefault(); openAuth(mode === "login" ? "register" : "login"); });
  document.getElementById("formError").textContent = "";
}
function closeAuth() { document.getElementById("modalBackdrop").style.display = "none"; }

/* ---------- Routing ---------- */
function navigate(route) {
  if (location.hash !== "#" + route) location.hash = route;
  routeView();
}

function routeView() {
  const hash = (location.hash || "#home").replace("#", "");
  const route = hash.split("/")[0] || "home";
  document.querySelectorAll(".view").forEach(v => { v.hidden = true; });
  const view = document.getElementById("view-" + route);
  if (view) view.hidden = false;
  else document.getElementById("view-home").hidden = false;
  // nav active
  document.querySelectorAll("#mainNav a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("data-route") === route);
  });
  // renderers
  if (route === "learn") { renderModules(); const lv = document.getElementById("lessonView"); if (lv) lv.style.display = "none"; }
  if (route === "play") { renderGameTabs(); renderGame(); }
  if (route === "library") { renderEbooks(); renderVideos(); }
  if (route === "cases") renderCaseStudies();
  if (route === "news") renderNews();
  if (route === "exam") renderExam();
  if (route === "progress") { updateAllUI(); renderChecklist(); renderTips(); }
  if (route === "tips") { renderTips(); renderChecklist(); }
  if (route === "certificates") renderCertificates();
  if (route === "leaderboard") renderLeaderboard();
  if (route === "home") { renderHomeContinue(); setupHeroPw(); }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", routeView);

/* ---------- Reset / Export ---------- */
function setupResetExport() {
  const r = document.getElementById("resetProgress");
  if (r) r.addEventListener("click", () => {
    if (!confirm("Reset all progress?")) return;
    state = { ...defaultState };
    quizIndex = 0;
    saveState();
    renderQuiz();
    renderChecklist();
    renderModules();
    renderLeaderboard();
    renderCertificates();
  });
  const e = document.getElementById("exportProgress");
  if (e) e.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "digital-enforcers-progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });
}

/* ---------- Init ---------- */
function init() {
  updateAuthUI();
  updateStreak();
  checkBadges();
  renderModules();
  renderTips();
  renderChecklist();
  renderQuiz();
  renderGameTabs();
  renderGame();
  setupHeroPw();
  renderCaseStudies();
  renderNews();
  renderEbooks();
  renderVideos();
  renderCertificates();
  updateAllUI();
  renderHomeContinue();
  renderDailyTip();
  setupResetExport();

  // auth modal wiring
  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const modalClose = document.getElementById("modalClose");
  const backdrop = document.getElementById("modalBackdrop");
  const authForm = document.getElementById("authForm");
  if (loginBtn) loginBtn.addEventListener("click", () => openAuth("login"));
  if (registerBtn) registerBtn.addEventListener("click", () => openAuth("register"));
  if (modalClose) modalClose.addEventListener("click", closeAuth);
  if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target.id === "modalBackdrop") closeAuth(); });
  if (authForm) authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errEl = document.getElementById("formError");
    errEl.textContent = "";
    const username = document.getElementById("authUser").value.trim();
    const password = document.getElementById("authPass").value;
    const email = document.getElementById("authEmail").value.trim();
    try {
      let res;
      if (authMode === "register") {
        res = await apiFetch("/api/auth/register", { method: "POST", body: JSON.stringify({ username, email, password }) });
      } else {
        res = await apiFetch("/api/auth/login", { method: "POST", body: JSON.stringify({ username, password }) });
      }
      setAuth(res.token, res.user);
      closeAuth();
      await pullProgress();
      renderLeaderboard();
      renderCertificates();
    } catch (err) {
      errEl.textContent = err.message;
    }
  });
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) logoutBtn.addEventListener("click", () => {
    clearAuth();
    state = loadState();
    quizIndex = state.lastQuizIndex || 0;
    renderModules(); renderChecklist(); renderQuiz(); updateAllUI(); renderCertificates();
  });

  // menu toggle
  const mt = document.getElementById("menuToggle");
  if (mt) mt.addEventListener("click", () => {
    const nav = document.getElementById("mainNav");
    nav.classList.toggle("open");
  });

  // theme toggle
  const tt = document.getElementById("themeToggle");
  const applyTheme = (dark) => {
    document.body.classList.toggle("dark", dark);
    if (tt) tt.textContent = dark ? "☀️" : "🌙";
  };
  applyTheme(localStorage.getItem("de_theme") === "dark");
  if (tt) tt.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark");
    localStorage.setItem("de_theme", dark ? "dark" : "light");
    applyTheme(dark);
  });

  // daily tip notification opt-in
  const nbtn = document.getElementById("notifyBtn");
  if (nbtn) nbtn.addEventListener("click", async () => {
    if (!("Notification" in window)) { toast("Notifications not supported."); return; }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      new Notification("Digital Enforcers", { body: dailyTip() });
      toast("Daily tips enabled.");
    } else {
      toast("Permission denied.");
    }
  });

  if (IS_STATIC_HOST) {
    // Static hosting (for example GitHub Pages) has no backend. Use guest mode with local storage.
    const authArea = document.getElementById("authArea");
    if (authArea) authArea.style.display = "none";
    const userArea = document.getElementById("userArea");
    if (userArea) userArea.style.display = "none";
    const lbLink = document.querySelector('#mainNav a[data-route="leaderboard"]');
    if (lbLink) lbLink.style.display = "none";
  } else if (getToken()) {
    pullProgress().then(() => { renderLeaderboard(); renderCertificates(); });
  } else {
    renderLeaderboard();
  }

  routeView();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}