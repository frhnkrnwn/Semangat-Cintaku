/* ============================================================
   ARENA RAKSASA — Rak KUIS (42 entri)
   IDs: kuis-mood-{14}, kuis-botil-{6}, kuis-baris-{8},
        kuis-caption-{5}, kuis-trivia-{3}, kuis-mod-{6}
   ============================================================ */
(function () {
  "use strict";
  const W5 = window.W5; if (!W5) return;
  const MOODS = ["sayang", "makan", "sedih", "hai", "peluk", "tidur", "kerja", "malu", "ketawa", "jalan", "musik", "main", "marah", "cium", "bunga", "nikah", "mandi", "hujan", "ultah", "pagi", "dingin", "sakit", "olahraga", "kaget"];
  const MOOD_ID = ["sayang", "makan", "sedih", "hai", "peluk", "tidur", "kerja", "malu", "ketawa", "jalan", "musik", "main", "marah", "cium"];

  function moodGen(targetMood) {
    return function (api) {
      const pool = api.stickers(targetMood, 40);
      if (!pool.length) return null;
      const s = api.pick(pool);
      const others = api.shuffle(MOODS.filter(m => m !== targetMood)).slice(0, 3);
      return {
        q: "Stiker Bubu Dudu ini lagi ngerasain apa?",
        img: s.s,
        opts: [targetMood].concat(others),
        ans: 0
      };
    };
  }
  MOOD_ID.forEach(function (m, i) {
    W5.impl("kuis-mood-" + m, function (stage, api) {
      W5.eng.quiz(stage, api, {
        rounds: 5 + (i % 4), ptsPer: 5, bonus: 10,
        gen: moodGen(m)
      });
    });
  });

  /* ---------- kuis botil ---------- */
  const BOTIL_GROUPS = {
    dasar: ["kangen", "semangat", "makan", "minum", "susu", "kamu", "tidak", "sayang", "tidur", "peluk"],
    perasaan: ["sayang", "sayangku", "kangen", "takut", "sakit", "sedih", "senang", "suka", "cium", "peluk", "lucu"],
    hari: ["makan", "minum", "susu", "tidur", "pergi", "hari", "sudah", "belum", "baru", "saja", "bisa", "masih", "ini", "itu", "sama", "sini", "sana"]
  };
  function botilGen(keys, dir) {
    return function (api) {
      const B = api.botil();
      const key = api.pick(keys.filter(k => B[k]));
      if (!key) return null;
      const others = api.shuffle(Object.keys(B).filter(k => k !== key)).slice(0, 3);
      if (dir === "keBiasa") {
        return { q: "Bahasa botilnya \u201C" + B[key] + "\u201D itu artinya apa?", opts: [key].concat(others), ans: 0 };
      }
      return { q: "Bahasa botilnya \u201C" + key + "\u201D apa?", opts: [B[key]].concat(others.map(k => B[k])), ans: 0 };
    };
  }
  W5.impl("kuis-botil-dasar", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 8, ptsPer: 5, bonus: 10, gen: botilGen(BOTIL_GROUPS.dasar, "keBotil") });
  });
  W5.impl("kuis-botil-balik", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 8, ptsPer: 5, bonus: 10, gen: botilGen(Object.keys(api.botil()), "keBiasa") });
  });
  W5.impl("kuis-botil-perasaan", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 8, ptsPer: 5, bonus: 10, gen: botilGen(BOTIL_GROUPS.perasaan, "keBotil") });
  });
  W5.impl("kuis-botil-hari", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 8, ptsPer: 5, bonus: 10, gen: botilGen(BOTIL_GROUPS.hari, "keBiasa") });
  });
  const SENTENCES = [
    ["Aku ___ kamu", "kangen", "Aku tanen kamo"],
    ["___ dulu ya, Bebi", "makan", "Mam dulu ya, Bebi"],
    ["Kamu sudah ___?", "tidur", "Kamo udah bobok?"],
    ["Aku ___ kamu banget", "sayang", "Aku cayang kamo banget"],
    ["___ susu dulu", "minum", "Num tutu dulu"],
    ["Jangan ___ ya", "takut", "Jangan atut ya"],
    ["Kamu ___ sekali", "cantik", "Kamo canti sekali"],
    ["Aku ___ dipeluk kamu", "suka", "Aku cuka dipeluk kamo"],
    ["___ pagi, Bebi", "selamat", "Celamat pagi, Bebi"],
    ["Kamu belum ___?", "makan", "Kamo belom mam?"]
  ];
  W5.impl("kuis-botil-kalimat", function (stage, api) {
    W5.eng.quiz(stage, api, {
      rounds: 6, ptsPer: 6, bonus: 12,
      gen: function () {
        const s = api.pick(SENTENCES);
        const others = api.shuffle(SENTENCES.filter(x => x !== s)).slice(0, 2).map(x => x[2]);
        return { q: "Kalimat \u201C" + s[0].replace("___", s[1]) + "\u201D versi botilnya gimana?", opts: [s[2]].concat(others), ans: 0 };
      }
    });
  });
  W5.impl("kuis-botil-kilat", function (stage, api) {
    W5.eng.quiz(stage, api, {
      rounds: 10, ptsPer: 5, bonus: 10, timePerQ: 6,
      gen: function () {
        const gens = [botilGen(Object.keys(api.botil()), "keBotil"), botilGen(Object.keys(api.botil()), "keBiasa")];
        return api.pick(gens)(api);
      }
    });
  });

  /* ---------- tebak lanjutan baris ---------- */
  function lineGen(cat) {
    return function (api) {
      const lines = api.words(cat).filter(l => l.length > 50);
      if (lines.length < 4) return null;
      const line = api.pick(lines);
      const cut = Math.floor(line.length * 0.5);
      const sp = line.lastIndexOf(" ", cut);
      const head = line.slice(0, sp), tail = line.slice(sp + 1);
      const others = api.shuffle(lines.filter(l => l !== line)).slice(0, 2).map(l => {
        const c2 = Math.floor(l.length * 0.5); const s2 = l.lastIndexOf(" ", c2); return l.slice(s2 + 1);
      });
      return { q: "Lengkapi kata manis ini: \u201C" + head + " …\u201D", opts: [tail].concat(others), ans: 0 };
    };
  }
  [["pujian", "pujian"], ["pantun", "pantun"], ["pickup", "pickup"], ["gombal", "gombal"], ["rinduKata", "rindu"], ["pelukKata", "peluk"], ["bobok", "bobok"], ["senyum", "senyum"]].forEach(function (pair) {
    W5.impl("kuis-baris-" + pair[1], function (stage, api) {
      W5.eng.quiz(stage, api, { rounds: 6, ptsPer: 5, bonus: 10, gen: lineGen(pair[0]) });
    });
  });

  /* ---------- kuis caption foto ---------- */
  function captionGen(cat) {
    return function (api) {
      const photos = cat === "semua" ? api.photos(null, 60) : api.photos(cat, 60);
      if (photos.length < 4) return null;
      const p = api.pick(photos);
      const others = api.shuffle(photos.filter(x => x !== p)).slice(0, 2).map(x => x[1].slice(0, 95));
      return { q: "Caption asli foto ini yang mana?", img: p[0], opts: [p[1].slice(0, 95)].concat(others), ans: 0 };
    };
  }
  ["jalan", "candid", "kerja", "berdua", "semua"].forEach(function (cat) {
    W5.impl("kuis-caption-" + cat, function (stage, api) {
      W5.eng.quiz(stage, api, { rounds: 6, ptsPer: 5, bonus: 10, gen: captionGen(cat) });
    });
  });

  /* ---------- trivia tangan-sendiri ---------- */
  const TRIVIA = {
    kita: [
      ["Tanggal jadian Farhan & Bebi?", ["23 November 2023", "21 November 2023", "14 Februari 2023", "1 Januari 2024"], 0],
      ["Kode gerbang situs ini (2311) diambil dari apa?", ["Tanggal jadian, format DDMM", "Nomor motor Farhan", "Tanggal lahir Bebi", "Angka hoki"], 0],
      ["Di mana foto pertama mereka (foto awal kenal)?", ["Wingstop", "Braga", "Kampus", "Stasiun"], 0],
      ["Bebi lulusan apa?", ["S.Psi Psikologi", "S.Kom Informatika", "S.E Ekonomi", "S.H Hukum"], 0],
      ["Universitas Bebi?", ["Universitas Mercu Buana", "Universitas Indonesia", "Binus", "Unpad"], 0],
      ["Kucing mereka warnanya apa?", ["Putih, matanya beda warna", "Oranye", "Hitam", "Abu-abu"], 0],
      ["Panggilan Farhan ke Bebi selain Mi Amor?", ["Bebi", "Sayangku", "Cintaku", "Manisku"], 0],
      ["Jalan terkenal di Bandung yang jadi foto favorit mereka?", ["Braga", "Asia Afrika", "Dago", "Cihampelas"], 0],
      ["Beruang putih di situs ini namanya?", ["Bubu", "Dudu", "Yier", "Poci"], 0],
      ["Beruang cokelat pasangannya Bubu?", ["Dudu / Yier", "Bubu", "Koko", "Momo"], 0]
    ],
    farhan: [
      ["Tim bola favorit Farhan?", ["Chelsea", "Arsenal", "Liverpool", "Man City"], 0],
      ["Motor Farhan?", ["Honda Beat oranye-hitam", "Vario putih", "NMAX abu", "Mio merah"], 0],
      ["Warna motor di STNK Farhan?", ["Oranye", "Hitam", "Putih", "Biru"], 0],
      ["Aplikasi launcher TV buatan Farhan?", ["SwadayaTV", "TVLauncher Pro", "RumahTV", "LayarKita"], 0],
      ["Farhan dulu kerja di mana selama 5 tahun?", ["Wingstop", "KFC", "McDonald's", "Pizza Hut"], 0],
      ["Domisili Farhan?", ["Cengkareng, Jakarta Barat", "Bandung", "Bekasi", "Depok"], 0],
      ["HP Farhan?", ["Xiaomi 14T", "Samsung A54", "iPhone 13", "POCO X5"], 0],
      ["Plat motor Farhan?", ["B 3966 BRM", "B 1234 ABC", "D 3966 BRM", "B 6969 BRM"], 0],
      ["Kontak penjualan resmi SwadayaTV?", ["WhatsApp 0822-5893-4843", "Telegram", "DM Instagram", "Email"], 0],
      ["Farhan manggil pacarnya dengan sebutan Spanyol yang artinya 'cintaku' — apa itu?", ["Mi Amor", "Mi Casa", "Mi Vida Loca", "Amigo"], 0]
    ],
    bubu: [
      ["Bubu itu hewan apa?", ["Beruang panda putih", "Kelinci putih", "Kucing putih", "Hamster"], 0],
      ["Warna Dudu?", ["Cokelat", "Putih", "Hitam", "Pink"], 0],
      ["Nama lain Dudu dalam bahasa Mandarin?", ["Yier (一二)", "Xiao Bai", "Pangpang", "Nuonuo"], 0],
      ["Yier (一二) artinya apa?", ["Satu dua", "Sayang", "Beruang kecil", "Peluk"], 0],
      ["Bubu manggil susu dengan kata apa di bahasa botil?", ["Tutu", "Cucu", "Num", "Mam"], 0],
      ["Kalau Bubu kangen, bahasa botilnya?", ["Tanen", "Cemangat", "Peyuk", "Bobok"], 0],
      ["Pasangan Bubu Dudu asalnya dari kartun negara mana?", ["Tiongkok", "Jepang", "Korea", "Thailand"], 0],
      ["Dudu biasanya gambarnya lagi apa sama Bubu?", ["Pelukan & nempel terus", "Berantem terus", "Jauhan", "Balapan"], 0],
      ["Di situs ini ada berapa stiker Bubu Dudu asli terkumpul?", ["1.633", "100", "500", "10.000"], 0],
      ["Bubu & Dudu paling sering berbagi apa?", ["Makanan & pelukan", "Rahasia negara", "Kunci motor", "Wifi tetangga"], 0]
    ]
  };
  function triviaGen(pack) {
    let idx = null;
    return function (api) {
      if (!idx) idx = api.shuffle(pack.map((_, i) => i));
      if (!idx.length) return null;
      const q = pack[idx.pop()];
      return { q: q[0], opts: q[1], ans: q[2] };
    };
  }
  W5.impl("kuis-trivia-kita", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 10, ptsPer: 5, bonus: 15, gen: triviaGen(TRIVIA.kita) });
  });
  W5.impl("kuis-trivia-farhan", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 10, ptsPer: 5, bonus: 15, gen: triviaGen(TRIVIA.farhan) });
  });
  W5.impl("kuis-trivia-bubu", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 10, ptsPer: 5, bonus: 15, gen: triviaGen(TRIVIA.bubu) });
  });

  /* ---------- kuis aturan khusus ---------- */
  function mixedGen(api) {
    const gens = [
      moodGen(api.pick(MOOD_ID)),
      botilGen(Object.keys(api.botil()), Math.random() < 0.5 ? "keBotil" : "keBiasa"),
      lineGen(api.pick(["pujian", "gombal", "senyum", "pickup"])),
      captionGen("semua")
    ];
    return api.pick(gens)(api);
  }
  W5.impl("kuis-mod-cepat60", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 99, ptsPer: 4, bonus: 0, totalTime: 60, gen: mixedGen });
  });
  W5.impl("kuis-mod-3nyawa", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 12, ptsPer: 5, bonus: 15, lives: 3, gen: mixedGen });
  });
  W5.impl("kuis-mod-terbalik", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 8, ptsPer: 6, bonus: 12, reverse: true, gen: mixedGen });
  });
  W5.impl("kuis-mod-maraton", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 20, ptsPer: 4, bonus: 25, gen: mixedGen });
  });
  W5.impl("kuis-mod-streak", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 10, ptsPer: 4, bonus: 10, streakBonus: true, gen: mixedGen });
  });
  W5.impl("kuis-mod-lawandudu", function (stage, api) {
    // Duel kuis: kamu vs Dudu (AI). 8 soal, Dudu jawab acak 55% benar.
    let round = 0, me = 0, ai = 0; const TOTAL = 8;
    const out = api.out("Kamu 0 — 0 Dudu. Soal pertama, mulai!");
    const box = api.el("div", "w5-qbox"); stage.appendChild(box);
    function next() {
      if (round >= TOTAL) {
        const win = me > ai;
        api.award(win ? 55 : (me === ai ? 35 : 18));
        out.textContent = win ? "MENANG lawan Dudu! " + me + "—" + ai + ". Dudu ngambek tapi tetap sayang. 🏆" :
          (me === ai ? "Seri " + me + "—" + ai + ". Dudu minta rematch kapan-kapan." : "Dudu menang " + ai + "—" + me + ". Balas di ronde berikutnya ya, Bebi.");
        if (win) api.confetti(45);
        api.replayBtn(stage);
        return;
      }
      round++;
      const g = mixedGen(api);
      if (!g) { next(); return; }
      box.innerHTML = "";
      const q = api.el("p", "w5-q", g.q); box.appendChild(q);
      if (g.img) { const im = api.el("img", "w5-qimg"); im.src = g.img; im.alt = "Gambar soal"; box.appendChild(im); }
      const order = api.shuffle(g.opts.map((_, i) => i));
      order.forEach(function (oi) {
        const b = api.el("button", "btn w5-opt", g.opts[oi]);
        b.type = "button";
        b.addEventListener("click", function () {
          api.pop();
          const ok = oi === g.ans;
          if (ok) me++;
          if (Math.random() < 0.55) ai++;
          out.textContent = "Kamu " + me + " — " + ai + " Dudu • Soal " + round + "/" + TOTAL + (ok ? " • Jawabanmu benar!" : " • Jawabanmu meleset.");
          box.innerHTML = "";
          api.timeout(next, 350);
        });
        box.appendChild(b);
      });
    }
    api.played();
    next();
  });
})();
