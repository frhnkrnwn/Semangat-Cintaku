/* ============================================================
   ARENA RAKSASA — Rak PAPAN (22 entri)
   IDs: papan-{10 tema}, papan-var-{8}, papan-duel-{4}
   ============================================================ */
(function () {
  "use strict";
  const W5 = window.W5; if (!W5) return;

  function qBotil(api) {
    const B = api.botil(); const k = api.pick(Object.keys(B));
    const others = api.shuffle(Object.keys(B).filter(x => x !== k)).slice(0, 2);
    return { q: "Botilnya \u201C" + k + "\u201D?", opts: [B[k]].concat(others.map(x => B[x])), ans: 0 };
  }
  const EMOJI_MOOD = [["😴", "tidur"], ["😊", "senang"], ["🥺", "kangen"], ["😋", "lapar"], ["😤", "marah"], ["🥰", "sayang"], ["😴💤", "ngantuk"], ["🤗", "peluk"]];
  function qMoodEmoji(api) {
    const p = api.pick(EMOJI_MOOD);
    const others = api.shuffle(EMOJI_MOOD.filter(x => x !== p)).slice(0, 2).map(x => x[1]);
    return { q: "Emoji " + p[0] + " ini mood-nya apa?", opts: [p[1]].concat(others), ans: 0 };
  }
  function qLine(cat) {
    return function (api) {
      const lines = api.words(cat).filter(l => l.length > 45);
      const line = api.pick(lines);
      const cut = Math.floor(line.length * 0.5), sp = line.lastIndexOf(" ", cut);
      const others = api.shuffle(lines.filter(l => l !== line)).slice(0, 2).map(l => { const c2 = Math.floor(l.length * 0.5); return l.slice(l.lastIndexOf(" ", c2) + 1); });
      return { q: "Lengkapi: \u201C" + line.slice(0, sp) + " …\u201D", opts: [line.slice(sp + 1)].concat(others), ans: 0 };
    };
  }
  function qFoto(api) {
    const p = api.pick(api.photos(null, 60));
    const cats = ["jalan", "candid", "kerja", "berdua", "sidang", "kucing"];
    const real = api.photoCat(p[0], p[1]);
    const others = api.shuffle(cats.filter(c => c !== real)).slice(0, 2);
    return { q: "Foto di petak ini masuk kategori apa?", img: p[0], opts: [real].concat(others), ans: 0 };
  }
  function qCampur(api) {
    return api.pick([qBotil, qMoodEmoji, qFoto, qLine("gombal")])(api);
  }

  const BOARDS = [
    ["braga", 30, qFoto, { 3: 12, 9: 19, 16: 24 }, { 27: 14, 22: 8 }],
    ["wingstop", 28, qBotil, { 4: 13, 11: 20 }, { 25: 10, 19: 6 }],
    ["sidang", 26, qLine("afirmasi"), { 2: 11, 8: 17 }, { 23: 9, 18: 5 }],
    ["pantai", 30, qMoodEmoji, { 5: 14, 12: 21 }, { 28: 13, 20: 7 }],
    ["pasarmalam", 32, qLine("menuMam"), { 3: 13, 10: 22, 18: 27 }, { 29: 15, 24: 9 }],
    ["kebun", 24, qMoodEmoji, { 2: 10, 7: 15 }, { 21: 8, 16: 4 }],
    ["salju", 28, qBotil, { 4: 12, 13: 20 }, { 26: 11, 17: 6 }],
    ["antariksa", 34, qCampur, { 3: 14, 11: 23, 19: 29 }, { 31: 16, 25: 10 }],
    ["rumahbubu", 24, qLine("pelukKata"), { 2: 9, 8: 16 }, { 22: 7, 15: 3 }],
    ["kotakucing", 26, qFoto, { 3: 11, 9: 18 }, { 24: 12, 18: 5 }]
  ];
  BOARDS.forEach(function (b) {
    W5.impl("papan-" + b[0], function (stage, api) {
      W5.eng.race(stage, api, { len: b[1], gen: b[2], ladders: b[3], snakes: b[4], qEvery: 4 });
    });
  });

  W5.impl("papan-var-daduganda", function (stage, api) {
    W5.eng.race(stage, api, { len: 30, gen: qCampur, ladders: { 4: 13 }, snakes: { 26: 9 }, qEvery: 4, dice: 2 });
  });
  W5.impl("papan-var-kartu", function (stage, api) {
    W5.eng.race(stage, api, { len: 26, gen: qCampur, ladders: {}, snakes: { 23: 8 }, qEvery: 5, stepCards: true });
  });
  W5.impl("papan-var-mundur", function (stage, api) {
    W5.eng.race(stage, api, { len: 30, gen: qCampur, ladders: {}, snakes: {}, qEvery: 4, reverse: true });
  });
  W5.impl("papan-var-kooperatif", function (stage, api) {
    W5.eng.race(stage, api, { len: 24, gen: qCampur, ladders: { 3: 11 }, snakes: { 20: 7 }, qEvery: 3, coop: true, budget: 18 });
  });
  W5.impl("papan-var-banjir", function (stage, api) {
    W5.eng.race(stage, api, { len: 30, gen: qCampur, ladders: { 5: 14 }, snakes: { 27: 10 }, qEvery: 4, flood: true });
  });
  W5.impl("papan-var-pendek", function (stage, api) {
    W5.eng.race(stage, api, { len: 15, gen: qCampur, ladders: { 2: 8 }, snakes: { 13: 5 }, qEvery: 3 });
  });
  W5.impl("papan-var-panjang", function (stage, api) {
    W5.eng.race(stage, api, { len: 40, gen: qCampur, ladders: { 4: 15, 12: 24, 21: 33 }, snakes: { 37: 18, 30: 11 }, qEvery: 4 });
  });
  W5.impl("papan-var-waktu", function (stage, api) {
    W5.eng.race(stage, api, { len: 34, gen: qCampur, ladders: { 4: 13 }, snakes: { 28: 9 }, qEvery: 4, budget: 14 });
  });

  /* ---------- duel papan ---------- */
  W5.impl("papan-duel-ttt4", function (stage, api) {
    const out = api.out("Kamu ❌, Dudu ⭕. Bikin 4 sejajar di papan 4x4 buat menang!");
    const grid = api.el("div", "w5-ttt4"); stage.appendChild(grid);
    let board = Array(16).fill(""), over = false;
    const LINES = [];
    for (let r = 0; r < 4; r++) LINES.push([r * 4, r * 4 + 1, r * 4 + 2, r * 4 + 3]);
    for (let c = 0; c < 4; c++) LINES.push([c, c + 4, c + 8, c + 12]);
    LINES.push([0, 5, 10, 15], [3, 6, 9, 12]);
    function winner(b) { for (const L of LINES) { if (b[L[0]] && L.every(i => b[i] === b[L[0]])) return b[L[0]]; } return null; }
    function render() {
      grid.innerHTML = "";
      board.forEach(function (v, i) {
        const c = api.el("button", "w5-cell", v || "·");
        c.type = "button";
        c.addEventListener("click", function () {
          if (over || board[i]) return;
          api.pop(); board[i] = "❌";
          if (check()) return;
          const empty = board.map((x, j) => x ? null : j).filter(x => x !== null);
          if (!empty.length) { over = true; out.textContent = "Papan penuh, seri!"; api.award(20); api.replayBtn(stage); return; }
          // AI: menang > blok > acak
          let move = null;
          for (const cand of empty) { const t = board.slice(); t[cand] = "⭕"; if (winner(t) === "⭕") { move = cand; break; } }
          if (move === null) for (const cand of empty) { const t = board.slice(); t[cand] = "❌"; if (winner(t) === "❌") { move = cand; break; } }
          if (move === null) move = api.pick(empty);
          board[move] = "⭕";
          check(); render();
        });
        grid.appendChild(c);
      });
    }
    function check() {
      const w = winner(board);
      if (w) {
        over = true; render();
        if (w === "❌") { api.award(45); out.textContent = "MENANG 4 sejajar! +45 💗. Dudu sampai geleng-geleng."; api.confetti(40); }
        else { api.award(12); out.textContent = "Dudu yang menang kali ini. +12 💗 buat semangatnya. Rematch?"; }
        api.replayBtn(stage);
        return true;
      }
      return false;
    }
    api.played(); render();
  });

  W5.impl("papan-duel-empat", function (stage, api) {
    const out = api.out("Jatuhkan kepingmu 🔴 dari kolom atas. 4 sejajar menang. Dudu main 🟡.");
    const grid = api.el("div", "w5-c4"); stage.appendChild(grid);
    const COLS = 5, ROWS = 5;
    let board = Array(COLS * ROWS).fill(""), over = false;
    function idx(c, r) { return r * COLS + c; }
    function winner(b) {
      const dirs = [[1, 0], [0, 1], [1, 1], [1, -1]];
      for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) {
        const v = b[idx(c, r)]; if (!v) continue;
        for (const d of dirs) {
          let ok = true;
          for (let k = 1; k < 4; k++) { const cc = c + d[0] * k, rr = r + d[1] * k; if (cc < 0 || cc >= COLS || rr < 0 || rr >= ROWS || b[idx(cc, rr)] !== v) { ok = false; break; } }
          if (ok) return v;
        }
      }
      return null;
    }
    function drop(col, who) {
      for (let r = ROWS - 1; r >= 0; r--) if (!board[idx(col, r)]) { board[idx(col, r)] = who; return true; }
      return false;
    }
    function render() {
      grid.innerHTML = "";
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const cell = api.el("button", "w5-c4cell", board[idx(c, r)] || "·");
        cell.type = "button";
        cell.addEventListener("click", function () {
          if (over) return;
          api.pop();
          if (!drop(c, "🔴")) return;
          if (finish()) { render(); return; }
          const openCols = []; for (let cc = 0; cc < COLS; cc++) if (!board[idx(cc, 0)]) openCols.push(cc);
          if (!openCols.length) { over = true; out.textContent = "Papan penuh, seri!"; api.award(20); render(); api.replayBtn(stage); return; }
          drop(api.pick(openCols), "🟡");
          finish(); render();
        });
        grid.appendChild(cell);
      }
    }
    function finish() {
      const w = winner(board);
      if (!w) return false;
      over = true;
      if (w === "🔴") { api.award(45); out.textContent = "MENANG Empat Sejajar! +45 💗 🎉"; api.confetti(40); }
      else { api.award(12); out.textContent = "Dudu menang. +12 💗. Coba lagi ya."; }
      api.replayBtn(stage);
      return true;
    }
    api.played(); render();
  });

  W5.impl("papan-duel-dadupro", function (stage, api) {
    const out = api.out("Best of 5: angka dadu lebih besar menang ronde. Kamu punya 1 token lempar ulang.");
    const stageBox = api.el("div", "w5-dice2", "🎲 vs 🎲"); stage.appendChild(stageBox);
    let me = 0, ai = 0, round = 0, reroll = 1, myRoll = 0, busy = false;
    const btnRow = api.el("div", "btn-row"); stage.appendChild(btnRow);
    const rollBtn = api.el("button", "btn", "Lempar Dadu 🎲"); rollBtn.type = "button"; btnRow.appendChild(rollBtn);
    const reBtn = api.el("button", "btn btn-ghost", "Lempar Ulang (1x)"); reBtn.type = "button"; btnRow.appendChild(reBtn);
    function settle() {
      const aiRoll = 1 + Math.floor(Math.random() * 6);
      stageBox.textContent = "🎲 " + myRoll + " vs " + aiRoll + " 🎲";
      if (myRoll > aiRoll) me++; else if (aiRoll > myRoll) ai++;
      round++;
      out.textContent = "Ronde " + round + "/5 — Kamu " + me + " : " + ai + " Dudu.";
      busy = false;
      if (round >= 5 || me >= 3 || ai >= 3) {
        const win = me > ai;
        api.award(win ? 45 : 15);
        out.textContent = win ? "MENANG duel dadu " + me + "—" + ai + "! +45 💗 🏆" : "Dudu menang " + ai + "—" + me + ". +15 💗. Dikit lagi!";
        if (win) api.confetti(40);
        rollBtn.disabled = true; reBtn.disabled = true;
        api.replayBtn(stage);
      }
    }
    rollBtn.addEventListener("click", function () {
      if (busy || round >= 5) return;
      api.pop(); busy = true;
      myRoll = 1 + Math.floor(Math.random() * 6);
      stageBox.textContent = "🎲 " + myRoll + " vs …";
      api.timeout(settle, 500);
    });
    reBtn.addEventListener("click", function () {
      if (!reroll || !myRoll || round >= 5) return;
      api.pop(); reroll--; reBtn.disabled = true;
      myRoll = 1 + Math.floor(Math.random() * 6);
      stageBox.textContent = "🎲 " + myRoll + " (lempar ulang)";
    });
    api.played();
  });

  W5.impl("papan-duel-koin", function (stage, api) {
    const out = api.out("Tiap lemparan, tebak: Kepala 💗 atau Ekor 🐻? Duluan ngumpulin 6 tebakan benar menang. Dudu nebak sebaliknya.");
    let me = 0, ai = 0, over = false;
    const stageBox = api.el("div", "w5-dice2", "🪙"); stage.appendChild(stageBox);
    const row = api.el("div", "btn-row"); stage.appendChild(row);
    [["Kepala 💗", "K"], ["Ekor 🐻", "E"]].forEach(function (opt) {
      const b = api.el("button", "btn", opt[0]); b.type = "button";
      b.addEventListener("click", function () {
        if (over) return;
        api.pop();
        const flip = Math.random() < 0.5 ? "K" : "E";
        stageBox.textContent = flip === "K" ? "💗" : "🐻";
        if (flip === opt[1]) me++; else ai++;
        out.textContent = "Keluar " + (flip === "K" ? "Kepala 💗" : "Ekor 🐻") + " — Kamu " + me + " : " + ai + " Dudu (target 6).";
        if (me >= 6 || ai >= 6) {
          over = true;
          const win = me > ai;
          api.award(win ? 40 : 15);
          out.textContent = win ? "MENANG balapan koin! +40 💗. Feeling kamu tajam!" : "Dudu duluan sampai 6. +15 💗.";
          if (win) api.confetti(35);
          api.replayBtn(stage);
        }
      });
      row.appendChild(b);
    });
    api.played();
  });
})();
