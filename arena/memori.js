/* ============================================================
   ARENA RAKSASA — Rak MEMORI (30 entri)
   IDs: mem-stiker-{10}, mem-besar-{4}, mem-foto-{5},
        mem-kata-{5}, mem-mod-{6}
   ============================================================ */
(function () {
  "use strict";
  const W5 = window.W5; if (!W5) return;

  function stickerFaces(api, moods, pairs) {
    let pool = [];
    moods.forEach(m => { pool = pool.concat(api.stickers(m, 60)); });
    pool = api.shuffle(pool.filter((v, i, a) => a.findIndex(x => x.s === v.s) === i)).slice(0, pairs);
    const items = [];
    pool.forEach(function (s, i) {
      const html = '<img src="' + s.s + '" alt="Stiker Bubu Dudu" loading="lazy" />';
      items.push({ key: "k" + i, html: html }, { key: "k" + i, html: html });
    });
    return items;
  }
  function photoFaces(api, cat, pairs) {
    const pool = api.shuffle(api.photos(cat, 80)).slice(0, pairs);
    const items = [];
    pool.forEach(function (p, i) {
      const html = '<img src="' + p[0] + '" alt="Foto Bebi" loading="lazy" />';
      items.push({ key: "p" + i, html: html }, { key: "p" + i, html: html });
    });
    return items;
  }

  const MOODS10 = ["sayang", "makan", "peluk", "tidur", "ketawa", "sedih", "kerja", "musik", "jalan", "hai"];
  MOODS10.forEach(function (m) {
    W5.impl("mem-stiker-" + m, function (stage, api) {
      W5.eng.memory(stage, api, { items: stickerFaces(api, [m], 6), cols: 4, ptsBase: 30 });
    });
  });

  W5.impl("mem-besar-campuran", function (stage, api) {
    W5.eng.memory(stage, api, { items: stickerFaces(api, [null], 8), cols: 4, ptsBase: 40 });
  });
  W5.impl("mem-besar-sayapel", function (stage, api) {
    W5.eng.memory(stage, api, { items: stickerFaces(api, ["sayang", "peluk"], 8), cols: 4, ptsBase: 40 });
  });
  W5.impl("mem-besar-mambob", function (stage, api) {
    W5.eng.memory(stage, api, { items: stickerFaces(api, ["makan", "tidur"], 8), cols: 4, ptsBase: 40 });
  });
  W5.impl("mem-besar-spesial", function (stage, api) {
    W5.eng.memory(stage, api, { items: stickerFaces(api, ["ultah", "nikah", "bunga"], 8), cols: 4, ptsBase: 40 });
  });

  ["jalan", "candid", "kerja", "berdua", "semua"].forEach(function (cat) {
    W5.impl("mem-foto-" + cat, function (stage, api) {
      W5.eng.memory(stage, api, { items: photoFaces(api, cat === "semua" ? null : cat, 6), cols: 4, ptsBase: 32 });
    });
  });

  function wordPairItems(api, pairs) {
    const items = [];
    pairs.forEach(function (pr, i) {
      items.push({ key: "w" + i, html: '<span class="w5-word">' + pr[0] + "</span>" });
      items.push({ key: "w" + i, html: '<span class="w5-word">' + pr[1] + "</span>" });
    });
    return items;
  }
  W5.impl("mem-kata-botil", function (stage, api) {
    const B = api.botil();
    const keys = api.shuffle(Object.keys(B)).slice(0, 6);
    W5.eng.memory(stage, api, { items: wordPairItems(api, keys.map(k => [k, B[k]])), cols: 4, ptsBase: 34 });
  });
  W5.impl("mem-kata-emoji", function (stage, api) {
    const pairs = [["sayang", "💗"], ["peluk", "🤗"], ["kangen", "🥺"], ["makan", "🍜"], ["tidur", "😴"], ["senyum", "😊"], ["bunga", "🌸"], ["kencan", "🎡"]];
    W5.eng.memory(stage, api, { items: wordPairItems(api, api.shuffle(pairs).slice(0, 6)), cols: 4, ptsBase: 30 });
  });
  W5.impl("mem-kata-panggilan", function (stage, api) {
    const pairs = [["Bebi", "💗"], ["Mi Amor", "🌹"], ["Bubu", "🐼"], ["Dudu", "🐻"], ["Yier", "一二"], ["Cayang", "🍼"]];
    W5.eng.memory(stage, api, { items: wordPairItems(api, pairs), cols: 4, ptsBase: 30 });
  });
  W5.impl("mem-kata-bubududu", function (stage, api) {
    const pairs = [["Bubu", "🐼"], ["Dudu", "🐻"], ["tutu", "🍼"], ["peyuk", "🤗"], ["bobok", "🌙"], ["mam", "🍜"]];
    W5.eng.memory(stage, api, { items: wordPairItems(api, pairs), cols: 4, ptsBase: 30 });
  });
  W5.impl("mem-kata-makanan", function (stage, api) {
    const pairs = [["bakso", "🍲"], ["es krim", "🍦"], ["boba", "🧋"], ["kopi", "☕"], ["ayam geprek", "🍗"], ["seblak", "🍜"], ["sate", "🍢"], ["martabak", "🥞"]];
    W5.eng.memory(stage, api, { items: wordPairItems(api, api.shuffle(pairs).slice(0, 6)), cols: 4, ptsBase: 30 });
  });

  W5.impl("mem-mod-kilat", function (stage, api) {
    W5.eng.memory(stage, api, { items: stickerFaces(api, [null], 6), cols: 4, timerSec: 60, ptsBase: 40 });
  });
  W5.impl("mem-mod-hemat", function (stage, api) {
    W5.eng.memory(stage, api, { items: photoFaces(api, "candid", 6), cols: 4, flipBudget: 26, ptsBase: 40 });
  });
  W5.impl("mem-mod-bom", function (stage, api) {
    W5.eng.memory(stage, api, {
      items: stickerFaces(api, ["sayang"], 6), cols: 4, ptsBase: 38,
      bombs: 2, bombHTML: '<span class="w5-bomb">💣</span>'
    });
  });
  W5.impl("mem-mod-rantai", function (stage, api) {
    W5.eng.memory(stage, api, { items: stickerFaces(api, ["ketawa", "hai"], 7), cols: 4, combo: true, ptsBase: 34 });
  });
  W5.impl("mem-mod-gelap", function (stage, api) {
    W5.eng.memory(stage, api, { items: stickerFaces(api, ["tidur", "malu"], 6), cols: 4, previewSec: 3, ptsBase: 38 });
  });
  W5.impl("mem-mod-raksasa", function (stage, api) {
    W5.eng.memory(stage, api, { items: stickerFaces(api, [null], 12), cols: 6, ptsBase: 55 });
  });
})();
