/* ============================================================
   ARENA RAKSASA — Rak KATA (30 entri)
   IDs: kata-gantung-{8}, kata-acak-{6}, kata-ketik-{6},
        kata-cari-{4}, kata-petunjuk-{3}, kata-sambung-{3}
   ============================================================ */
(function () {
  "use strict";
  const W5 = window.W5; if (!W5) return;

  const SETS = {
    botil: ["TANEN", "CEMANGAT", "TUTU", "PEYUK", "BOBOK", "MAACI", "CAYANG", "KAMO", "NDAK", "CANTI"],
    bubu: ["BUBU", "DUDU", "YIER", "PELUK", "BERUANG", "PANDA", "GEMAS", "STIKER", "MANJA", "LUCU"],
    makanan: ["BAKSO", "SEBLAK", "BOBA", "KOPI", "MARTABAK", "SATE", "CENDOL", "RENDANG", "GEPREK", "MIE"],
    tempat: ["BRAGA", "BANDUNG", "WINGSTOP", "CENGKARENG", "JAKARTA", "KAMPUS", "STASIUN", "PASAR"],
    panggilan: ["BEBI", "SAYANG", "CAYANG", "MANIS", "GEMAS", "CANTIK", "LUCU", "PIALA"],
    hewan: ["KUCING", "PANDA", "BERUANG", "KELINCI", "BEBEK", "AYAM", "KUPU"],
    benda: ["BUNGA", "HATI", "BINTANG", "BULAN", "PELANGI", "SURAT", "KADO", "LILIN"]
  };
  SETS.campuran = SETS.botil.concat(SETS.bubu, SETS.makanan, SETS.benda);
  const HINTS = {
    TANEN: "Bahasa botilnya kangen", CEMANGAT: "Bahasa botilnya semangat", TUTU: "Bahasa botilnya susu",
    PEYUK: "Bahasa botilnya peluk", BOBOK: "Bahasa botilnya tidur", MAACI: "Bahasa botilnya terima kasih",
    CAYANG: "Bahasa botilnya sayang", KAMO: "Bahasa botilnya kamu", NDAK: "Bahasa botilnya tidak", CANTI: "Bahasa botilnya cantik"
  };
  function hintFor(set, w) {
    if (HINTS[w]) return HINTS[w];
    const map = { bubu: "Dunia Bubu Dudu", makanan: "Bisa dimakan/diminum", tempat: "Sebuah tempat", panggilan: "Panggilan sayang", hewan: "Seekor hewan", benda: "Sebuah benda", botil: "Kata botil", campuran: "Kata campuran" };
    return map[set] || "Tebak hurufnya";
  }

  Object.keys(SETS).forEach(function (set) {
    W5.impl("kata-gantung-" + set, function (stage, api) {
      const words = api.shuffle(SETS[set]).slice(0, 3).map(w => ({ word: w, hint: hintFor(set, w) }));
      W5.eng.hangman(stage, api, { words: words, maxWrong: 6, ptsPer: 14 });
    });
    if (set !== "hewan" && set !== "panggilan") {
      W5.impl("kata-acak-" + set, function (stage, api) {
        const words = api.shuffle(SETS[set]).slice(0, 5).map(w => ({ word: w, hint: hintFor(set, w) }));
        W5.eng.unscramble(stage, api, { words: words, ptsPer: 9 });
      });
    }
  });

  function typingPlay(textsFn, label) {
    return function (stage, api) {
      W5.eng.typing(stage, api, { texts: textsFn(api), label: label });
    };
  }
  W5.impl("kata-ketik-botil", typingPlay(function (api) {
    const B = api.botil();
    return api.shuffle(Object.keys(B)).slice(0, 5).map(k => B[k]);
  }, "Ketik kata botil yang muncul, secepat dan setepat mungkin!"));
  W5.impl("kata-ketik-senyum", typingPlay(function (api) {
    return api.shuffle(api.words("senyum").filter(l => l.length <= 70)).slice(0, 3);
  }, "Ketik baris senyum ini persis ya!"));
  W5.impl("kata-ketik-pembuka", typingPlay(function (api) {
    return api.shuffle(api.words("pembukaChat").filter(l => l.length <= 70)).slice(0, 3);
  }, "Ketik pembuka chat ini persis ya!"));
  W5.impl("kata-ketik-pantunmini", typingPlay(function (api) {
    return api.shuffle(api.words("pantunMini").filter(l => l.length <= 70)).slice(0, 3);
  }, "Ketik pantun mini ini persis ya!"));
  W5.impl("kata-ketik-panggilan", typingPlay(function (api) {
    return api.shuffle(api.words("namaPanggilan").filter(l => l.length <= 60)).slice(0, 3);
  }, "Ketik panggilan sayang ini persis ya!"));
  W5.impl("kata-ketik-kalimat", typingPlay(function (api) {
    return ["aku tanen kamo", "bebi udah mam belom", "celamat bobok cayang", "maaci ya bebi", "pegi jalan ama kamo"];
  }, "Ketik kalimat botil ini persis ya!"));

  [["botil", SETS.botil.slice(0, 5)], ["bubu", ["BUBU", "DUDU", "PELUK", "TUTU", "GEMAS"]], ["makanan", ["BAKSO", "BOBA", "KOPI", "SATE", "MIE"]], ["tempat", ["BRAGA", "BANDUNG", "KAMPUS", "PASAR", "STASIUN"]]].forEach(function (pair) {
    W5.impl("kata-cari-" + pair[0], function (stage, api) {
      W5.eng.wordsearch(stage, api, { words: pair[1], size: 8, ptsPer: 9 });
    });
  });

  const PETUNJUK = {
    bubu: [
      ["Aku putih, bulat, telingaku hitam, pipiku pink. Aku siapa?", ["Bubu", "Dudu", "Kucing tetangga", "Boneka"], 0],
      ["Aku cokelat, sabar, dan selalu nempel sama yang putih. Aku siapa?", ["Dudu", "Bubu", "Beruang madu", "Teddy"], 0],
      ["Minuman favorit bayi beruang, botilnya tutu. Apa itu?", ["Susu", "Kopi", "Teh", "Jus"], 0],
      ["Kegiatan favorit Bubu & Dudu berdua, pakai lengan. Apa itu?", ["Pelukan", "Balapan", "Tidur siang", "Masak"], 0],
      ["Kalau Bubu ngantuk berat, dia bakal…?", ["Bobok", "Joget", "Masak bakso", "Lari pagi"], 0]
    ],
    botil: [
      ["\u201CBebi, aku tanen banget.\u201D — Tanen artinya?", ["Kangen", "Lapar", "Ngantuk", "Marah"], 0],
      ["\u201CUdah mam belom?\u201D — Mam artinya?", ["Makan", "Minum", "Tidur", "Pergi"], 0],
      ["\u201CCemangat ya sidangnya!\u201D — Cemangat artinya?", ["Semangat", "Selamat", "Semoga", "Senyum"], 0],
      ["\u201CMaaci ya udah nemenin.\u201D — Maaci artinya?", ["Terima kasih", "Maaf", "Permisi", "Sampai jumpa"], 0],
      ["\u201CPeyuk dulu dong.\u201D — Peyuk artinya?", ["Peluk", "Cium", "Senyum", "Duduk"], 0]
    ],
    kita: [
      ["Tempat foto pertama Farhan & Bebi, logonya ayam. Di mana?", ["Wingstop", "Braga", "Kampus", "Alfamart"], 0],
      ["Kota tempat jalan Braga berada?", ["Bandung", "Jakarta", "Bogor", "Semarang"], 0],
      ["Hewan peliharaan mereka yang matanya dua warna?", ["Kucing putih", "Anjing cokelat", "Burung beo", "Ikan koi"], 0],
      ["Gelar yang Bebi raih tahun ini?", ["S.Psi", "S.Kom", "S.E", "S.H"], 0],
      ["Tanggal yang jadi kode gerbang situs ini?", ["23 November", "14 Februari", "1 Januari", "25 Desember"], 0]
    ]
  };
  Object.keys(PETUNJUK).forEach(function (pack) {
    W5.impl("kata-petunjuk-" + pack, function (stage, api) {
      let idx = api.shuffle(PETUNJUK[pack].map((_, i) => i));
      W5.eng.quiz(stage, api, {
        rounds: 5, ptsPer: 6, bonus: 10,
        gen: function () {
          if (!idx.length) return null;
          const q = PETUNJUK[pack][idx.pop()];
          return { q: q[0], opts: q[1], ans: q[2] };
        }
      });
    });
  });

  function sambungPlay(pool, startWord, label) {
    return function (stage, api) {
      const out = api.out(label);
      let current = startWord, chain = 1, score = 0, over = false;
      const cur = api.el("div", "w5-dice2", current); stage.appendChild(cur);
      const row = api.el("div", "w5-optbox"); stage.appendChild(row);
      function renderOpts() {
        row.innerHTML = "";
        const last = current.slice(-1).toLowerCase();
        const good = pool.filter(w => w.toLowerCase().startsWith(last) && w !== current);
        if (!good.length) { end(); return; }
        const correct = api.pick(good);
        const wrongs = api.shuffle(pool.filter(w => w !== correct && !w.toLowerCase().startsWith(last))).slice(0, 2);
        api.shuffle([correct].concat(wrongs)).forEach(function (w) {
          const b = api.el("button", "btn w5-opt", w);
          b.type = "button";
          b.addEventListener("click", function () {
            if (over) return;
            api.pop();
            if (w === correct) {
              chain++; score += 7; current = w; cur.textContent = current;
              out.textContent = "Nyambung! Rantai " + chain + " kata. Lanjut dari huruf \u201C" + current.slice(-1).toUpperCase() + "\u201D. Skor " + score;
              if (chain >= 8) { end(); return; }
              renderOpts();
            } else {
              out.textContent = "\u201C" + w + "\u201D nggak mulai dari huruf \u201C" + last.toUpperCase() + "\u201D. Coba yang lain.";
            }
          });
          row.appendChild(b);
        });
      }
      function end() {
        if (over) return; over = true;
        api.award(score + (chain >= 8 ? 15 : 0));
        out.textContent = "Rantai berhenti di " + chain + " kata. Skor " + score + " 💗. Kita emang nyambung terus.";
        api.replayBtn(stage);
      }
      api.played();
      renderOpts();
    };
  }
  W5.impl("kata-sambung-bebas", sambungPlay(
    ["sayang", "gemas", "senyum", "manis", "surat", "taman", "nanti", "indah", "hati", "ikan", "nasi", "susu", "ular", "roti"],
    "sayang", "Sambung kata: pilih kata yang mulai dari huruf terakhir kata sebelumnya. Target rantai 8!"));
  W5.impl("kata-sambung-botil", sambungPlay(
    ["tanen", "num", "mam", "peyuk", "kamo", "tutu", "udah", "hali", "icu", "cuka", "atut", "cini", "cana", "aja"],
    "tanen", "Sambung kata BOTIL: pilih kata botil yang mulai dari huruf terakhir. Target rantai 8!"));
  W5.impl("kata-sambung-makanan", sambungPlay(
    ["bakso", "opor", "rendang", "geprek", "kopi", "ikan", "nasi", "sate", "eskrim", "mie", "ayam", "martabak", "kue", "empal"],
    "bakso", "Sambung kata MAKANAN: pilih makanan yang mulai dari huruf terakhir. Target rantai 8!"));
})();
