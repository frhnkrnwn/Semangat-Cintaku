/* ============================================================
   ARENA RAKSASA — Rak REFLEKS (32 entri)
   IDs: ref-tangkap-{8}, ref-sasaran-{8}, ref-whack-{4},
        ref-timing-{5}, ref-balon-{4}, ref-reaksi-{3}
   ============================================================ */
(function () {
  "use strict";
  const W5 = window.W5; if (!W5) return;

  function imgItems(api, goodMood, badMood, goodN, badN) {
    const items = [];
    api.stickers(goodMood, goodN).forEach(s => items.push({ html: '<img src="' + s.s + '" alt="Stiker" />', good: true }));
    api.stickers(badMood, badN).forEach(s => items.push({ html: '<img src="' + s.s + '" alt="Stiker" />', good: false }));
    return items;
  }
  function emojiItems(good, bad, goodN, badN) {
    const items = [];
    for (let i = 0; i < goodN; i++) items.push({ html: '<span>' + good + "</span>", good: true });
    for (let i = 0; i < badN; i++) items.push({ html: '<span>' + bad + "</span>", good: false });
    return items;
  }

  W5.impl("ref-tangkap-hati", function (stage, api) {
    W5.eng.catchIt(stage, api, { items: emojiItems("💗", "🖤", 10, 5), duration: 30, ptsPer: 3, label: "Tangkap hati pinknya, hindari yang hitam!" });
  });
  W5.impl("ref-tangkap-bintang", function (stage, api) {
    W5.eng.catchIt(stage, api, { items: emojiItems("⭐", "☁️", 10, 5), duration: 30, ptsPer: 3, label: "Tangkap bintang, jangan klik awan!" });
  });
  W5.impl("ref-tangkap-sayang", function (stage, api) {
    W5.eng.catchIt(stage, api, { items: imgItems(api, "sayang", "sedih", 9, 5), duration: 30, ptsPer: 3, label: "Klik stiker sayang, hindari stiker sedih!" });
  });
  W5.impl("ref-tangkap-makan", function (stage, api) {
    W5.eng.catchIt(stage, api, { items: imgItems(api, "makan", "marah", 9, 5), duration: 30, ptsPer: 3, label: "Klik stiker makan, hindari yang marah!" });
  });
  W5.impl("ref-tangkap-bunga", function (stage, api) {
    W5.eng.catchIt(stage, api, { items: emojiItems("🌸", "🍂", 10, 5), duration: 30, ptsPer: 3, label: "Tangkap bunga sakura, hindari daun kering!" });
  });
  W5.impl("ref-tangkap-tutu", function (stage, api) {
    W5.eng.catchIt(stage, api, { items: emojiItems("🍼", "🧦", 10, 5), duration: 25, ptsPer: 3, label: "Tangkap botol tutu buat Bubu, hindari kaus kaki!" });
  });
  W5.impl("ref-tangkap-kupu", function (stage, api) {
    W5.eng.catchIt(stage, api, { items: emojiItems("🦋", "🐝", 10, 5), duration: 30, ptsPer: 3, label: "Tangkap kupu-kupu, jangan klik lebah!" });
  });
  W5.impl("ref-tangkap-foto", function (stage, api) {
    const items = [];
    api.photos(null, 8).forEach(p => items.push({ html: '<img src="' + p[0] + '" alt="Foto Bebi" />', good: true }));
    for (let i = 0; i < 5; i++) items.push({ html: "<span>💣</span>", good: false });
    W5.eng.catchIt(stage, api, { items: items, duration: 30, ptsPer: 3, label: "Klik foto Bebi yang jatuh, hindari bom!" });
  });

  ["sayang", "peluk", "cium", "ketawa", "makan", "tidur", "hai", "malu"].forEach(function (m) {
    W5.impl("ref-sasaran-" + m, function (stage, api) {
      const tiles = [];
      api.stickers(m, 6).forEach(s => tiles.push({ html: '<img src="' + s.s + '" alt="Stiker" />', good: true }));
      api.stickers(null, 30).filter(s => !s.m.includes(m)).slice(0, 14).forEach(s => tiles.push({ html: '<img src="' + s.s + '" alt="Stiker" />', good: false }));
      W5.eng.tapGrid(stage, api, { tiles: tiles, duration: 30, ptsPer: 4, label: "Ketuk SEMUA stiker mood \u201C" + m + "\u201D sebelum waktu habis!" });
    });
  });

  [["dudu", "🐻", "🐼"], ["bubu", "🐼", "🐻"], ["hati", "💗", "🖤"], ["tutu", "🍼", "🧦"]].forEach(function (t) {
    W5.impl("ref-whack-" + t[0], function (stage, api) {
      W5.eng.whack(stage, api, { target: "<span>" + t[1] + "</span>", decoy: "<span>" + t[2] + "</span>", duration: 30, ptsPer: 3, label: "Pukul yang " + t[1] + " pas nongol, jangan kena " + t[2] + "!" });
    });
  });

  W5.impl("ref-timing-sayang", function (stage, api) {
    W5.eng.timing(stage, api, { zones: [{ from: 0.38, to: 0.62, pts: 12, label: "Zona Sayang 💗" }], speed: 1400, tries: 5 });
  });
  W5.impl("ref-timing-peluk", function (stage, api) {
    W5.eng.timing(stage, api, { zones: [{ from: 0.44, to: 0.56, pts: 16, label: "Zona Peluk 🤗" }], speed: 1200, tries: 5 });
  });
  W5.impl("ref-timing-braga", function (stage, api) {
    W5.eng.timing(stage, api, { zones: [{ from: 0.46, to: 0.54, pts: 20, label: "Titik Braga 📸" }], speed: 900, tries: 5 });
  });
  W5.impl("ref-timing-kencan", function (stage, api) {
    W5.eng.timing(stage, api, { zones: [{ from: 0.15, to: 0.28, pts: 12, label: "Zona Mam 🍜" }, { from: 0.72, to: 0.85, pts: 12, label: "Zona Jalan 🎡" }], speed: 1100, tries: 6 });
  });
  W5.impl("ref-timing-tutu", function (stage, api) {
    W5.eng.timing(stage, api, { zones: [{ from: 0.485, to: 0.515, pts: 30, label: "Titik Tutu 🍼" }], speed: 800, tries: 5 });
  });

  W5.impl("ref-balon-hati", function (stage, api) {
    W5.eng.balloon(stage, api, { items: emojiItems("💗", "🖤", 9, 4), duration: 30, ptsPer: 3, label: "Letuskan balon hati pink!" });
  });
  W5.impl("ref-balon-kata", function (stage, api) {
    const B = api.botil();
    const items = [];
    api.shuffle(Object.values(B)).slice(0, 7).forEach(w => items.push({ html: '<span class="w5-word">' + w + "</span>", good: true }));
    api.shuffle(Object.keys(B)).slice(0, 5).forEach(w => items.push({ html: '<span class="w5-word">' + w + "</span>", good: false }));
    W5.eng.balloon(stage, api, { items: items, duration: 35, ptsPer: 4, label: "Letuskan balon yang isinya kata BOTIL aja!" });
  });
  W5.impl("ref-balon-stiker", function (stage, api) {
    W5.eng.balloon(stage, api, { items: imgItems(api, "ketawa", "marah", 9, 4), duration: 30, ptsPer: 3, label: "Letuskan balon stiker ketawa!" });
  });
  W5.impl("ref-balon-angka", function (stage, api) {
    const out = api.out("Letuskan balon angka dari 1 sampai 10 BERURUTAN ya!");
    const box = api.el("div", "w5-popbox"); stage.appendChild(box);
    let next = 1, score = 0, over = false;
    const nums = api.shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    nums.forEach(function (n) {
      const b = api.el("button", "w5-balloon", "🎈<b>" + n + "</b>");
      b.type = "button";
      b.style.left = (5 + Math.random() * 85) + "%";
      b.style.top = (5 + Math.random() * 75) + "%";
      b.addEventListener("click", function () {
        if (over) return;
        api.pop();
        if (n === next) {
          b.remove(); next++; score += 4;
          out.textContent = "Benar! Sekarang cari angka " + next + ". Skor: " + score;
          if (next > 10) { over = true; api.award(score + 10); out.textContent = "BERES 1-10 berurutan! +" + (score + 10) + " 💗. Urut dan rapi, kayak antrian di hati aku."; api.confetti(35); api.replayBtn(stage); }
        } else {
          score = Math.max(0, score - 3);
          out.textContent = "Ups, itu angka " + n + ". Yang dicari angka " + next + ". Skor: " + score;
        }
      });
      box.appendChild(b);
    });
    api.played();
  });

  W5.impl("ref-reaksi-hijau", function (stage, api) {
    const out = api.out("Tekan MULAI, tunggu kotaknya HIJAU, langsung ketuk secepatnya!");
    const box = api.el("button", "w5-react", "MULAI");
    box.type = "button"; stage.appendChild(box);
    let state = "idle", t0 = 0;
    box.addEventListener("click", function () {
      api.pop();
      if (state === "idle") {
        state = "wait"; box.textContent = "Tunggu hijau…"; box.classList.remove("go");
        api.timeout(function () {
          if (state !== "wait") return;
          state = "go"; t0 = Date.now(); box.textContent = "KETUK!"; box.classList.add("go");
        }, 900 + Math.random() * 2200);
      } else if (state === "wait") {
        state = "idle"; box.textContent = "KECEPETAN! Klik buat coba lagi"; box.classList.remove("go");
        out.textContent = "Belum hijau udah diklik. Sabar itu sebagian dari sayang. 😌";
      } else if (state === "go") {
        const ms = Date.now() - t0; state = "idle"; box.classList.remove("go"); box.textContent = "MULAI LAGI";
        const pts = ms < 250 ? 40 : ms < 350 ? 30 : ms < 500 ? 20 : 12;
        api.award(pts);
        out.textContent = "Reaksimu " + ms + " ms! +" + pts + " 💗. " + (ms < 300 ? "Secepat kilat, kayak aku jatuh cinta." : "Lumayan gesit!");
      }
    });
    api.played();
  });
  W5.impl("ref-reaksi-sabar", function (stage, api) {
    const out = api.out("Kotak bakal bilang \u201Cbelum…\u201D beberapa kali buat ngecoh. Ketuk HANYA pas \u201CSESKARANG!\u201D");
    const box = api.el("button", "w5-react", "MULAI");
    box.type = "button"; stage.appendChild(box);
    let state = "idle", t0 = 0, fakes = 0;
    box.addEventListener("click", function () {
      api.pop();
      if (state === "idle") {
        state = "wait"; fakes = 1 + Math.floor(Math.random() * 3);
        box.textContent = "belum…";
        const step = function () {
          if (state !== "wait") return;
          if (fakes > 0) { fakes--; box.textContent = "belum…"; api.timeout(step, 700 + Math.random() * 900); }
          else { state = "go"; t0 = Date.now(); box.textContent = "SEKARANG!"; box.classList.add("go"); }
        };
        api.timeout(step, 800);
      } else if (state === "wait") {
        state = "idle"; box.textContent = "MULAI LAGI"; out.textContent = "Kena tipu \u201Cbelum…\u201D ya? Tunggu yang SEKARANG beneran. 😏";
      } else if (state === "go") {
        const ms = Date.now() - t0; state = "idle"; box.classList.remove("go"); box.textContent = "MULAI LAGI";
        const pts = ms < 300 ? 45 : ms < 450 ? 32 : 20;
        api.award(pts);
        out.textContent = "Sabar + cepat: " + ms + " ms! +" + pts + " 💗";
      }
    });
    api.played();
  });
  W5.impl("ref-reaksi-bintang", function (stage, api) {
    W5.eng.timing(stage, api, { zones: [{ from: 0.45, to: 0.55, pts: 18, label: "Lingkaran Emas ⭐" }], speed: 1000, tries: 6, moving: "⭐" });
  });
})();
