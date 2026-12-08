/* ============================================================
   GELOMBANG 4 — Sistem Anti-Bosen buat Bebi
   Poin Cayang • Misi Harian • Streak • Toko • Kotak Surat •
   Album & Gacha • Bebi-Bear • Kebun Bunga • Arena game baru •
   Sorotan Harian & Tombol Kejutan.
   Semua state lokal di localStorage key "w4_state_v1".
   ============================================================ */
(function () {
  "use strict";

  /* ---------- util ---------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  const pad2 = (n) => String(n).padStart(2, "0");
  function dateKey(d) { return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function todayKey() { return dateKey(new Date()); }
  function yesterKey() { const d = new Date(); d.setDate(d.getDate() - 1); return dateKey(d); }
  function seedRand(s) {
    let h = 2166136261;
    for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    return function () { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffleA(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function storeGet(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function fxHearts(n) { try { if (typeof burstHearts === "function") burstHearts(n || 6); } catch (e) {} }
  function fxConfetti(n) { try { if (typeof spawnConfetti === "function") spawnConfetti(n || 40); } catch (e) {} }
  function pop() { try { if (typeof popSound === "function") popSound(); } catch (e) {} }
  function beep(freq, dur) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!beep.ctx) beep.ctx = new AC();
      const ctx = beep.ctx, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o.frequency.value = freq || 660;
      g.gain.setValueAtTime(0.12, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (dur || 0.18));
      o.connect(g); g.connect(ctx.destination);
      o.start(); o.stop(ctx.currentTime + (dur || 0.18));
    } catch (e) { /* diam */ }
  }

  /* ---------- state ---------- */
  const W4KEY = "w4_state_v1";
  function freshDay() {
    return { date: todayKey(), gamesSet: [], hugs: 0, doors: 0, songs: 0, petFeed: 0, water: 0, gacha: 0, albumNew: 0, genClicks: 0, mosaic: 0 };
  }
  function defaultState() {
    return {
      pts: 0, totalEarned: 0, scores: {},
      shop: [], shopFireworksLast: "",
      inbox: [], inboxSeq: 0,
      streak: { last: "", count: 0, best: 0, rewarded: [] },
      missions: { date: "", ids: [], claimed: false },
      day: freshDay(),
      pet: { hunger: 80, happy: 80, energy: 80, lastTs: Date.now(), asleepUntil: 0 },
      garden: { planted: "", water: [], harvested: 0 },
      album: [], gacha: {}, gachaPulls: 0,
      storyEndings: [], bingo: { seed: "", marks: [], lines: 0 },
      kalender: {}, opened: [],
      hooks: { done: 0, hugs: 0, doors: 0, welcomed: false },
      bebiMeter: { date: "", pct: 0 },
      themeSenja: false
    };
  }
  let S = storeGet(W4KEY, null);
  if (!S || typeof S !== "object" || typeof S.pts !== "number") S = defaultState();
  // migrasi lembut: isi field yang belum ada
  (function merge() {
    const d = defaultState();
    for (const k of Object.keys(d)) if (S[k] === undefined) S[k] = d[k];
    for (const k of Object.keys(d.day)) if (S.day[k] === undefined) S.day[k] = d.day[k];
    for (const k of Object.keys(d.pet)) if (S.pet[k] === undefined) S.pet[k] = d.pet[k];
    for (const k of Object.keys(d.streak)) if (S.streak[k] === undefined) S.streak[k] = d.streak[k];
    for (const k of Object.keys(d.hooks)) if (S.hooks[k] === undefined) S.hooks[k] = d.hooks[k];
  })();
  if (S.day.date !== todayKey()) S.day = freshDay();
  function save() { try { localStorage.setItem(W4KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------- poin cayang ---------- */
  const LEVELS = [
    [0, "Bebi Pemula 🌱"], [100, "Bebi Manis 🍬"], [250, "Bebi Gemas 🧸"],
    [500, "Bebi Kesayangan 💗"], [1000, "Bebi Ratu Cayang 👑"], [2000, "Bebi Sultan Cayang 💎"]
  ];
  function levelOf(pts) {
    let cur = LEVELS[0], next = null;
    for (let i = 0; i < LEVELS.length; i++) { if (pts >= LEVELS[i][0]) { cur = LEVELS[i]; next = LEVELS[i + 1] || null; } }
    return { cur: cur, next: next };
  }
  let lastFloat = 0;
  function floatPts(txt) {
    const now = Date.now();
    if (now - lastFloat < 900) return;
    lastFloat = now;
    const f = el("div", "w4-floater", esc(txt));
    document.body.appendChild(f);
    setTimeout(() => { if (f.parentNode) f.parentNode.removeChild(f); }, 1450);
  }
  function addPoints(n, gameId) {
    if (!n) return;
    if (n > 0) {
      S.pts += n; S.totalEarned += n;
      if (gameId) S.scores[gameId] = (S.scores[gameId] || 0) + n;
      floatPts("+" + n + " 💗 Poin Cayang");
    } else {
      S.pts = Math.max(0, S.pts + n);
    }
    save(); renderHubBits();
  }
  function gamePlayed(id) {
    if (!S.day.gamesSet.includes(id)) { S.day.gamesSet.push(id); save(); }
  }
  function addInbox(title, body) {
    S.inboxSeq += 1;
    S.inbox.unshift({ id: "L" + S.inboxSeq + "-" + Date.now(), title: title, body: body, ts: Date.now(), read: false });
    if (S.inbox.length > 40) S.inbox.length = 40;
    save();
  }

  /* ---------- registry fitur (buat sorotan & kejutan) ---------- */
  const FEATURES = [
    { id: "kutipan", name: "Kutipan Hari Ini", e: "🌞", h: "Kutipan Buat Kamu" },
    { id: "buket", name: "Rangkai Buket", e: "💐", h: "Rangkai Buket" },
    { id: "carisurat", name: "Cari Surat Tersembunyi", e: "🔎", h: "Cari Surat Tersembunyi" },
    { id: "surat", name: "Surat Untuk Kamu", e: "💌", h: "Surat Untuk Kamu" },
    { id: "fotobaru", name: "Foto Baru Buat Bebi", e: "✨", h: "Foto Baru" },
    { id: "galeri", name: "Galeri Foto Bebi", e: "📸", h: "Galeri" },
    { id: "semangat", name: "Mesin Penyemangat", e: "💪", h: "Mesin Penyemangat" },
    { id: "peluk", name: "Peluk Virtual", e: "🤗", h: "Peluk Virtual" },
    { id: "rayakan", name: "Mode Perayaan", e: "🎉", h: "Mode Perayaan" },
    { id: "gosok", name: "Kartu Gosok Kejutan", e: "🎫", h: "Kartu Gosok" },
    { id: "balon", name: "Balon Pujian", e: "🎈", h: "Balon Pujian" },
    { id: "roda", name: "Roda Kencan & Pujian", e: "🎡", h: "Roda Kencan" },
    { id: "kuis", name: "Kuis Kenal Farhan", e: "🧠", h: "Seberapa Kenal" },
    { id: "puzzle", name: "Puzzle Foto Pertama", e: "🧩", h: "Puzzle Foto" },
    { id: "ujicinta", name: "Uji Cinta", e: "💓", h: "Uji Cinta" },
    { id: "bintang", name: "Tangkap Bintang", e: "⭐", h: "Tangkap Bintang" },
    { id: "termometer", name: "Termometer Rindu", e: "🌡️", h: "Termometer Rindu" },
    { id: "pintu", name: "Pintu Kejutan", e: "🚪", h: "Pintu Kejutan" },
    { id: "botol", name: "Botol Pesan & Buku Tamu", e: "🍾", h: "Botol Pesan" },
    { id: "sertifikat", name: "Sertifikat & Photobooth", e: "🏆", h: "Sertifikat" },
    { id: "kapsul", name: "Kapsul Waktu", e: "⏳", h: "Kapsul Waktu" },
    { id: "dunia", name: "Dunia Bubu Dudu", e: "🐼", h: "Dunia Bubu Dudu" },
    { id: "ruang", name: "Ruang Bermain", e: "🎮", h: "Ruang Bermain" },
    { id: "pabrik", name: "Pabrik Kata-Kata", e: "💬", h: "Pabrik Kata" },
    { id: "taman", name: "Taman Bermain Bebi", e: "🎠", h: "Taman Bermain Bebi" },
    { id: "w4hub", name: "Sudut Cayang", e: "💗", h: "Sudut Cayang" },
    { id: "w4pet", name: "Bebi-Bear & Kebun Kita", e: "🐾", h: "Teman Kecil" },
    { id: "w4album", name: "Album & Gacha Beruang", e: "🧸", h: "Album Beruang" },
    { id: "w4games", name: "Arena Baru Buat Bebi", e: "🕹️", h: "Arena Baru" }
  ];
  function findSection(keyword) {
    const hs = document.querySelectorAll("main section h2");
    for (let i = 0; i < hs.length; i++) {
      if (hs[i].textContent.indexOf(keyword) !== -1) return hs[i].closest("section");
    }
    return null;
  }
  function markOpened(id) {
    if (!S.opened.includes(id)) { S.opened.push(id); save(); }
  }
  function gotoFeature(f) {
    const s = findSection(f.h);
    markOpened(f.id);
    if (s) {
      s.scrollIntoView({ behavior: "smooth", block: "start" });
      s.classList.remove("w4-flash"); void s.offsetWidth; s.classList.add("w4-flash");
    }
  }

  /* ---------- streak kunjungan ---------- */
  const STREAK_LETTERS = {
    3: "Tiga hari berturut-turut kamu balik ke sini. Kecil-kecil gini, ini namanya setia. Maaci ya, Bebi. 🤎",
    7: "Seminggu penuh! Streak 7 hari itu bukan main-main. Kamu resmi jadi pengunjung paling setia di hatiku. 💗",
    14: "Dua minggu streak! Kalau kesetiaan bisa dibingkai, ini yang aku pajang paling depan. 🏆",
    30: "SEBULAN STREAK! Bebi, kamu luar biasa. Halaman ini saksi: kamu selalu balik. Kayak aku, selalu balik ke kamu. 💎"
  };
  function initStreak() {
    const t = todayKey();
    if (S.streak.last === t) return;
    if (S.streak.last === yesterKey()) S.streak.count += 1; else S.streak.count = 1;
    S.streak.last = t;
    S.streak.best = Math.max(S.streak.best, S.streak.count);
    [3, 7, 14, 30].forEach(function (m) {
      if (S.streak.count >= m && !S.streak.rewarded.includes(m)) {
        S.streak.rewarded.push(m);
        addInbox("🔥 Streak " + m + " Hari!", STREAK_LETTERS[m]);
        setTimeout(() => fxConfetti(50), 600);
      }
    });
    save();
  }

  /* ---------- hooks: poin dari fitur lama (polling delta) ---------- */
  function readNum(k) { const v = parseInt(localStorage.getItem(k) || "0", 10); return isNaN(v) ? 0 : v; }
  function readArrLen(k) { try { const a = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(a) ? a.length : 0; } catch (e) { return 0; } }
  function initHooks() {
    const done = readArrLen("sc_done"), hugs = readNum("sc_hugs"), doors = readArrLen("sc_doors");
    if (!S.hooks.welcomed) {
      const bonus = Math.min(400, done * 25 + doors * 10 + Math.min(50, hugs));
      if (bonus > 0) { S.pts += bonus; S.totalEarned += bonus; setTimeout(() => floatPts("Bonus lama: +" + bonus + " 💗"), 1200); }
      S.hooks = { done: done, hugs: hugs, doors: doors, welcomed: true };
      save();
    }
    setInterval(function () {
      const d2 = readArrLen("sc_done"), h2 = readNum("sc_hugs"), dr2 = readArrLen("sc_doors");
      let gained = 0;
      if (d2 > S.hooks.done) { gained += (d2 - S.hooks.done) * 25; }
      if (h2 > S.hooks.hugs) { const dh = h2 - S.hooks.hugs; gained += dh; S.day.hugs += dh; }
      if (dr2 > S.hooks.doors) { const dd = dr2 - S.hooks.doors; gained += dd * 10; S.day.doors += dd; }
      if (d2 !== S.hooks.done || h2 !== S.hooks.hugs || dr2 !== S.hooks.doors) {
        S.hooks.done = d2; S.hooks.hugs = h2; S.hooks.doors = dr2; save();
      }
      if (gained > 0) addPoints(gained);
    }, 2500);
    document.addEventListener("play", function () {
      if (S.day.songs < 1) { S.day.songs = 1; save(); renderHubBits(); }
    }, true);
  }

  /* ---------- hero: pil poin + tombol kejutan + sorotan ---------- */
  let kejutanOut = null;
  function initHero() {
    const heroCard = document.querySelector(".hero-card");
    const startBtn = $("startMusicBtn");
    if (heroCard && startBtn) {
      const row = el("div", "w4-hero-row");
      const pill = el("span", "w4-pill"); pill.id = "w4PtsPill";
      const kBtn = el("button", "btn", "🎁 Kejutan Buat Bebi");
      kBtn.type = "button"; kBtn.id = "w4KejutanBtn";
      kBtn.addEventListener("click", function () { pop(); kejutan(); });
      row.appendChild(pill); row.appendChild(kBtn);
      startBtn.parentNode.insertBefore(row, startBtn.nextSibling);
      kejutanOut = el("p", "w4-small"); kejutanOut.style.textAlign = "center";
      row.parentNode.insertBefore(kejutanOut, row.nextSibling);
      renderPtsPill();
    }
    // sorotan hari ini: sisipkan section tepat sesudah hero
    const heroSec = document.querySelector("section.hero");
    if (heroSec && heroSec.parentNode) {
      const rnd = seedRand("spot" + todayKey());
      const f = FEATURES[Math.floor(rnd() * FEATURES.length)];
      const sec = el("section");
      sec.innerHTML = '<div class="card w4-spot"><div class="section-head">' +
        '<img src="bubu/love-alpha.webp" alt="" class="section-bear" loading="lazy" />' +
        '<h2 class="section-title">Sorotan Hari Ini ⭐</h2>' +
        '<img src="bubu/love-alpha.webp" alt="" class="section-bear flip" loading="lazy" /></div>' +
        '<p class="section-desc">Hari ini halaman ini nyorotin satu tempat spesial buat kamu: <b>' + f.e + " " + esc(f.name) + '</b>. Besok sorotannya ganti lagi — jadi jangan lupa balik ya, Bebi.</p>' +
        '<div style="text-align:center"><button type="button" class="btn" id="w4SpotBtn">Gas Ke Sana ↓</button></div></div>';
      heroSec.parentNode.insertBefore(sec, heroSec.nextSibling);
      $("w4SpotBtn").addEventListener("click", function () { pop(); gotoFeature(f); });
    }
    // tandai fitur terbuka saat terlihat
    if ("IntersectionObserver" in window) {
      const map = new Map();
      FEATURES.forEach(function (f) { const s = findSection(f.h); if (s) map.set(s, f.id); });
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting && map.has(en.target)) markOpened(map.get(en.target)); });
      }, { threshold: 0.35 });
      map.forEach(function (v, s) { io.observe(s); });
    }
  }
  function renderPtsPill() {
    const p = $("w4PtsPill");
    if (p) p.textContent = "💗 " + S.pts + " Poin Cayang • " + levelOf(S.pts).cur[1];
  }
  function kejutan() {
    const unopened = FEATURES.filter(function (f) { return !S.opened.includes(f.id); });
    if (unopened.length) {
      const f = pick(unopened);
      if (kejutanOut) kejutanOut.textContent = "Kejutan hari ini ngajak kamu ke: " + f.e + " " + f.name + " — tempat yang belum kamu buka. Gas! 🎁";
      fxHearts(6);
      setTimeout(() => gotoFeature(f), 350);
    } else {
      let line = "Semua tempat udah kamu jelajahi, hebat! Nih bonus kata manis: ";
      try { line += wordBag("pujian"); } catch (e) { line += "kamu itu istimewa."; }
      if (kejutanOut) kejutanOut.textContent = line;
      addPoints(15);
      fxConfetti(30);
    }
  }

  /* ---------- misi harian ---------- */
  const MISSION_POOL = [
    { id: "game", label: "Main 1 game apa aja 🎮", target: 1, get: () => S.day.gamesSet.length },
    { id: "peluk3", label: "Peluk virtual 3x 🤗", target: 3, get: () => S.day.hugs },
    { id: "lagu", label: "Dengerin 1 lagu 🎵", target: 1, get: () => S.day.songs },
    { id: "pintu", label: "Buka 1 pintu kejutan 🚪", target: 1, get: () => S.day.doors },
    { id: "mam", label: "Kasih mam Bebi-Bear 🍜", target: 1, get: () => S.day.petFeed },
    { id: "siram", label: "Siram kebun bunga 🌷", target: 1, get: () => S.day.water },
    { id: "gacha", label: "Putar Gacha Beruang 1x 🧸", target: 1, get: () => S.day.gacha },
    { id: "beruang", label: "Kumpulin 1 beruang tersembunyi 🐻", target: 1, get: () => S.day.albumNew },
    { id: "kata", label: "Baca 1 kata manis dari generator 💬", target: 1, get: () => S.day.genClicks },
    { id: "mozaik", label: "Bereskan 1 foto mozaik 🖼️", target: 1, get: () => S.day.mosaic }
  ];
  function todayMissions() {
    if (S.missions.date !== todayKey()) {
      const rnd = seedRand("misi" + todayKey());
      const idx = MISSION_POOL.map((_, i) => i);
      for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
      S.missions = { date: todayKey(), ids: idx.slice(0, 3).map(i => MISSION_POOL[i].id), claimed: false };
      save();
    }
    return S.missions.ids.map(id => MISSION_POOL.find(m => m.id === id)).filter(Boolean);
  }
  function missionDone(m) { return Math.min(m.get(), m.target) >= m.target; }

  /* ---------- toko poin ---------- */
  const SHOP = [
    { id: "stiker-pack", name: "Paket Stiker Eksklusif ✨", desc: "12 stiker pilihan mood paling langka dari gudang Bubu Dudu.", price: 150 },
    { id: "kembang-spesial", name: "Kembang Api Hari Spesial 🎆", desc: "Pertunjukan kembang api pribadi. Sekali beli, bisa dinyalain sekali sehari.", price: 250 },
    { id: "surat-ekstra", name: "Surat Ekstra Dari Farhan 💌", desc: "Satu surat tambahan, langsung dikirim ke Kotak Surat kamu.", price: 300 },
    { id: "tema-senja", name: "Tema Spesial: Senja Braga 🌇", desc: "Tema warna senja oranye-keemasan, kayak sore di Braga bareng kamu.", price: 400 }
  ];
  const SENJA_VARS = {
    "--c1": "#fff3e0", "--c2": "#ffe0b2", "--c3": "#ffcc80", "--c4": "#ffb74d",
    "--accent": "#fb8c00", "--accent-deep": "#e65100", "--ink": "#4e2600", "--ink-soft": "#8d5a2b",
    "--pink": "#ffccbc", "--pink-deep": "#ff7043", "--butter": "#ffe082", "--border-soft": "#ffcc80"
  };
  function applySenja(on) {
    const root = document.documentElement;
    if (on) {
      Object.keys(SENJA_VARS).forEach(k => root.style.setProperty(k, SENJA_VARS[k]));
    }
    S.themeSenja = !!on; save();
  }
  function buyItem(item, outEl) {
    if (S.shop.includes(item.id)) return;
    if (S.pts < item.price) { if (outEl) outEl.textContent = "Poinnya belum cukup, Bebi. Main dulu sana, kumpulin lagi ya. 🥺"; return; }
    addPoints(-item.price);
    S.shop.push(item.id); save();
    if (item.id === "surat-ekstra") {
      addInbox("💌 Surat Ekstra Dari Farhan",
        "Bebi, surat ini kamu buka karena kamu rajin main di halaman kecil kita. Anggap ini kupon: satu permintaan manis, boleh ditagih kapan aja ke aku. Syaratnya cuma satu — tagihnya sambil senyum. 🤎");
    }
    fxConfetti(45);
    renderHub();
    const o2 = $("w4ShopOut");
    if (o2) o2.textContent = "Yeay! " + item.name + " sekarang punya kamu. 🎉";
    void outEl;
  }

  /* ---------- render hub ---------- */
  let hubRoot = null;
  function renderHubBits() { renderPtsPill(); if (hubRoot) renderHub(); }
  function renderHub() {
    if (!hubRoot) return;
    const lv = levelOf(S.pts);
    const toNext = lv.next ? (lv.next[0] - S.pts) : 0;
    const pct = lv.next ? Math.min(100, Math.round(100 * (S.pts - lv.cur[0]) / (lv.next[0] - lv.cur[0]))) : 100;
    const missions = todayMissions();
    const allDone = missions.every(missionDone);
    const unread = S.inbox.filter(l => !l.read).length;
    let h = "";
    // status
    h += '<div class="w4-box"><h3>💗 Dompet Cayang</h3>' +
      '<p class="tb-count" style="font-size:22px">' + S.pts + ' Poin Cayang</p>' +
      '<p class="w4-small">Level: <b>' + esc(lv.cur[1]) + '</b> • Total poin yang pernah kamu kumpulin: ' + S.totalEarned + '</p>' +
      '<div class="w4-bar"><div style="width:' + pct + '%"></div></div>' +
      '<p class="w4-small">' + (lv.next ? ('Kurang ' + toNext + ' poin lagi naik ke ' + esc(lv.next[1])) : 'Kamu udah di level tertinggi. Sultan beneran! 💎') + '</p>' +
      '<p class="w4-small">🔥 Streak kunjungan: <b>' + S.streak.count + ' hari</b> (terbaik: ' + S.streak.best + ' hari). Balik tiap hari ya — ada surat di hari ke-3, 7, 14, dan 30!</p></div>';
    // misi
    h += '<div class="w4-box"><h3>🎯 Misi Harian</h3>';
    missions.forEach(function (m) {
      const p = Math.min(m.get(), m.target);
      h += '<div class="w4-mission' + (missionDone(m) ? ' done' : '') + '"><span>' + (missionDone(m) ? '✅ ' : '⬜ ') + esc(m.label) + '</span><b>' + p + '/' + m.target + '</b></div>';
    });
    if (S.missions.claimed) h += '<p class="w4-small">Hadiah misi hari ini udah kamu ambil. Besok ada misi baru! 🌅</p>';
    else if (allDone) h += '<button type="button" class="btn" id="w4ClaimMission">🎁 Ambil Hadiah Misi (+100)</button>';
    else h += '<p class="w4-small">Selesaikan 3 misi hari ini buat hadiah 100 poin + surat kejutan.</p>';
    h += '</div>';
    // toko
    h += '<div class="w4-box"><h3>🛍️ Toko Poin</h3><p class="w4-small" id="w4ShopOut"></p>';
    SHOP.forEach(function (item) {
      const owned = S.shop.includes(item.id);
      h += '<div class="w4-shop-item"><div><b>' + esc(item.name) + '</b><br><span class="w4-small">' + esc(item.desc) + '</span></div>' +
        (owned ? '<span class="w4-pill">Punya Kamu ✔</span>' : '<button type="button" class="btn" data-buy="' + item.id + '">' + item.price + ' 💗</button>') + '</div>';
    });
    if (S.shop.includes("kembang-spesial")) {
      const usedToday = S.shopFireworksLast === todayKey();
      h += '<div class="w4-row" style="margin-top:8px"><button type="button" class="btn" id="w4FireBtn"' + (usedToday ? ' disabled' : '') + '>🎆 Nyalakan Kembang Api Spesial</button>' +
        (usedToday ? '<span class="w4-small">Udah dinyalain hari ini. Besok bisa lagi!</span>' : '') + '</div>';
    }
    if (S.shop.includes("tema-senja")) {
      h += '<div class="w4-row" style="margin-top:8px"><button type="button" class="btn" id="w4SenjaBtn">' + (S.themeSenja ? '↩️ Balik ke Tema Biasa' : '🌇 Pakai Tema Senja Braga') + '</button></div>';
    }
    h += '<div id="w4Pack"></div></div>';
    // kotak surat
    h += '<div class="w4-box"><h3>📬 Kotak Surat ' + (unread ? '<span class="w4-unread">' + unread + ' baru</span>' : '') + '</h3>';
    if (!S.inbox.length) h += '<p class="w4-small">Belum ada surat. Surat datang dari streak, misi, toko, dan kejutan-kejutan lain. 💌</p>';
    S.inbox.slice(0, 12).forEach(function (l) {
      h += '<div class="w4-letter" data-letter="' + l.id + '"><b>' + esc(l.title) + '</b> ' + (l.read ? '' : '<span class="w4-unread">baru</span>') +
        '<br><span class="w4-small">' + new Date(l.ts).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) + ' — ketuk buat baca</span>' +
        '<div class="w4-letter-body">' + esc(l.body) + '</div></div>';
    });
    h += '</div>';
    // papan skor
    const scoreRows = Object.keys(S.scores).map(k => [scoreLabel(k), S.scores[k]]).sort((a, b) => b[1] - a[1]);
    h += '<div class="w4-box"><h3>🏆 Papan Skor Gabungan</h3>';
    if (!scoreRows.length) h += '<p class="w4-small">Belum ada skor. Main game apa aja di halaman ini, poinnya tercatat di sini.</p>';
    else {
      h += '<table class="w4-score-table">' + scoreRows.map(r => '<tr><td>' + esc(r[0]) + '</td><td>' + r[1] + ' 💗</td></tr>').join("") + '</table>';
    }
    h += '</div>';
    hubRoot.innerHTML = h;
    // wiring
    hubRoot.querySelectorAll("[data-buy]").forEach(function (b) {
      b.addEventListener("click", function () {
        pop();
        const item = SHOP.find(x => x.id === b.getAttribute("data-buy"));
        buyItem(item, $("w4ShopOut"));
      });
    });
    const claim = $("w4ClaimMission");
    if (claim) claim.addEventListener("click", function () {
      pop();
      if (S.missions.claimed) return;
      S.missions.claimed = true; save();
      addPoints(100, "misi");
      let line = "kamu itu istimewa.";
      try { line = wordBag("pujian"); } catch (e) {}
      addInbox("🎁 Hadiah Misi Harian", "Misi hari ini beres semua! Farhan nitip satu kalimat buat kamu: " + line);
      fxConfetti(60);
      renderHub();
    });
    const fire = $("w4FireBtn");
    if (fire) fire.addEventListener("click", function () {
      pop();
      S.shopFireworksLast = todayKey(); save();
      fxConfetti(90);
      try { if (typeof bearRainMega === "function") bearRainMega(14); } catch (e) {}
      let i = 0; const t = setInterval(() => { fxConfetti(35); if (++i >= 5) clearInterval(t); }, 450);
      renderHub();
    });
    const senja = $("w4SenjaBtn");
    if (senja) senja.addEventListener("click", function () {
      pop();
      if (S.themeSenja) { applySenja(false); location.reload(); }
      else { applySenja(true); renderHub(); }
    });
    hubRoot.querySelectorAll("[data-letter]").forEach(function (node) {
      node.addEventListener("click", function () {
        const l = S.inbox.find(x => x.id === node.getAttribute("data-letter"));
        if (l && !l.read) { l.read = true; save(); }
        node.classList.toggle("open");
        const badge = node.querySelector(".w4-unread"); if (badge) badge.remove();
      });
    });
    renderPack();
  }
  function renderPack() {
    const packEl = $("w4Pack");
    if (!packEl) return;
    if (!S.shop.includes("stiker-pack")) { packEl.innerHTML = ""; return; }
    let pool = [];
    try {
      if (typeof FULL_POOL !== "undefined") {
        pool = FULL_POOL.filter(w => w.m && (w.m.indexOf("cium") !== -1 || w.m.indexOf("peluk") !== -1));
      }
    } catch (e) {}
    if (pool.length < 12 && typeof STICKER_WALL !== "undefined") pool = STICKER_WALL.map(w => ({ s: w.s }));
    const rnd = seedRand("paket-eksklusif");
    const shuffled = pool.slice();
    for (let i = shuffled.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = t; }
    packEl.innerHTML = '<p class="w4-small" style="margin-top:10px"><b>Paket Stiker Eksklusif kamu:</b></p><div class="w4-pack">' +
      shuffled.slice(0, 12).map(w => '<img loading="lazy" src="' + esc(w.s) + '" alt="Stiker eksklusif Bubu Dudu" />').join("") + '</div>';
  }
  const SCORE_LABELS = {
    misi: "Misi Harian 🎯", slot: "Mesin Slot Hati 🎰", dadu: "Dadu Duel 🎲", ular: "Ular Tangga 🪜",
    sambung: "Sambung Kata 🔤", emoji: "Tebak Emoji 🧩", tts: "Teka-Teki Silang ✏️", simon: "Beruang Berkata 🐻",
    kupu: "Tangkap Kupu-Kupu 🦋", menara: "Menara Hati 🗼", mozaik: "Foto Mozaik 🖼️", kuisfoto: "Kuis Foto 📸",
    cerita: "Cerita Bubu & Dudu 📖", bingo: "Bingo Cinta 🎱", tod: "Truth or Dare 💘", gacha: "Gacha Beruang 🧸",
    album: "Album Beruang 🐾", pet: "Bebi-Bear 🐼", kebun: "Kebun Bunga 🌷", kalender: "Kalender Tanen 📅"
  };
  function scoreLabel(k) { return SCORE_LABELS[k] || ("Fitur lain ✨"); }

  /* ---------- Bebi-Bear (virtual pet) & kebun ---------- */
  const PET_GIFS = {
    idle: "bubu/mega/happy-1.gif", mam: "bubu/mega/eating-1.gif", tutu: "bubu/mega/eating-2.gif",
    main: "bubu/mega/dance-1.webp", bobok: "bubu/mega/sleep-1.gif", sedih: "bubu/mega/sad-1.gif", sayang: "bubu/mega/hug-1.gif"
  };
  let petRoot = null, petMood = "idle";
  function petDecay() {
    const now = Date.now();
    const mins = (now - (S.pet.lastTs || now)) / 60000;
    if (mins > 1) {
      S.pet.hunger = Math.max(0, S.pet.hunger - mins * 0.5);
      S.pet.happy = Math.max(0, S.pet.happy - mins * 0.3);
      S.pet.energy = Math.max(0, S.pet.energy - mins * 0.2);
      S.pet.lastTs = now; save();
    }
  }
  function petStateGif() {
    if (Date.now() < (S.pet.asleepUntil || 0)) return PET_GIFS.bobok;
    if (petMood !== "idle") return PET_GIFS[petMood] || PET_GIFS.idle;
    if (S.pet.hunger < 35 || S.pet.happy < 35) return PET_GIFS.sedih;
    if (S.pet.happy > 75) return PET_GIFS.sayang;
    return PET_GIFS.idle;
  }
  function petMoodText() {
    if (Date.now() < (S.pet.asleepUntil || 0)) return "Lagi bobok nyenyak. Ssht, jangan berisik. 😴";
    if (S.pet.hunger < 35) return "Perut Bebi-Bear bunyi. Kayaknya dia pengen mam. 🥺";
    if (S.pet.happy < 35) return "Bebi-Bear agak manyun. Ajak main dong, Bebi. 🥺";
    if (S.pet.energy < 30) return "Bebi-Bear ngantuk berat. Bobokin yuk. 🌙";
    if (S.pet.happy > 75 && S.pet.hunger > 60) return "Bebi-Bear lagi seneng banget! Dirawatnya pinter sih. 💗";
    return "Bebi-Bear lagi santai, nungguin kamu. 🐾";
  }
  function barRow(label, v) {
    return '<div class="w4-stat"><span>' + label + '</span><div class="w4-bar"><div style="width:' + Math.round(Math.max(0, Math.min(100, v))) + '%"></div></div><b>' + Math.round(Math.max(0, Math.min(100, v))) + '</b></div>';
  }
  function renderPet() {
    if (!petRoot) return;
    petDecay();
    const asleep = Date.now() < (S.pet.asleepUntil || 0);
    const g = S.garden;
    const stageEmoji = !g.planted ? "🕳️" : ["🌱", "🌿", "🌷", "💐"][Math.min(3, g.water.length)];
    const wateredToday = g.water.includes(todayKey());
    let h = '<div class="w4-grid">';
    // pet
    h += '<div class="w4-box"><h3>🐼 Bebi-Bear</h3>' +
      '<img class="w4-pet-img" id="w4PetImg" src="' + petStateGif() + '" alt="Bebi-Bear, beruang virtual Bebi" />' +
      '<p class="w4-small" style="text-align:center">' + esc(petMoodText()) + '</p>' +
      barRow("🍜 Laper", S.pet.hunger) + barRow("💗 Senang", S.pet.happy) + barRow("⚡ Energi", S.pet.energy) +
      '<div class="w4-row" style="justify-content:center;margin-top:8px">' +
      '<button type="button" class="btn" data-pet="mam"' + (asleep ? " disabled" : "") + '>🍜 Kasih Mam</button>' +
      '<button type="button" class="btn" data-pet="tutu"' + (asleep ? " disabled" : "") + '>🍼 Kasih Tutu</button>' +
      '<button type="button" class="btn" data-pet="main"' + (asleep ? " disabled" : "") + '>🎵 Ajak Main</button>' +
      '<button type="button" class="btn" data-pet="bobok"' + (asleep ? " disabled" : "") + '>🌙 Bobokin</button>' +
      (asleep ? '<button type="button" class="btn" data-pet="bangun">☀️ Bangunin</button>' : '') +
      '</div></div>';
    // kebun
    h += '<div class="w4-box"><h3>🌷 Kebun Bunga Kita</h3>' +
      '<div class="w4-garden-stage">' + stageEmoji + '</div>' +
      '<p class="w4-small" style="text-align:center">' +
      (!g.planted ? "Kebunnya masih kosong. Tanam biji pertama kita yuk." :
        g.water.length >= 3 ? "Bunganya mekar jadi buket! Kirim ke diri sendiri sebagai hadiah. 💐" :
          "Udah disiram " + g.water.length + " dari 3 hari yang dibutuhin buat mekar. Siram tiap hari ya.") +
      '</p><p class="w4-small" style="text-align:center">Buket yang udah dipanen: ' + g.harvested + ' 💐</p>' +
      '<div class="w4-row" style="justify-content:center">' +
      (!g.planted ? '<button type="button" class="btn" data-garden="tanam">🌰 Tanam Biji</button>' : '') +
      (g.planted && !wateredToday && g.water.length < 3 ? '<button type="button" class="btn" data-garden="siram">💧 Siram Hari Ini</button>' : '') +
      (g.planted && wateredToday && g.water.length < 3 ? '<span class="w4-small">Udah disiram hari ini ✔ Besok siram lagi ya.</span>' : '') +
      (g.planted && g.water.length >= 3 ? '<button type="button" class="btn" data-garden="panen">💐 Panen Buketnya</button>' : '') +
      '</div></div>';
    h += '</div>';
    petRoot.innerHTML = h;
    petRoot.querySelectorAll("[data-pet]").forEach(function (b) {
      b.addEventListener("click", function () { pop(); petAction(b.getAttribute("data-pet")); });
    });
    petRoot.querySelectorAll("[data-garden]").forEach(function (b) {
      b.addEventListener("click", function () { pop(); gardenAction(b.getAttribute("data-garden")); });
    });
  }
  function petAction(act) {
    petDecay();
    if (act === "mam") { S.pet.hunger = Math.min(100, S.pet.hunger + 30); S.pet.happy = Math.min(100, S.pet.happy + 5); petMood = "mam"; S.day.petFeed += 1; addPoints(6, "pet"); }
    else if (act === "tutu") { S.pet.hunger = Math.min(100, S.pet.hunger + 10); S.pet.happy = Math.min(100, S.pet.happy + 15); petMood = "tutu"; addPoints(4, "pet"); }
    else if (act === "main") { S.pet.happy = Math.min(100, S.pet.happy + 25); S.pet.energy = Math.max(0, S.pet.energy - 10); petMood = "main"; addPoints(5, "pet"); fxHearts(4); }
    else if (act === "bobok") { S.pet.asleepUntil = Date.now() + 60000; S.pet.energy = 100; petMood = "bobok"; addPoints(4, "pet"); }
    else if (act === "bangun") { S.pet.asleepUntil = 0; petMood = "idle"; }
    save(); renderPet(); renderHubBits();
    if (act !== "bangun") setTimeout(() => { petMood = "idle"; renderPet(); }, 2600);
  }
  function gardenAction(act) {
    const g = S.garden;
    if (act === "tanam") { g.planted = todayKey(); g.water = []; addPoints(5, "kebun"); }
    else if (act === "siram") {
      if (!g.water.includes(todayKey())) { g.water.push(todayKey()); S.day.water += 1; addPoints(7, "kebun"); fxHearts(3); }
    } else if (act === "panen") {
      g.harvested += 1; g.planted = ""; g.water = [];
      addPoints(80, "kebun");
      addInbox("💐 Buket Dari Kebun Kita", "Bebi, buket dari kebun kecil kita akhirnya mekar dan kamu panen sendiri. Bunganya awet, kayak sayangku. Simpan baik-baik ya. 🌷");
      fxConfetti(50);
    }
    save(); renderPet(); renderHubBits();
  }

  /* ---------- album beruang tersembunyi & gacha ---------- */
  const BEAR_HEADINGS = ["Kutipan Buat Kamu", "Rangkai Buket", "Cari Surat Tersembunyi", "Surat Untuk Kamu", "Galeri", "Mesin Penyemangat", "Peluk Virtual", "Kartu Gosok", "Balon Pujian", "Roda Kencan", "Kuis", "Puzzle Foto", "Uji Cinta", "Tangkap Bintang", "Termometer Rindu", "Botol Pesan", "Sertifikat", "Kapsul Waktu"];
  let albumRoot = null;
  function bearPool() {
    try { if (typeof MEGA_ALPHA !== "undefined" && MEGA_ALPHA.length) return MEGA_ALPHA; } catch (e) {}
    return ["bubu/love-alpha.webp"];
  }
  function initHiddenBears() {
    const pool = bearPool();
    BEAR_HEADINGS.forEach(function (h, i) {
      const id = "hb" + i;
      if (S.album.includes(id)) return;
      const sec = findSection(h);
      if (!sec) return;
      const card = sec.querySelector(".card") || sec;
      if (getComputedStyle(card).position === "static") card.style.position = "relative";
      const img = el("img", "w4-bear");
      img.src = pool[i % pool.length];
      img.alt = "Beruang tersembunyi — ketuk buat ngumpulin";
      img.loading = "lazy";
      img.setAttribute("data-bear", id);
      img.addEventListener("click", function () {
        pop();
        if (!S.album.includes(id)) {
          S.album.push(id); S.day.albumNew += 1; save();
          addPoints(20, "album");
          fxHearts(5);
          img.remove();
          renderAlbum();
          renderHubBits();
        }
      });
      card.appendChild(img);
    });
  }
  function renderAlbum() {
    if (!albumRoot) return;
    const pool = bearPool();
    const total = BEAR_HEADINGS.length;
    const pctA = Math.round(100 * S.album.length / total);
    let cells = "";
    for (let i = 0; i < total; i++) {
      const got = S.album.includes("hb" + i);
      cells += got
        ? '<div class="cell"><img loading="lazy" src="' + esc(pool[i % pool.length]) + '" alt="Beruang terkumpul" /></div>'
        : '<div class="cell miss">❓</div>';
    }
    const uniqueGacha = Object.keys(S.gacha).length;
    albumRoot.innerHTML =
      '<div class="w4-grid"><div class="w4-box"><h3>🐾 Album Koleksi Beruang</h3>' +
      '<p class="w4-small">Terkumpul: <b>' + S.album.length + '/' + total + '</b> (' + pctA + '%). Mereka sembunyi di pojok-pojok kartu di seluruh halaman. Ada yang lagi ngintip sekarang juga…</p>' +
      '<div class="w4-album">' + cells + '</div></div>' +
      '<div class="w4-box"><h3>🎰 Mesin Gacha Beruang</h3>' +
      '<div class="w4-gacha-stage"><div id="w4GachaStage"><img src="bubu/love-alpha.webp" alt="Mesin gacha beruang" /></div>' +
      '<p class="w4-small" id="w4GachaOut">Satu putaran 50 💗. Dapat stiker unik = masuk koleksi. Dapat yang sama = balik 15 💗.</p>' +
      '<button type="button" class="btn" id="w4GachaBtn">🎰 Putar Gacha (50 💗)</button>' +
      '<p class="w4-small">Koleksi gacha kamu: <b>' + uniqueGacha + ' stiker unik</b> dari ' + S.gachaPulls + ' putaran.</p>' +
      '<div class="w4-collect-strip">' + Object.keys(S.gacha).slice(0, 24).map(s => '<img loading="lazy" src="' + esc(s) + '" alt="Stiker gacha" />').join("") + '</div>' +
      '</div></div></div>';
    $("w4GachaBtn").addEventListener("click", function () { pop(); gachaPull(); });
  }
  function gachaPull() {
    if (S.pts < 50) {
      const o = $("w4GachaOut"); if (o) o.textContent = "Poinnya kurang dari 50, Bebi. Main game dulu buat ngumpulin ya. 🥺";
      return;
    }
    let pool = [];
    try { if (typeof FULL_POOL !== "undefined") pool = FULL_POOL; } catch (e) {}
    if (!pool.length) return;
    addPoints(-50);
    S.gachaPulls += 1; S.day.gacha += 1;
    const entry = pool[Math.floor(Math.random() * pool.length)];
    const h = Math.abs(Math.sin(entry.s.length * 7919 + S.gachaPulls * 131) * 10000) % 100;
    const rarity = h < 8 ? "Super Gemas ✨" : (h < 40 ? "Lucu 💗" : "Biasa 🤍");
    const stage = $("w4GachaStage"), out = $("w4GachaOut");
    if (S.gacha[entry.s]) {
      addPoints(15, "gacha");
      if (out) out.textContent = "Yah, dapat yang udah punya (" + rarity + "). Tapi poinnya balik 15 💗 kok.";
    } else {
      S.gacha[entry.s] = 1;
      addPoints(rarity.indexOf("Super") === 0 ? 30 : 10, "gacha");
      if (out) out.textContent = "Dapat stiker baru: " + rarity + "! Masuk koleksi. 🎉";
      fxConfetti(35);
    }
    save();
    if (stage) stage.innerHTML = '<img src="' + esc(entry.s) + '" alt="Hasil gacha beruang" /><p class="w4-rarity">' + rarity + '</p>';
    renderAlbumKeep(stage, out);
    renderHubBits();
  }
  function renderAlbumKeep(stage, out) {
    // render ulang strip koleksi tanpa ngereset panggung gacha
    const strip = albumRoot ? albumRoot.querySelector(".w4-collect-strip") : null;
    if (strip) strip.innerHTML = Object.keys(S.gacha).slice(0, 24).map(s => '<img loading="lazy" src="' + esc(s) + '" alt="Stiker gacha" />').join("");
    const cnt = albumRoot ? albumRoot.querySelectorAll(".w4-box .w4-small b") : [];
    void cnt; void stage; void out;
  }

  /* ---------- arena game baru ---------- */
  let gamesRoot = null;
  function gCard(title, desc) {
    const c = el("div", "tb-card");
    c.innerHTML = "<h3>" + title + "</h3>" + (desc ? '<p class="tb-desc">' + desc + "</p>" : "");
    gamesRoot.appendChild(c);
    return c;
  }
  function gOut(c, initial) {
    const o = el("div", "tb-out", esc(initial || "—"));
    c.appendChild(o); return o;
  }
  function gBtn(c, label, fn) {
    const b = el("button", "btn", esc(label));
    b.type = "button";
    b.addEventListener("click", function () { pop(); fn(); });
    c.appendChild(b); return b;
  }

  function gameSlot() {
    const c = gCard("🎰 Mesin Slot Hati", "Tiga gambar sama = menang. Tiga beruang = jackpot surat cinta!");
    const stage = el("div", "w4-dice", "💗 🌸 🐻");
    c.appendChild(stage);
    const o = gOut(c, "Tekan putar ya, Bebi. Gratis!");
    const SYMS = ["💗", "🌸", "🐻", "⭐", "🍓", "🤎"];
    let busy = false;
    gBtn(c, "Putar 🎰", function () {
      if (busy) return; busy = true;
      gamePlayed("slot");
      let ticks = 0;
      const iv = setInterval(function () {
        stage.textContent = pick(SYMS) + " " + pick(SYMS) + " " + pick(SYMS);
        if (++ticks > 8) {
          clearInterval(iv); busy = false;
          const a = pick(SYMS), b = pick(SYMS), d = pick(SYMS);
          stage.textContent = a + " " + b + " " + d;
          if (a === b && b === d) {
            if (a === "🐻") {
              addPoints(150, "slot");
              addInbox("🎰 Jackpot Slot Hati!", "Bebi dapet JACKPOT tiga beruang di Mesin Slot Hati! Hadiahnya surat ini — dan satu fakta: keberuntunganmu hari ini kalah sama keberuntunganku dapetin kamu. 🐻💗");
              o.textContent = "JACKPOT TIGA BERUANG! +150 💗 dan ada surat di Kotak Surat! 🎉";
              fxConfetti(70);
            } else { addPoints(60, "slot"); o.textContent = "Tiga sama! Menang +60 💗. Hoki banget sih kamu."; fxConfetti(35); }
          } else if (a === b || b === d || a === d) { addPoints(15, "slot"); o.textContent = "Ada sepasang! +15 💗. Dikit lagi!"; }
          else o.textContent = "Belum beruntung. Putar lagi, gratis kok.";
          renderHubBits();
        }
      }, 80);
    });
  }

  function gameDadu() {
    const c = gCard("🎲 Dadu Duel vs Beruang", "Adu dadu lawan Dudu. Menang 3 ronde duluan = juara.");
    const stage = el("div", "w4-dice", "🎲 vs 🎲");
    c.appendChild(stage);
    const o = gOut(c, "Skor: Kamu 0 — 0 Beruang.");
    let me = 0, bear = 0, over = false;
    const FACES = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
    gBtn(c, "Lempar Dadu 🎲", function () {
      if (over) { me = 0; bear = 0; over = false; }
      gamePlayed("dadu");
      const a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6);
      stage.textContent = FACES[a - 1] + " vs " + FACES[b - 1];
      if (a > b) me++; else if (b > a) bear++;
      if (me >= 3 || bear >= 3) {
        over = true;
        if (me > bear) { addPoints(40, "dadu"); o.textContent = "Kamu menang duel " + me + "—" + bear + "! +40 💗. Dudu ngambek lucu. 😤"; fxConfetti(40); }
        else o.textContent = "Beruang menang " + bear + "—" + me + ". Balas dendam? Lempar lagi dari awal!";
      } else {
        o.textContent = "Kamu " + a + ", beruang " + b + ". Skor: Kamu " + me + " — " + bear + " Beruang.";
      }
      renderHubBits();
    });
  }

  function gameUlar() {
    const c = gCard("🪜 Ular Tangga Mini", "Balapan ke petak 30 lawan beruang. Petak ❓ = kuis botil: bener +1 langkah, salah diam di tempat.");
    const board = el("div", "w4-board");
    c.appendChild(board);
    const o = gOut(c, "Giliran kamu. Lempar dadu (1–3)!");
    const Q_TILES = [5, 11, 17, 23, 28];
    const LADDERS = { 4: 9, 13: 20, 21: 27 };
    const SNAKES = { 26: 18, 15: 7 };
    let posMe = 0, posBear = 0, busy = false, over = false, pendingQ = null;
    function draw() {
      board.innerHTML = "";
      for (let i = 30; i >= 1; i--) {
        const t = el("div", "w4-tile" + (Q_TILES.includes(i) ? " q" : ""));
        t.innerHTML = i + (LADDERS[i] ? " 🪜" : "") + (SNAKES[i] ? " 🐍" : "") + (Q_TILES.includes(i) ? " ❓" : "");
        if (posMe === i) t.innerHTML += '<span class="tok" style="left:2px;bottom:0">🐼</span>';
        if (posBear === i) t.innerHTML += '<span class="tok" style="right:2px;bottom:0">🐻</span>';
        board.appendChild(t);
      }
    }
    function botilQuestion(cb) {
      let pairs = [];
      try { pairs = Object.keys(BOTIL_WORDS).map(k => [k, BOTIL_WORDS[k]]).filter(p => p[0].length > 2); } catch (e) {}
      if (!pairs.length) { cb(true); return; }
      const p = pick(pairs);
      const wrongs = shuffleA(pairs.filter(x => x[1] !== p[1])).slice(0, 2).map(x => x[1]);
      const opts = shuffleA([p[1]].concat(wrongs));
      o.innerHTML = 'Kuis botil: bahasa botilnya <span data-nobotil><b>"' + esc(p[0]) + '"</b></span> apa?';
      const row = el("div", "w4-row"); row.style.marginTop = "8px";
      opts.forEach(function (op) {
        const b = el("button", "btn", esc(op)); b.type = "button";
        b.addEventListener("click", function () { pop(); row.remove(); cb(op === p[1]); });
        row.appendChild(b);
      });
      c.appendChild(row);
    }
    function move(who, steps, done) {
      let p = who === "me" ? posMe : posBear;
      p = Math.min(30, p + steps);
      if (LADDERS[p]) p = LADDERS[p];
      if (SNAKES[p]) p = SNAKES[p];
      if (who === "me") posMe = p; else posBear = p;
      draw(); done(p);
    }
    gBtn(c, "Lempar Dadu 🎲", function () {
      if (busy || over) return;
      gamePlayed("ular");
      busy = true;
      const roll = 1 + Math.floor(Math.random() * 3);
      o.textContent = "Kamu lempar: " + roll + ". Jalan…";
      setTimeout(function () {
        move("me", roll, function (p) {
          const after = function () {
            if (posMe >= 30) { over = true; busy = false; addPoints(60, "ular"); o.textContent = "Kamu sampai duluan! Menang ular tangga +60 💗 🎉"; fxConfetti(50); renderHubBits(); return; }
            const br = 1 + Math.floor(Math.random() * 3);
            move("bear", br, function () {
              busy = false;
              if (posBear >= 30) { over = true; o.textContent = "Beruang sampai duluan. 😤 Rematch? Atur ulang dari tombol di bawah."; const rb = gBtn(c, "Main Lagi 🔁", function () { posMe = 0; posBear = 0; over = false; draw(); o.textContent = "Balapan baru! Giliran kamu."; rb.remove(); }); }
              else o.textContent = "Beruang jalan " + br + ". Kamu di " + posMe + ", beruang di " + posBear + ". Giliran kamu!";
            });
          };
          if (Q_TILES.includes(p) && p < 30) {
            botilQuestion(function (ok) {
              if (ok) { o.textContent = "Bener! Bonus +1 langkah. 🎉"; move("me", 1, function () { setTimeout(after, 350); }); }
              else { o.textContent = "Yah, salah. Nggak papa, tetap lanjut."; setTimeout(after, 500); }
            });
          } else after();
        });
      }, 350);
    });
    draw();
  }

  function gameSambung() {
    const c = gCard("🔤 Sambung Kata Cinta", "Pilih kata yang diawali huruf terakhir kata sebelumnya. Rantai 5 = menang!");
    const stage = el("div", "w4-dice", "CINTA");
    c.appendChild(stage);
    const o = gOut(c, "Mulai dari CINTA. Huruf terakhirnya A — pilih kata berawalan A!");
    const WORDS_CHAIN = ["CINTA", "ABADI", "INDAH", "HATI", "IMPIAN", "NADA", "AMOR", "RINDU", "UNTUK", "KITA", "AWAN", "BUNGA", "BULAN", "BINTANG", "GEMBIRA", "RUMAH", "HARUM", "MATA", "MIMPI"];
    let cur = "CINTA", chain = 0, over = false;
    const optRow = el("div", "w4-row"); optRow.style.justifyContent = "center";
    c.appendChild(optRow);
    function renderOpts() {
      optRow.innerHTML = "";
      const need = cur.charAt(cur.length - 1);
      const correct = WORDS_CHAIN.filter(w => w.charAt(0) === need && w !== cur);
      const wrong = shuffleA(WORDS_CHAIN.filter(w => w.charAt(0) !== need)).slice(0, 2);
      const opts = shuffleA([pick(correct)].concat(wrong));
      opts.forEach(function (w) {
        const b = el("button", "btn", w); b.type = "button";
        b.addEventListener("click", function () {
          pop();
          if (over) return;
          gamePlayed("sambung");
          if (w.charAt(0) === need) {
            cur = w; chain++;
            stage.textContent = cur;
            if (chain >= 5) { over = true; addPoints(30, "sambung"); o.textContent = "Rantai 5 kata beres! +30 💗. Kamu emang nyambung terus sama aku. 🤎"; fxConfetti(35); renderHubBits(); optRow.innerHTML = ""; const rb = gBtn(c, "Main Lagi 🔁", reset); rb.scrollIntoView(false); }
            else { o.textContent = "Nyambung! Rantai: " + chain + "/5. Sekarang huruf " + cur.charAt(cur.length - 1) + "."; renderOpts(); }
          } else { over = true; o.textContent = "Yah, \"" + w + "\" nggak diawali " + need + ". Rantainya putus di " + chain + ". Coba lagi!"; optRow.innerHTML = ""; gBtn(c, "Main Lagi 🔁", reset); }
        });
        optRow.appendChild(b);
      });
    }
    function reset() { cur = "CINTA"; chain = 0; over = false; stage.textContent = cur; o.textContent = "Mulai dari CINTA. Huruf terakhirnya A!"; renderOpts(); }
    renderOpts();
  }

  function gameEmoji() {
    const c = gCard("🧩 Tebak Cerita Emoji", "Deretan emoji ini cerita tentang apa? Tebak yang bener!");
    const stage = el("div", "w4-dice", "❓");
    c.appendChild(stage);
    const o = gOut(c, "Tekan mulai buat cerita pertama.");
    const SETS = [
      { e: "🍗👀💗", q: "Awal kita ketemu di mana?", opts: ["Di Wingstop, pas kerja", "Di kampus", "Di Braga"], a: 0 },
      { e: "🎓📜😭💗", q: "Hari paling membanggakan itu hari apa?", opts: ["Hari wisuda Bebi", "Hari sidang Bebi", "Hari gajian"], a: 1 },
      { e: "🐱👀🔵🟠", q: "Siapa yang matanya beda warna?", opts: ["Bubu", "Anak bulu kita", "Dudu"], a: 1 },
      { e: "🌧️🍜🥺", q: "Malam hujan paling enak ngapain?", opts: ["Makan bakso berdua", "Tidur aja", "Main game"], a: 0 },
      { e: "🌆📸✨", q: "Jalan sore favorit kita?", opts: ["Ke mall", "Ke Braga", "Ke pasar"], a: 1 },
      { e: "🐼🤗🐻", q: "Siapa yang lagi pelukan?", opts: ["Bubu dan Dudu", "Kucing dan anjing", "Dua penguin"], a: 0 },
      { e: "💌🔎🌸", q: "Farhan nyembunyiin apa buat Bebi?", opts: ["Kunci motor", "Surat di antara bunga", "Uang jajan"], a: 1 },
      { e: "🍼🥛😴", q: "Ritual sebelum bobok versi botil?", opts: ["Num tutu dulu", "Lari malam", "Nonton bola"], a: 0 },
      { e: "📅💗🎂", q: "Tanggal 23 November itu apa?", opts: ["Hari belanja", "Hari libur", "Hari jadian kita"], a: 2 },
      { e: "🥺📱💬", q: "Kalau lagi tanen, Bebi pencet apa?", opts: ["Tombol Panik Rindu", "Mode pesawat", "Alarm"], a: 0 }
    ];
    let idx = 0, score = 0, started = false;
    const row = el("div", "w4-row"); row.style.justifyContent = "center"; c.appendChild(row);
    function show() {
      const s = SETS[idx];
      stage.textContent = s.e;
      o.textContent = s.q;
      row.innerHTML = "";
      s.opts.forEach(function (op, i) {
        const b = el("button", "btn", esc(op)); b.type = "button";
        b.addEventListener("click", function () {
          pop();
          if (i === s.a) { score++; o.textContent = "Bener! 🎉 Lanjut…"; }
          else o.textContent = "Bukan itu. Yang bener: " + s.opts[s.a] + ".";
          idx++;
          setTimeout(function () {
            if (idx >= SETS.length) {
              const pts = score * 6;
              if (pts) addPoints(pts, "emoji");
              o.textContent = "Selesai! Skor kamu " + score + "/" + SETS.length + " → +" + pts + " 💗. Tekan mulai buat main lagi.";
              stage.textContent = "🏁";
              started = false; idx = 0; score = 0;
              renderHubBits();
            } else show();
          }, 900);
        });
        row.appendChild(b);
      });
    }
    gBtn(c, "Mulai ▶", function () { if (!started) { started = true; gamePlayed("emoji"); show(); } });
  }

  function gameTTS() {
    const c = gCard("✏️ Teka-Teki Silang Botil", "TTS mini 5×5. Petunjuknya: 1-menurun CINTA • 1-mendatar cium versi botil • 3-mendatar minum versi botil • 4-mendatar cinta bahasa Spanyol.");
    const grid = el("div", "w4-tts");
    c.appendChild(grid);
    const o = gOut(c, "Isi hurufnya, terus tekan Periksa.");
    // solusi: baris0: C U P . . / baris1: I . . . . / baris2: N U M . . / baris3: T . . . . / baris4: A M O R .
    const SOL = ["CUP..", "I....", "NUM..", "T....", "AMOR."];
    const inputs = {};
    SOL.forEach(function (rowStr, r) {
      rowStr.split("").forEach(function (ch, col) {
        if (ch === ".") { grid.appendChild(el("div", "blk")); }
        else {
          const inp = document.createElement("input");
          inp.maxLength = 1; inp.setAttribute("aria-label", "Petak " + r + "-" + col);
          inp.dataset.sol = ch;
          inputs[r + "-" + col] = inp;
          grid.appendChild(inp);
        }
      });
    });
    let won = false;
    gBtn(c, "Periksa ✔", function () {
      gamePlayed("tts");
      let allOk = true;
      Object.keys(inputs).forEach(function (k) {
        const inp = inputs[k];
        const ok = inp.value.toUpperCase() === inp.dataset.sol;
        inp.classList.toggle("ok", ok);
        if (!ok) allOk = false;
      });
      if (allOk && !won) { won = true; addPoints(50, "tts"); o.textContent = "TTS BERES! +50 💗. Kamu emang paling pintal— eh, pintar. 🎉"; fxConfetti(45); }
      else if (allOk) o.textContent = "Udah bener semua, juara. 🏆";
      else o.textContent = "Masih ada yang belum pas. Yang hijau udah bener, sisanya coba lagi.";
      renderHubBits();
    });
  }

  function gameSimon() {
    const c = gCard("🐻 Beruang Berkata", "Ingat urutan beruang yang nyala, terus ulangi. Makin panjang, makin hebat!");
    const pads = el("div", "w4-pads");
    c.appendChild(pads);
    const o = gOut(c, "Tekan Mulai. Perhatiin urutannya ya.");
    const EMO = ["🐼", "🐻", "🦋", "🌸"], FREQ = [523, 659, 784, 880];
    const padEls = EMO.map(function (e, i) {
      const b = el("button", "w4-pad", e); b.type = "button";
      b.addEventListener("click", function () { input(i); });
      pads.appendChild(b); return b;
    });
    let seq = [], pos = 0, playing = false, accepting = false;
    function light(i, t) {
      padEls[i].classList.add("lit"); beep(FREQ[i], 0.16);
      setTimeout(() => padEls[i].classList.remove("lit"), t || 320);
    }
    function playSeq() {
      accepting = false; let i = 0;
      o.textContent = "Perhatiin… level " + seq.length + ".";
      const iv = setInterval(function () {
        if (i >= seq.length) { clearInterval(iv); accepting = true; pos = 0; o.textContent = "Giliran kamu! Ulangi " + seq.length + " urutan."; return; }
        light(seq[i], 340); i++;
      }, 480);
    }
    function input(i) {
      if (!accepting || playing) return;
      light(i, 220);
      if (i === seq[pos]) {
        pos++;
        if (pos >= seq.length) {
          accepting = false;
          const pts = seq.length * 5;
          addPoints(pts, "simon");
          o.textContent = "Hebat! Level " + seq.length + " beres, +" + pts + " 💗. Lanjut level berikutnya…";
          setTimeout(function () { seq.push(Math.floor(Math.random() * 4)); playSeq(); }, 900);
          renderHubBits();
        }
      } else {
        accepting = false; playing = false;
        o.textContent = "Yah, salah urutan di level " + seq.length + ". Skor akhir kamu " + (seq.length - 1) + " level. Tekan Mulai buat coba lagi!";
        seq = [];
      }
    }
    gBtn(c, "Mulai ▶", function () {
      if (playing) return;
      playing = true; gamePlayed("simon");
      seq = [Math.floor(Math.random() * 4)];
      playSeq();
    });
  }

  function gameKupu() {
    const c = gCard("🦋 Tangkap Kupu-Kupu Hati", "30 detik! Ketuk kupu-kupu (+1) dan hati (+2) sebanyak-banyaknya.");
    const area = el("div", "w4-game-area");
    area.style.minHeight = "190px";
    c.appendChild(area);
    const o = gOut(c, "Siap? Tekan Mulai.");
    let score = 0, timer = null, spawner = null, running = false;
    function spawnOne() {
      const b = el("button", "w4-fly", Math.random() < 0.3 ? "💗" : "🦋");
      b.type = "button";
      b.style.left = (5 + Math.random() * 82) + "%";
      b.style.top = (5 + Math.random() * 72) + "%";
      const val = b.textContent === "💗" ? 2 : 1;
      b.addEventListener("click", function (ev) {
        ev.stopPropagation(); pop();
        score += val;
        o.textContent = "Skor: " + score + " — waktu masih jalan!";
        b.remove();
      });
      area.appendChild(b);
      setTimeout(() => { if (b.parentNode) b.remove(); }, 1300);
    }
    gBtn(c, "Mulai ▶", function () {
      if (running) return;
      running = true; gamePlayed("kupu");
      score = 0; let t = 30;
      area.innerHTML = "";
      o.textContent = "Waktu: 30 • Skor: 0. GAS!";
      spawner = setInterval(spawnOne, 650);
      timer = setInterval(function () {
        t--;
        if (t <= 0) {
          clearInterval(timer); clearInterval(spawner); running = false;
          area.innerHTML = "";
          const pts = score * 2;
          addPoints(pts, "kupu");
          o.textContent = "Waktu habis! Skor " + score + " → +" + pts + " 💗. Refleks kamu kilat! ⚡";
          renderHubBits();
        } else o.textContent = "Waktu: " + t + " • Skor: " + score;
      }, 1000);
    });
  }

  function gameMenara() {
    const c = gCard("🗼 Menara Hati", "Hati di atas bergerak sendiri. Ketuk Jatuhkan pas posisinya pas di atas menara!");
    const tower = el("div", "w4-tower");
    const track = el("div", "w4-stack-track");
    const mover = el("div", "w4-stack-mover", "💗");
    track.appendChild(mover);
    c.appendChild(track); c.appendChild(tower);
    const o = gOut(c, "Tekan Mulai, terus Jatuhkan di momen yang pas.");
    let x = 0, dir = 1, raf = null, running = false, stack = 0, center = 50, widthPct = 30;
    function loop() {
      if (!running) return;
      x += dir * 1.6;
      if (x > 92 || x < 0) dir *= -1;
      mover.style.left = x + "%";
      raf = requestAnimationFrame(loop);
    }
    gBtn(c, "Mulai ▶", function () {
      if (running) return;
      running = true; gamePlayed("menara");
      stack = 0; center = 50; widthPct = 30; tower.innerHTML = ""; x = 0;
      o.textContent = "Menara dimulai. Jatuhkan hatinya!";
      loop();
    });
    gBtn(c, "Jatuhkan 💗", function () {
      if (!running) return;
      pop();
      const heartCenter = x + 4;
      const off = Math.abs(heartCenter - center);
      if (off > widthPct) {
        running = false; cancelAnimationFrame(raf);
        const pts = stack * 4;
        if (pts) addPoints(pts, "menara");
        o.textContent = "Meleset! Menara kamu " + stack + " hati → +" + pts + " 💗. Coba lagi!";
        renderHubBits();
        return;
      }
      stack++;
      center = heartCenter;
      widthPct = Math.max(10, widthPct - 1.5);
      const rowEl = el("div", "", "💗".repeat(Math.max(1, Math.round(widthPct / 9))));
      tower.appendChild(rowEl);
      o.textContent = "Pas! Menara: " + stack + " hati. Makin tinggi makin sempit — hati-hati.";
    });
  }

  function classifyPhoto(cap) {
    const s = (cap || "").toLowerCase();
    if (/sidang|s\.psi|gelar|sertifikat|wisuda/.test(s)) return "Hari sidang & kelulusan 🎓";
    if (/kucing|anak bulu/.test(s)) return "Sama anak bulu kita 🐱";
    if (/wingstop|kerja|seragam/.test(s)) return "Lagi kerja di Wingstop 🍗";
    if (/berdua|kita|bareng/.test(s)) return "Foto berdua kita 🤎";
    if (/braga|jalan|mall|kota/.test(s)) return "Lagi jalan-jalan 🌆";
    return "Santai di rumah 🏠";
  }
  function gameMozaik() {
    const c = gCard("🖼️ Foto Mozaik", "Foto Bebi ketutup 9 ubin. Ketuk ubinnya satu-satu buat ngebuka fotonya!");
    const wrap = el("div", "w4-mosaic");
    c.appendChild(wrap);
    const o = gOut(c, "Tekan tombolnya buat mulai mozaik baru.");
    gBtn(c, "Mozaik Baru 🖼️", function () {
      gamePlayed("mozaik");
      let photos = [];
      try { photos = (typeof PHOTOS !== "undefined") ? PHOTOS : []; } catch (e) {}
      if (!photos.length) { o.textContent = "Fotonya lagi nggak bisa dimuat. Coba lagi nanti ya."; return; }
      const p = pick(photos);
      wrap.innerHTML = '<img src="' + esc(p[0]) + '" alt="Foto mozaik Bebi" /><div class="tiles"></div>';
      const tiles = wrap.querySelector(".tiles");
      let left = 9;
      for (let i = 0; i < 9; i++) {
        const t = el("button", "tile", "💗"); t.type = "button";
        t.addEventListener("click", function () {
          if (t.classList.contains("off")) return;
          pop();
          t.classList.add("off"); left--;
          if (left <= 0) {
            addPoints(25, "mozaik"); S.day.mosaic += 1; save();
            o.textContent = "Kebuka semua! " + p[1] + " (+25 💗)";
            fxHearts(5); renderHubBits();
          } else o.textContent = "Ubin kebuka: " + (9 - left) + "/9.";
        });
        tiles.appendChild(t);
      }
      o.textContent = "Mozaik baru siap. Buka ubinnya!";
    });
  }

  function gameKuisFoto() {
    const c = gCard("📸 Kuis: Foto Ini Kapan?", "Lihat fotonya, tebak momennya. 5 ronde, tiap bener +6 poin!");
    const img = el("img");
    img.style.cssText = "width:100%;border-radius:12px;display:none";
    img.alt = "Foto buat kuis";
    c.appendChild(img);
    const o = gOut(c, "Tekan Mulai buat ronde pertama.");
    const row = el("div", "w4-row"); row.style.justifyContent = "center"; c.appendChild(row);
    let round = 0, score = 0, playing = false;
    function next() {
      let photos = [];
      try { photos = (typeof PHOTOS !== "undefined") ? PHOTOS : []; } catch (e) {}
      if (!photos.length) { o.textContent = "Foto nggak tersedia."; playing = false; return; }
      const p = pick(photos);
      const correct = classifyPhoto(p[1]);
      const all = ["Hari sidang & kelulusan 🎓", "Sama anak bulu kita 🐱", "Lagi kerja di Wingstop 🍗", "Foto berdua kita 🤎", "Lagi jalan-jalan 🌆", "Santai di rumah 🏠"];
      const opts = shuffleA([correct].concat(shuffleA(all.filter(x => x !== correct)).slice(0, 2)));
      img.src = p[0]; img.style.display = "block";
      o.textContent = "Ronde " + (round + 1) + "/5 — momen apa ini?";
      row.innerHTML = "";
      opts.forEach(function (op) {
        const b = el("button", "btn", esc(op)); b.type = "button";
        b.addEventListener("click", function () {
          pop();
          if (op === correct) { score++; o.textContent = "Bener! Itu " + correct + "."; }
          else o.textContent = "Kurang tepat — itu " + correct + ".";
          round++;
          setTimeout(function () {
            if (round >= 5) {
              playing = false;
              const pts = score * 6;
              if (pts) addPoints(pts, "kuisfoto");
              o.textContent = "Kuis selesai! Bener " + score + "/5 → +" + pts + " 💗.";
              img.style.display = "none"; row.innerHTML = "";
              renderHubBits();
            } else next();
          }, 900);
        });
        row.appendChild(b);
      });
    }
    gBtn(c, "Mulai ▶", function () { if (!playing) { playing = true; round = 0; score = 0; gamePlayed("kuisfoto"); next(); } });
  }

  function gameCerita() {
    const c = gCard("📖 Cerita Bubu & Dudu: Kencan di Braga", "Cerita interaktif — pilihanmu nentuin endingnya. Ada 3 ending, kumpulin semuanya!");
    const o = gOut(c, "Tekan Mulai Cerita.");
    const btns = el("div", "w4-story-btns"); c.appendChild(btns);
    const NODES = {
      start: { t: "Sore itu Bubu & Dudu jalan di Braga. Tiba-tiba perut Dudu bunyi. Bubu senyum: \"Kita ngapain dulu nih?\"", ch: [["Cari bakso legendaris 🍜", "bakso"], ["Foto-foto di spot lucu 📸", "foto"]] },
      bakso: { t: "Di warung bakso, tinggal satu mangkok terakhir! Penjualnya bilang: siapa cepat, dia dapat. Dudu manyun, Bubu mikir.", ch: [["Rebutan sportif 🏃", "rebut"], ["Berbagi satu mangkok berdua 🥣", "berbagi"]] },
      foto: { t: "Di spot foto, ada fotografer keliling nawarin foto instan. Harganya pas-pasan sama uang jajan terakhir mereka.", ch: [["Foto aja, momen nggak keulang 📸", "jadi"], ["Simpan uangnya buat jajan 🍡", "jajan"]] },
      rebut: { t: "Mereka lomba suit. Dudu kalah, tapi Bubu malah nyuapin bakso pertama ke Dudu. \"Menang kalah nggak penting, yang penting kamu kenyang.\"", ch: [["Lanjut jalan pulang 🌆", "endPiknik"]] },
      berbagi: { t: "Satu mangkok, dua sendok. Mangkoknya kecil, tapi rasanya jadi dua kali lipat. Pemilik warung sampai senyum lihat mereka.", ch: [["Lanjut jalan pulang 🌆", "endPiknik"]] },
      jadi: { t: "Foto instan jadi! Di foto itu, Dudu lagi ketawa dan Bubu lagi lihatin Dudu — bukan kamera. Foto itu sekarang dipajang di kamar mereka.", ch: [["Simpan sebagai kenangan 💗", "endFoto"]] },
      jajan: { t: "Mereka jajan es dan duduk di trotoar Braga, lihat lampu kota nyala satu-satu. Nggak ada foto, tapi Bubu bilang: \"Yang ini kusimpan di kepala.\"", ch: [["Pulang sambil gandengan 🤎", "endFoto"]] },
      endPiknik: { t: "🌇 ENDING 1 — Piknik Braga: Mereka pulang dengan perut kenyang dan hati penuh. Kadang kencan terbaik memang sesederhana bakso dan kamu.", end: "Piknik Braga 🌇" },
      endFoto: { t: "📸 ENDING 2 — Kenangan Braga: Hari itu nutup dengan satu pelajaran: yang bikin momen berharga bukan tempatnya, tapi siapa yang di sebelah.", end: "Kenangan Braga 📸" },
      endRahasia: { t: "💌 ENDING RAHASIA — Di jalan pulang, Dudu ngeluarin surat kecil dari saku: \"Aku nulis ini dari seminggu lalu.\" Isinya cuma tiga kata: tanen sama kamo. Bubu nangis bahagia.", end: "Surat Rahasia 💌" }
    };
    // ending ketiga: jalur berbagi/rebut punya peluang surat rahasia
    function show(id) {
      const n = NODES[id];
      o.textContent = n.t;
      btns.innerHTML = "";
      if (n.end) {
        if (!S.storyEndings.includes(n.end)) {
          S.storyEndings.push(n.end); save();
          addPoints(45, "cerita");
          o.textContent = n.t + "\n\n🏁 " + n.end + " terkumpul (" + S.storyEndings.length + "/3). +45 💗";
          fxConfetti(40);
        } else o.textContent = n.t + "\n\n🏁 Ending ini udah pernah kamu dapetin (" + S.storyEndings.length + "/3).";
        const b = el("button", "btn", "Baca Lagi Dari Awal 🔁"); b.type = "button";
        b.addEventListener("click", function () { pop(); show("start"); });
        btns.appendChild(b);
        renderHubBits();
        return;
      }
      (n.ch || []).forEach(function (pair) {
        const b = el("button", "btn", esc(pair[0])); b.type = "button";
        b.addEventListener("click", function () {
          pop();
          let dest = pair[1];
          if ((id === "rebut" || id === "berbagi") && Math.random() < 0.35) dest = "endRahasia";
          show(dest);
        });
        btns.appendChild(b);
      });
    }
    gBtn(c, "Mulai Cerita ▶", function () { gamePlayed("cerita"); show("start"); });
  }

  const BINGO_ITEMS = ["Dapat chat pagi dari Farhan", "Dipeluk (asli/virtual)", "Makan enak hari ini", "Ketawa gara-gara Farhan", "Dibilang cantik", "Foto selfie bagus", "Dengerin lagu kita", "Bobok nyenyak", "Dikasih semangat", "Ngobrol sama anak bulu", "Jalan-jalan berdua", "Dibeliin jajan", "Nonton bareng", "Dapet kabar baik", "Video call-an", "Dapet surat dari Farhan", "Masak/mam bareng", "Denger kata tanen", "Senyum-senyum sendiri", "Ditemenin pas capek", "Dapet kejutan kecil", "Buktiin bisa sesuatu", "Istirahat cukup", "Dibilang Bebi", "Hari tanpa drama"];
  function gameBingo() {
    const c = gCard("🎱 Bingo Cinta", "Tandai momen manis yang beneran kejadian. Satu garis lurus = +20 poin. Kartu ini kesimpan, lanjutin kapan aja.");
    const grid = el("div", "w4-bingo");
    c.appendChild(grid);
    const o = gOut(c, "Ketuk kotaknya kalau momennya kejadian hari ini.");
    function ensureCard() {
      if (!S.bingo.seed) {
        S.bingo.seed = todayKey();
        S.bingo.marks = [];
        S.bingo.items = shuffleA(BINGO_ITEMS).slice(0, 24);
        save();
      }
      if (!S.bingo.items) { S.bingo.items = shuffleA(BINGO_ITEMS).slice(0, 24); save(); }
    }
    function linesWon() {
      const m = new Set(S.bingo.marks);
      const lines = [];
      for (let r = 0; r < 5; r++) lines.push([0, 1, 2, 3, 4].map(cc => r * 5 + cc));
      for (let cc = 0; cc < 5; cc++) lines.push([0, 1, 2, 3, 4].map(r => r * 5 + cc));
      lines.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);
      return lines.filter(line => line.every(i => m.has(i) || i === 12));
    }
    function draw() {
      ensureCard();
      grid.innerHTML = "";
      const won = linesWon();
      const wonSet = new Set([].concat.apply([], won));
      for (let i = 0; i < 25; i++) {
        const b = document.createElement("button");
        b.type = "button";
        if (i === 12) { b.textContent = "💗 Farhan (gratis)"; b.className = "mark line"; b.disabled = true; }
        else {
          const itemIdx = i < 12 ? i : i - 1;
          b.textContent = S.bingo.items[itemIdx];
          if (S.bingo.marks.includes(i)) b.classList.add("mark");
          if (wonSet.has(i)) b.classList.add("line");
          b.addEventListener("click", function () {
            pop();
            gamePlayed("bingo");
            const before = linesWon().length;
            if (S.bingo.marks.includes(i)) S.bingo.marks = S.bingo.marks.filter(x => x !== i);
            else S.bingo.marks.push(i);
            save();
            const after = linesWon().length;
            if (after > before) { const pts = (after - before) * 20; addPoints(pts, "bingo"); o.textContent = "BINGO! Garis baru jadi! +" + pts + " 💗 🎉"; fxConfetti(40); }
            else o.textContent = "Tercatat. Garis bingo kamu: " + after + ".";
            draw(); renderHubBits();
          });
        }
        grid.appendChild(b);
      }
    }
    gBtn(c, "Kartu Baru 🔀", function () {
      S.bingo.seed = ""; S.bingo.marks = []; S.bingo.items = null; save();
      draw(); o.textContent = "Kartu baru dibagikan. Semoga momen manisnya banyak!";
    });
    draw();
  }

  function gameToD() {
    const c = gCard("💘 Truth or Dare (Versi Aman)", "Kartu truth & dare yang aman, manis, dan nggak aneh-aneh. Beres ngerjain dare = +10 poin.");
    const o = gOut(c, "Pilih Truth atau Dare ya, Bebi.");
    const TRUTH = [
      "Truth: momen apa bareng Farhan yang paling sering kamu putar ulang di kepala?",
      "Truth: hal kecil apa dari Farhan yang diam-diam paling kamu suka?",
      "Truth: kapan terakhir kamu senyum-senyum sendiri gara-gara chat?",
      "Truth: makanan apa yang paling pengen kamu makan bareng Farhan minggu ini?",
      "Truth: mimpi kencan paling ideal versi kamu itu kayak apa?",
      "Truth: lagu mana yang langsung ngingetin kamu ke Farhan?",
      "Truth: apa hal paling berani yang pernah kamu lakuin demi hubungan ini?",
      "Truth: pujian apa yang paling nempel di hati kamu sampai sekarang?",
      "Truth: kalau bisa ngulang satu hari bareng Farhan, hari apa?",
      "Truth: apa yang paling kamu kangenin pas kita lagi jauh?",
      "Truth: sifat kamu yang paling pengen Farhan tahu lebih dalam itu apa?",
      "Truth: ketakutan kecilmu soal masa depan, dan kenapa?"
    ];
    const DARE = [
      "Dare: kirim emoji 💗 ke Farhan sekarang juga.",
      "Dare: bilang \"tanen\" ke Farhan pakai voice note.",
      "Dare: foto selfie manyun, kirim ke Farhan.",
      "Dare: peluk Bebi-Bear di halaman ini 1x (tombol Kasih Mam juga boleh).",
      "Dare: tulis satu kalimat manis di Buku Tamu halaman ini.",
      "Dare: putar lagu kita dan dengerin sampai habis.",
      "Dare: minum air putih satu gelas. Iya, ini dare. Sehat itu romantis.",
      "Dare: senyum ke cermin 10 detik. Udah? Cantik.",
      "Dare: buka galeri, pilih 1 foto favorit, tatap 5 detik.",
      "Dare: ucapin \"cemangat\" buat diri sendiri, keras dikit.",
      "Dare: kirim stiker Bubu Dudu ke Farhan.",
      "Dare: tarik napas dalam 3x. Kamu aman, kamu disayang."
    ];
    gBtn(c, "Truth 💬", function () { gamePlayed("tod"); o.textContent = pick(TRUTH); });
    const dBtn = gBtn(c, "Dare 🎯", function () { gamePlayed("tod"); o.textContent = pick(DARE) + " (Kalau udah dikerjain, tekan tombol Udah di bawah.)"; doneBtn.style.display = ""; });
    const doneBtn = gBtn(c, "Udah Dikerjain ✔ (+10)", function () { addPoints(10, "tod"); o.textContent = "Mantap! +10 💗. Bebi emang paling bisa diandalkan."; doneBtn.style.display = "none"; renderHubBits(); });
    doneBtn.style.display = "none";
    void dBtn;
  }

  function gameMeterBebi() {
    const c = gCard("🌡️ Seberapa Bebi Hari Ini?", "Meter resmi harian: seberapa Bebi-kah kamu hari ini? Tetap sepanjang hari.");
    const stage = el("div", "w4-dice", "🍼");
    c.appendChild(stage);
    const o = gOut(c, "Tekan Ukur buat lihat hasil hari ini.");
    gBtn(c, "Ukur 📏", function () {
      gamePlayed("meter");
      if (S.bebiMeter.date !== todayKey()) {
        const rnd = seedRand("bebi" + todayKey());
        S.bebiMeter = { date: todayKey(), pct: 85 + Math.floor(rnd() * 16) };
        save();
      }
      const p = S.bebiMeter.pct;
      stage.textContent = p + "%";
      o.textContent = "Hari ini kamu " + p + "% Bebi. " + (p >= 98 ? "Level maksimal. Farhan harap berhati-hati, kegemasan kritis. 🚨" : p >= 92 ? "Sangat Bebi. Cemangat terus ya, Bebi." : "Bebi stabil. Tetap gemas, tetap kamu.");
      fxHearts(3);
    });
  }

  function gameRoulette() {
    const c = gCard("🎡 Roulette Panggilan Sayang", "Putar rodanya — hari ini Farhan manggil kamu apa?");
    const stage = el("div", "w4-dice", "💗");
    c.appendChild(stage);
    const o = gOut(c, "Tekan Putar.");
    const NAMES = [
      ["Bebi", "Panggilan resmi sehari-hari. Singkat, padat, punya kamu."],
      ["Mi Amor", "Yang artinya: cintaku. Dipakai pas lagi romantis-romantisnya."],
      ["Cayang", "Versi botil. Keluar pas lagi gemas-gemasnya."],
      ["Sayang", "Klasik. Nggak pernah gagal."],
      ["Cantikku", "Karena faktanya memang begitu."],
      ["Kesayangan", "Status resmi kamu di hati Farhan: kesayangan."],
      ["Manisku", "Manisnya nggak pakai gula tambahan."],
      ["Bebiku", "Pakai -ku, karena memang punya aku. 🤎"]
    ];
    let busy = false;
    gBtn(c, "Putar 🎡", function () {
      if (busy) return; busy = true;
      gamePlayed("roulette");
      let ticks = 0;
      const iv = setInterval(function () {
        stage.textContent = pick(NAMES)[0];
        if (++ticks > 10) {
          clearInterval(iv); busy = false;
          const n = pick(NAMES);
          stage.textContent = n[0];
          o.textContent = n[1];
          fxHearts(3);
        }
      }, 70);
    });
  }

  function gameKalender() {
    const c = gCard("📅 Kalender Tanen", "Tandai hari-hari spesial dan tulis catatan kecil. Catatan tersimpan di HP ini.");
    const head = el("div", "w4-row"); head.style.justifyContent = "space-between";
    c.appendChild(head);
    const grid = el("div", "w4-cal");
    c.appendChild(grid);
    const o = gOut(c, "Ketuk tanggalnya buat nulis catatan.");
    const editor = el("div");
    editor.innerHTML = '<div class="w4-row" style="margin-top:8px"><input type="text" id="w4CalInput" placeholder="Catatan buat tanggal ini…" style="flex:1;min-height:44px" /><button type="button" class="btn" id="w4CalSave">Simpan</button></div>';
    editor.style.display = "none";
    c.appendChild(editor);
    let view = new Date(); view.setDate(1);
    let selected = "";
    const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    function draw() {
      head.innerHTML = '<button type="button" class="btn" id="w4CalPrev">‹</button><b>' + MONTHS[view.getMonth()] + " " + view.getFullYear() + '</b><button type="button" class="btn" id="w4CalNext">›</button>';
      $("w4CalPrev").addEventListener("click", function () { pop(); view.setMonth(view.getMonth() - 1); draw(); });
      $("w4CalNext").addEventListener("click", function () { pop(); view.setMonth(view.getMonth() + 1); draw(); });
      grid.innerHTML = "";
      const y = view.getFullYear(), m = view.getMonth();
      const firstDay = new Date(y, m, 1).getDay();
      const days = new Date(y, m + 1, 0).getDate();
      for (let i = 0; i < firstDay; i++) { const d = el("button", "d dim", ""); d.type = "button"; d.disabled = true; grid.appendChild(d); }
      for (let dnum = 1; dnum <= days; dnum++) {
        const key = y + "-" + pad2(m + 1) + "-" + pad2(dnum);
        const b = el("button", "d" + (key === todayKey() ? " today" : "") + (S.kalender[key] ? " has" : ""), String(dnum));
        b.type = "button";
        b.addEventListener("click", function () {
          pop();
          gamePlayed("kalender");
          selected = key;
          editor.style.display = "";
          const inp = $("w4CalInput");
          inp.value = S.kalender[key] || "";
          o.textContent = "Tanggal " + dnum + " " + MONTHS[m] + " " + y + (S.kalender[key] ? " — catatan: " + S.kalender[key] : " — belum ada catatan.");
          inp.focus();
        });
        grid.appendChild(b);
      }
    }
    editor.querySelector("#w4CalSave").addEventListener("click", function () {
      pop();
      const v = $("w4CalInput").value.trim();
      if (!selected) return;
      if (v) { const isNew = !S.kalender[selected]; S.kalender[selected] = v; if (isNew) addPoints(5, "kalender"); o.textContent = "Catatan tersimpan. 💌"; }
      else { delete S.kalender[selected]; o.textContent = "Catatan dihapus."; }
      save(); draw(); renderHubBits();
    });
    draw();
  }

  /* ---------- pelacak generator (buat misi "baca kata manis") ---------- */
  function initGenTrack() {
    document.addEventListener("click", function (e) {
      try {
        const t = e.target;
        if (!t || !t.closest) return;
        const btn = t.closest("button");
        if (!btn) return;
        const sec = btn.closest("section");
        if (!sec) return;
        const h2 = sec.querySelector("h2");
        if (h2 && (h2.textContent.indexOf("Pabrik Kata") !== -1 || h2.textContent.indexOf("Taman Bermain") !== -1)) {
          S.day.genClicks += 1; save();
        }
      } catch (err) { /* diam */ }
    }, true);
  }

  /* ---------- init ---------- */
  function safe(name, fn) {
    try { fn(); } catch (e) { if (window.console && console.warn) console.warn("wave4 modul gagal:", name, e); }
  }
  function init() {
    safe("streak", initStreak);
    safe("hooks", initHooks);
    safe("senja", function () { if (S.themeSenja) applySenja(true); });
    safe("hero", initHero);
    hubRoot = $("w4Hub");
    safe("hub", renderHub);
    petRoot = $("w4Pet");
    safe("pet", renderPet);
    albumRoot = $("w4Album");
    safe("album", function () { renderAlbum(); initHiddenBears(); });
    gamesRoot = $("w4Games");
    if (gamesRoot) {
      safe("slot", gameSlot);
      safe("dadu", gameDadu);
      safe("ular", gameUlar);
      safe("sambung", gameSambung);
      safe("emoji", gameEmoji);
      safe("tts", gameTTS);
      safe("simon", gameSimon);
      safe("kupu", gameKupu);
      safe("menara", gameMenara);
      safe("mozaik", gameMozaik);
      safe("kuisfoto", gameKuisFoto);
      safe("cerita", gameCerita);
      safe("bingo", gameBingo);
      safe("tod", gameToD);
      safe("meter", gameMeterBebi);
      safe("roulette", gameRoulette);
      safe("kalender", gameKalender);
    }
    safe("gentrack", initGenTrack);
    window.W4 = { state: S, addPoints: addPoints, save: save, version: "wave4", features: FEATURES, gamePlayed: gamePlayed, addInbox: addInbox };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
