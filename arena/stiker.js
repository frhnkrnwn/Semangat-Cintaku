/* ============================================================
   ARENA RAKSASA — Rak STIKER (30 entri)
   IDs: stik-cari-{10}, stik-nyasar-{6}, stik-simon-{4},
        stik-pilah-{5}, stik-susun-{5}
   ============================================================ */
(function () {
  "use strict";
  const W5 = window.W5; if (!W5) return;

  function tilesFor(api, mood, goodN, totalN) {
    const tiles = [];
    api.stickers(mood, goodN).forEach(s => tiles.push({ html: '<img src="' + s.s + '" alt="Stiker" />', good: true }));
    api.stickers(null, 60).filter(s => !s.m.includes(mood)).slice(0, totalN - goodN).forEach(s => tiles.push({ html: '<img src="' + s.s + '" alt="Stiker" />', good: false }));
    return tiles;
  }

  ["sayang", "makan", "peluk", "tidur", "ketawa", "sedih", "kerja", "musik", "jalan", "hai"].forEach(function (m) {
    W5.impl("stik-cari-" + m, function (stage, api) {
      W5.eng.tapGrid(stage, api, {
        tiles: tilesFor(api, m, 5, 20), duration: 35, ptsPer: 5,
        label: "Cari dan ketuk 5 stiker mood \u201C" + m + "\u201D di antara stiker lain!"
      });
    });
  });

  function nyasar(api, mood, size, odds) {
    const tiles = [];
    const base = api.stickers(mood, size * size);
    base.slice(0, size * size - odds).forEach(s => tiles.push({ html: '<img src="' + s.s + '" alt="Stiker" />', good: false }));
    api.stickers(null, 60).filter(s => !s.m.includes(mood)).slice(0, odds).forEach(s => tiles.push({ html: '<img src="' + s.s + '" alt="Stiker" />', good: true }));
    return tiles;
  }
  W5.impl("stik-nyasar-3x3", function (stage, api) {
    W5.eng.tapGrid(stage, api, { tiles: nyasar(api, "sayang", 3, 1), duration: 0, ptsPer: 22, label: "Satu stiker di sini BUKAN mood sayang. Temukan yang nyasar!" });
  });
  W5.impl("stik-nyasar-4x4", function (stage, api) {
    W5.eng.tapGrid(stage, api, { tiles: nyasar(api, "makan", 4, 1), duration: 0, ptsPer: 24, label: "Satu stiker bukan mood makan. Yang mana?" });
  });
  W5.impl("stik-nyasar-5x5", function (stage, api) {
    W5.eng.tapGrid(stage, api, { tiles: nyasar(api, "tidur", 5, 1), duration: 0, ptsPer: 28, label: "25 stiker bobok, satu nyasar. Jeli-jeli!" });
  });
  W5.impl("stik-nyasar-ganda", function (stage, api) {
    W5.eng.tapGrid(stage, api, { tiles: nyasar(api, "ketawa", 4, 2), duration: 0, ptsPer: 16, label: "Ada DUA stiker nyasar di kerumunan ketawa ini!" });
  });
  W5.impl("stik-nyasar-campuran", function (stage, api) {
    W5.eng.tapGrid(stage, api, { tiles: nyasar(api, "peluk", 4, 1), duration: 45, ptsPer: 24, label: "Kerumunan stiker peluk — satu bukan peluk. Temukan dalam 45 detik!" });
  });
  W5.impl("stik-nyasar-kilat", function (stage, api) {
    const out = api.out("5 ronde kilat: ketuk stiker yang mood-nya beda sendiri!");
    let round = 0, score = 0;
    const box = api.el("div", "w5-nyasar-box"); stage.appendChild(box);
    function next() {
      if (round >= 5) {
        api.award(score);
        out.textContent = "Beres! Skor akhir " + score + " 💗. Mata elang versi gemas.";
        api.replayBtn(stage);
        return;
      }
      round++;
      const mood = api.pick(["sayang", "makan", "tidur", "kerja", "musik"]);
      box.innerHTML = "";
      const grid = api.el("div", "w5-tapgrid"); box.appendChild(grid);
      api.shuffle(nyasar(api, mood, 3, 1)).forEach(function (t) {
        const b = api.el("button", "w5-tile", t.html);
        b.type = "button";
        b.addEventListener("click", function () {
          api.pop();
          if (t.good) { score += 12; out.textContent = "Ronde " + round + ": BENAR! +12. Skor " + score; }
          else out.textContent = "Ronde " + round + ": itu masih mood " + mood + ". Skor " + score;
          next();
        });
        grid.appendChild(b);
      });
    }
    api.played();
    next();
  });

  function simonStickers(api, mood) {
    return api.stickers(mood, 4).map(s => '<img src="' + s.s + '" alt="Stiker" />');
  }
  W5.impl("stik-simon-sayang", function (stage, api) {
    W5.eng.simon(stage, api, { pads: simonStickers(api, "sayang"), ptsPer: 7, label: "Ikuti urutan kedipan stiker sayang!" });
  });
  W5.impl("stik-simon-makan", function (stage, api) {
    W5.eng.simon(stage, api, { pads: simonStickers(api, "makan"), ptsPer: 7, label: "Ikuti urutan kedipan stiker makan!" });
  });
  W5.impl("stik-simon-campuran", function (stage, api) {
    W5.eng.simon(stage, api, { pads: simonStickers(api, null), ptsPer: 7, label: "Ikuti urutan kedipan stiker campuran!" });
  });
  W5.impl("stik-simon-emoji", function (stage, api) {
    W5.eng.simon(stage, api, { pads: ["💗", "🌸", "🐻", "⭐"].map(e => "<span>" + e + "</span>"), ptsPer: 7, label: "Ikuti urutan kedipan emoji!" });
  });

  function pilahPlay(bins) {
    return function (stage, api) {
      const items = [];
      let guard = 0;
      while (items.length < 10 && guard++ < 30) {
        const s = api.pick(api.stickers(null, 80));
        const hits = bins.filter(b => s.m.includes(b));
        if (hits.length === 1) items.push({ html: '<img src="' + s.s + '" alt="Stiker" />', bin: bins.indexOf(hits[0]) });
      }
      W5.eng.sortBins(stage, api, { bins: bins, items: items, ptsPer: 4, label: "Stiker ini mood-nya apa? Ketuk keranjang yang benar!" });
    };
  }
  W5.impl("stik-pilah-dua1", pilahPlay(["sayang", "sedih"]));
  W5.impl("stik-pilah-dua2", pilahPlay(["makan", "tidur"]));
  W5.impl("stik-pilah-dua3", pilahPlay(["kerja", "main"]));
  W5.impl("stik-pilah-tiga", pilahPlay(["sayang", "peluk", "cium"]));
  W5.impl("stik-pilah-empat", pilahPlay(["makan", "tidur", "kerja", "musik"]));

  function susunPlay(n, source) {
    return function (stage, api) {
      let items;
      if (source === "emoji") items = api.shuffle(["💗", "🌸", "🐻", "⭐", "🍓", "🤎"]).slice(0, n).map(e => "<span>" + e + "</span>");
      else if (source === "sayang") items = api.stickers("sayang", n).map(s => '<img src="' + s.s + '" alt="Stiker" />');
      else items = api.stickers(null, n).map(s => '<img src="' + s.s + '" alt="Stiker" />');
      W5.eng.sequence(stage, api, { items: items, showMs: 3200, ptsPer: 7, label: "Hafalkan urutannya, lalu ketuk dengan urutan yang sama!" });
    };
  }
  W5.impl("stik-susun-4", susunPlay(4, "acak"));
  W5.impl("stik-susun-5", susunPlay(5, "acak"));
  W5.impl("stik-susun-6", susunPlay(6, "acak"));
  W5.impl("stik-susun-emoji", susunPlay(5, "emoji"));
  W5.impl("stik-susun-sayang", susunPlay(5, "sayang"));
})();
