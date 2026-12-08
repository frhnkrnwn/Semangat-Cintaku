/* ============================================================
   ARENA RAKSASA — Rak FOTO (32 entri)
   IDs: foto-zoom-{4}, foto-blur-{4}, foto-puzzle-{4}+puzzle4-{2},
        foto-diff-{5}, foto-mozaik-{4}, foto-cermin-{3},
        foto-pasangan-{4}, foto-kategori-{2}
   ============================================================ */
(function () {
  "use strict";
  const W5 = window.W5; if (!W5) return;
  const CATS4 = ["jalan", "candid", "kerja", "berdua"];

  function capOpts(api, cat, p) {
    const photos = api.photos(cat, 60);
    const others = api.shuffle(photos.filter(x => x !== p)).slice(0, 2).map(x => x[1].slice(0, 95));
    return [p[1].slice(0, 95)].concat(others);
  }
  CATS4.forEach(function (cat) {
    W5.impl("foto-zoom-" + cat, function (stage, api) {
      W5.eng.quiz(stage, api, {
        rounds: 5, ptsPer: 6, bonus: 10, imgZoom: true,
        gen: function () {
          const p = api.pick(api.photos(cat, 60));
          return { q: "Foto ini makin jelas… caption aslinya yang mana?", img: p[0], opts: capOpts(api, cat, p), ans: 0 };
        }
      });
    });
    W5.impl("foto-blur-" + cat, function (stage, api) {
      W5.eng.quiz(stage, api, {
        rounds: 5, ptsPer: 6, bonus: 10, imgBlur: true,
        gen: function () {
          const p = api.pick(api.photos(cat, 60));
          return { q: "Foto buram ini caption aslinya yang mana?", img: p[0], opts: capOpts(api, cat, p), ans: 0 };
        }
      });
    });
  });

  function puzzlePlay(cat, n) {
    return function (stage, api) {
      const p = cat === "awal" ? api.photos(null, 1)[0] || ["foto/foto-awal.jpg", ""] : api.pick(api.photos(cat, 40));
      W5.eng.slidePuzzle(stage, api, { img: p[0], n: n, pts: n === 4 ? 55 : 40 });
    };
  }
  W5.impl("foto-puzzle-awal", puzzlePlay("awal", 3));
  W5.impl("foto-puzzle-jalan", puzzlePlay("jalan", 3));
  W5.impl("foto-puzzle-candid", puzzlePlay("candid", 3));
  W5.impl("foto-puzzle-berdua", puzzlePlay("berdua", 3));
  W5.impl("foto-puzzle4-jalan", puzzlePlay("jalan", 4));
  W5.impl("foto-puzzle4-candid", puzzlePlay("candid", 4));

  ["awal", "jalan", "candid", "kerja", "berdua"].forEach(function (cat) {
    W5.impl("foto-diff-" + cat, function (stage, api) {
      const p = cat === "awal" ? ["foto/foto-awal.jpg", ""] : api.pick(api.photos(cat, 40));
      const extras = api.stickers(null, 3).map(s => s.s);
      W5.eng.spotDiff(stage, api, { img: p[0], extras: extras, pts: 35 });
    });
  });

  function mosaicPlay(tiles, cat) {
    return function (stage, api) {
      const p = cat === "awal" ? ["foto/foto-awal.jpg", ""] : api.pick(api.photos(cat || null, 40));
      const out = api.out("Ketuk ubinnya satu-satu buat membuka foto. " + tiles + " ubin!");
      const wrap = api.el("div", "w5-mosaic"); wrap.style.setProperty("--cols", Math.sqrt(tiles));
      const img = api.el("img", "w5-mosaic-img"); img.src = p[0]; img.alt = "Foto Bebi"; wrap.appendChild(img);
      const grid = api.el("div", "w5-mosaic-grid"); wrap.appendChild(grid);
      stage.appendChild(wrap);
      let left = tiles;
      for (let i = 0; i < tiles; i++) {
        const t = api.el("button", "w5-mtile", "💗");
        t.type = "button";
        t.addEventListener("click", function () {
          if (t.classList.contains("open")) return;
          api.pop(); t.classList.add("open"); t.textContent = ""; left--;
          if (left === 0) {
            api.award(tiles >= 36 ? 40 : 28);
            out.textContent = "Foto kebuka semua! Captionnya: \u201C" + (p[1] || "Awal cerita kita 🤎") + "\u201D 💗";
            api.hearts(6);
            api.replayBtn(stage);
          } else if (left % 8 === 0) out.textContent = "Sisa " + left + " ubin lagi…";
        });
        grid.appendChild(t);
      }
      api.played();
    };
  }
  W5.impl("foto-mozaik-16", mosaicPlay(16, "candid"));
  W5.impl("foto-mozaik-25", mosaicPlay(25, "jalan"));
  W5.impl("foto-mozaik-36", mosaicPlay(36, null));
  W5.impl("foto-mozaik-awal", mosaicPlay(25, "awal"));

  ["jalan", "candid", "semua"].forEach(function (cat) {
    W5.impl("foto-cermin-" + cat, function (stage, api) {
      const out = api.out("Tiga versi foto yang sama. Ketuk yang ASLI (nggak dicerminkan, nggak diputar)!");
      const p = api.pick(api.photos(cat === "semua" ? null : cat, 40));
      const box = api.el("div", "w5-mirror-row"); stage.appendChild(box);
      const variants = [
        { t: "", ok: true },
        { t: "scaleX(-1)", ok: false },
        { t: "rotate(180deg)", ok: false }
      ];
      api.shuffle(variants).forEach(function (v) {
        const b = api.el("button", "w5-mirror");
        b.type = "button";
        const im = api.el("img"); im.src = p[0]; im.alt = "Foto versi"; im.style.transform = v.t;
        b.appendChild(im);
        b.addEventListener("click", function () {
          api.pop();
          if (v.ok) { api.award(22); out.textContent = "BENAR, itu yang asli! +22 💗. Matamu jeli banget."; api.hearts(5); }
          else { api.award(6); out.textContent = "Itu versi editan. Yang asli yang tampilannya normal. +6 💗 buat usahanya."; }
          box.querySelectorAll("button").forEach(x => x.disabled = true);
          api.replayBtn(stage);
        });
        box.appendChild(b);
      });
      api.played();
    });
  });

  CATS4.forEach(function (cat) {
    W5.impl("foto-pasangan-" + cat, function (stage, api) {
      const photos = api.shuffle(api.photos(cat, 40)).slice(0, 4);
      W5.eng.pairs(stage, api, {
        pairs: photos.map(p => ({ left: '<img src="' + p[0] + '" alt="Foto" />', right: p[1].slice(0, 80) })),
        ptsPer: 8, label: "Pasangkan foto dengan caption aslinya!"
      });
    });
  });

  function catGen(api) {
    const p = api.pick(api.photos(null, 80));
    const real = api.photoCat(p[0], p[1]);
    const others = api.shuffle(["jalan", "candid", "kerja", "berdua", "sidang", "kucing"].filter(c => c !== real)).slice(0, 3);
    return { q: "Foto ini masuk kategori apa di galeri?", img: p[0], opts: [real].concat(others), ans: 0 };
  }
  W5.impl("foto-kategori-standar", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 8, ptsPer: 5, bonus: 10, gen: catGen });
  });
  W5.impl("foto-kategori-kilat", function (stage, api) {
    W5.eng.quiz(stage, api, { rounds: 10, ptsPer: 5, bonus: 10, timePerQ: 8, gen: catGen });
  });
})();
