/* ============================================================
   SEMANGAT-CINTAKU — GELOMBANG 5: ARENA RAKSASA
   Hub + mesin permainan bersama + registry 240 entri.
   Modul per-rak dimuat on-demand dari arena/<rak>.js.
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- util ---------------- */
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffleA(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function todayKey() { const d = new Date(); return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()); }
  function seedRand(s) {
    let h = 1779033703;
    for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return function () { h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  }
  function fxHearts(n) { try { if (typeof burstHearts === "function") burstHearts(n || 6); } catch (e) {} }
  function fxConfetti(n) { try { if (typeof spawnConfetti === "function") spawnConfetti(n || 40); } catch (e) {} }
  function fxPop() { try { if (typeof popSound === "function") popSound(); } catch (e) {} }

  /* ---------------- data helpers ---------------- */
  function stickersBy(mood, n) {
    try {
      let pool = (typeof FULL_POOL !== "undefined" ? FULL_POOL : []).slice();
      if (mood) pool = pool.filter(s => s.m && s.m.includes(mood));
      return shuffleA(pool).slice(0, n || 20);
    } catch (e) { return []; }
  }
  function photosBy(cat, n) {
    try {
      let pool = (typeof CONFIG !== "undefined" ? CONFIG.PHOTOS : []).slice();
      if (cat && typeof photoCategory === "function") pool = pool.filter(p => photoCategory(p[0], p[1]) === cat);
      return shuffleA(pool).slice(0, n || 20);
    } catch (e) { return []; }
  }

  /* ---------------- registry ---------------- */
  const SHELVES = [
    ["kuis", "🧠 Kuis"], ["memori", "🃏 Memori"], ["refleks", "⚡ Refleks"], ["papan", "🎲 Papan"],
    ["foto", "📸 Foto"], ["stiker", "🧸 Stiker"], ["kata", "🔤 Kata"], ["berdua", "💑 Berdua"]
  ];
  const REG = [];
  function R(id, shelf, e, name, desc) { REG.push({ id: id, shelf: shelf, e: e, name: name, desc: desc }); }

  const MOOD_LBL = { sayang: "Sayang", makan: "Makan", sedih: "Sedih", hai: "Hai", peluk: "Peluk", tidur: "Tidur", kerja: "Kerja", malu: "Malu", ketawa: "Ketawa", jalan: "Jalan", musik: "Musik", main: "Main", marah: "Marah", cium: "Cium" };
  Object.keys(MOOD_LBL).forEach(m => R("kuis-mood-" + m, "kuis", "🧠", "Tebak Mood: " + MOOD_LBL[m], "Lihat stikernya, tebak mood-nya. Semua stikernya lagi " + m + "!"));
  R("kuis-botil-dasar", "kuis", "🍼", "Kuis Botil Dasar", "Terjemahkan kata-kata botil resmi Farhan.");
  R("kuis-botil-balik", "kuis", "🍼", "Kuis Botil Kebalik", "Dari botil ke bahasa biasa. Bisa?");
  R("kuis-botil-perasaan", "kuis", "💗", "Kuis Botil Perasaan", "Kata botil seputar rasa: sayang, kangen, takut…");
  R("kuis-botil-hari", "kuis", "🌞", "Kuis Botil Sehari-hari", "Kata botil buat kegiatan harian.");
  R("kuis-botil-kalimat", "kuis", "💬", "Kuis Kalimat Botil", "Satu kalimat penuh diterjemahkan ke botil.");
  R("kuis-botil-kilat", "kuis", "⏱️", "Kuis Botil Kilat", "6 detik per soal. Jangan mikir lama-lama!");
  [["pujian", "Pujian"], ["pantun", "Pantun"], ["pickup", "Pickup"], ["gombal", "Gombal"], ["rindu", "Rindu"], ["peluk", "Peluk"], ["bobok", "Bobok"], ["senyum", "Senyum"]].forEach(p =>
    R("kuis-baris-" + p[0], "kuis", "✍️", "Lengkapi Baris: " + p[1], "Tebak sambungan baris kata manis kategori " + p[1].toLowerCase() + "."));
  [["jalan", "Jalan-jalan"], ["candid", "Candid"], ["kerja", "Kerja"], ["berdua", "Berdua"], ["semua", "Semua Foto"]].forEach(p =>
    R("kuis-caption-" + p[0], "kuis", "📸", "Kuis Caption: " + p[1], "Foto " + p[1].toLowerCase() + " ini caption aslinya yang mana?"));
  R("kuis-trivia-kita", "kuis", "💑", "Trivia: Kita Banget", "10 soal tentang Farhan & Bebi. Wajib hafal!");
  R("kuis-trivia-farhan", "kuis", "🧢", "Trivia: Farhan Facts", "Seberapa kenal kamu sama Farhan?");
  R("kuis-trivia-bubu", "kuis", "🐼", "Trivia: Bubu Dudu", "Fakta-fakta dunia Bubu & Dudu.");
  R("kuis-mod-cepat60", "kuis", "🚀", "Kuis Cepat 60 Detik", "Jawab sebanyak-banyaknya dalam 60 detik!");
  R("kuis-mod-3nyawa", "kuis", "❤️", "Kuis 3 Nyawa", "12 soal campuran, salah 3 kali selesai.");
  R("kuis-mod-terbalik", "kuis", "🙃", "Kuis Terbalik", "Pilih jawaban yang SALAH. Otak jangan auto-pilot!");
  R("kuis-mod-maraton", "kuis", "🏃", "Kuis Maraton 20 Soal", "20 soal campuran tanpa henti.");
  R("kuis-mod-streak", "kuis", "🔥", "Kuis Streak Api", "Jawaban benar beruntun = poin makin besar!");
  R("kuis-mod-lawandudu", "kuis", "🥊", "Duel Kuis vs Dudu", "8 soal, kamu lawan Dudu. Siapa lebih pintar?");

  ["sayang", "makan", "peluk", "tidur", "ketawa", "sedih", "kerja", "musik", "jalan", "hai"].forEach(m =>
    R("mem-stiker-" + m, "memori", "🃏", "Memori Stiker: " + MOOD_LBL[m], "Pasangkan stiker mood " + m + " yang sama."));
  R("mem-besar-campuran", "memori", "🧩", "Memori Besar: Campuran", "8 pasang stiker acak dari gudang raksasa.");
  R("mem-besar-sayapel", "memori", "💗", "Memori Besar: Sayang & Peluk", "8 pasang stiker sayang dan peluk.");
  R("mem-besar-mambob", "memori", "🍜", "Memori Besar: Mam & Bobok", "8 pasang stiker makan dan tidur.");
  R("mem-besar-spesial", "memori", "🎂", "Memori Besar: Hari Spesial", "8 pasang stiker ultah, nikah, dan bunga.");
  [["jalan", "Jalan-jalan"], ["candid", "Candid"], ["kerja", "Kerja"], ["berdua", "Berdua"], ["semua", "Semua Foto"]].forEach(p =>
    R("mem-foto-" + p[0], "memori", "📷", "Memori Foto: " + p[1], "Pasangkan foto " + p[1].toLowerCase() + " yang sama."));
  R("mem-kata-botil", "memori", "🍼", "Memori Pasangan: Botil", "Pasangkan kata biasa dengan botilnya.");
  R("mem-kata-emoji", "memori", "😊", "Memori Pasangan: Emoji", "Pasangkan kata dengan emoji yang cocok.");
  R("mem-kata-panggilan", "memori", "💌", "Memori Pasangan: Panggilan", "Pasangkan panggilan sayang dengan pasangannya.");
  R("mem-kata-bubududu", "memori", "🐼", "Memori Pasangan: Bubu Dudu", "Pasangkan istilah Bubu Dudu dengan gambarnya.");
  R("mem-kata-makanan", "memori", "🍲", "Memori Pasangan: Makanan", "Pasangkan nama makanan dengan emojinya.");
  R("mem-mod-kilat", "memori", "⏱️", "Memori Kilat 60 Detik", "Bereskan 6 pasang sebelum 60 detik habis!");
  R("mem-mod-hemat", "memori", "👣", "Memori Hemat Langkah", "Bereskan foto candid dengan maksimal 26 kali buka kartu.");
  R("mem-mod-bom", "memori", "💣", "Memori Bom", "Ada 2 bom yang mengacak kartu kalau kebuka. Hati-hati!");
  R("mem-mod-rantai", "memori", "🔗", "Memori Berantai", "Pasangan beruntun tanpa salah = poin kombo!");
  R("mem-mod-gelap", "memori", "🌙", "Memori Gelap", "Kartu cuma diperlihatkan 3 detik di awal. Hafalkan!");
  R("mem-mod-raksasa", "memori", "🏰", "Memori Raksasa 12 Pasang", "Papan 6x4, 12 pasang stiker. Ujian ingatan sesungguhnya.");

  R("ref-tangkap-hati", "refleks", "💗", "Tangkap Hati", "Klik hati pink yang jatuh, hindari hati hitam.");
  R("ref-tangkap-bintang", "refleks", "⭐", "Tangkap Bintang", "Klik bintang jatuh, jangan klik awan.");
  R("ref-tangkap-sayang", "refleks", "🧸", "Tangkap Stiker Sayang", "Klik stiker sayang, hindari stiker sedih.");
  R("ref-tangkap-makan", "refleks", "🍜", "Tangkap Stiker Makan", "Klik stiker makan, hindari yang marah.");
  R("ref-tangkap-bunga", "refleks", "🌸", "Tangkap Bunga", "Klik bunga sakura, hindari daun kering.");
  R("ref-tangkap-tutu", "refleks", "🍼", "Tangkap Tutu", "Klik botol tutu buat Bubu, hindari kaus kaki.");
  R("ref-tangkap-kupu", "refleks", "🦋", "Tangkap Kupu-kupu", "Klik kupu-kupu, jangan klik lebah.");
  R("ref-tangkap-foto", "refleks", "📸", "Tangkap Foto Bebi", "Klik foto Bebi yang jatuh, hindari bom.");
  ["sayang", "peluk", "cium", "ketawa", "makan", "tidur", "hai", "malu"].forEach(m =>
    R("ref-sasaran-" + m, "refleks", "🎯", "Sasaran Mood: " + MOOD_LBL[m], "Ketuk semua stiker mood " + m + " dalam 30 detik!"));
  R("ref-whack-dudu", "refleks", "🐻", "Pukul Dudu", "Pukul 🐻 yang nongol, jangan kena 🐼.");
  R("ref-whack-bubu", "refleks", "🐼", "Pukul Bubu", "Pukul 🐼 yang nongol, jangan kena 🐻.");
  R("ref-whack-hati", "refleks", "💗", "Pukul Hati", "Pukul 💗 yang nongol, jangan kena 🖤.");
  R("ref-whack-tutu", "refleks", "🍼", "Pukul Tutu", "Pukul 🍼 yang nongol, jangan kena 🧦.");
  R("ref-timing-sayang", "refleks", "🎯", "Timing Zona Sayang", "Hentikan penanda pas di zona sayang.");
  R("ref-timing-peluk", "refleks", "🤗", "Timing Zona Peluk", "Zona lebih sempit, poin lebih besar.");
  R("ref-timing-braga", "refleks", "📸", "Timing Titik Braga", "Penanda ngebut, zona kecil. Fokus!");
  R("ref-timing-kencan", "refleks", "🎡", "Timing Kencan", "Dua zona: zona mam dan zona jalan.");
  R("ref-timing-tutu", "refleks", "🍼", "Timing Titik Tutu", "Zona super kecil, hadiah 30 poin per kena!");
  R("ref-balon-hati", "refleks", "🎈", "Balon Hati", "Letuskan balon hati pink yang naik.");
  R("ref-balon-kata", "refleks", "🔤", "Balon Kata Botil", "Letuskan balon berisi kata botil aja.");
  R("ref-balon-stiker", "refleks", "🎈", "Balon Stiker Ketawa", "Letuskan balon stiker ketawa.");
  R("ref-balon-angka", "refleks", "🔢", "Balon Angka Berurutan", "Letuskan balon 1 sampai 10 berurutan.");
  R("ref-reaksi-hijau", "refleks", "🟢", "Reaksi Hijau", "Tunggu hijau, ketuk secepat kilat.");
  R("ref-reaksi-sabar", "refleks", "🧘", "Reaksi Sabar", "Banyak \u201Cbelum…\u201D palsu. Ketuk cuma pas \u201CSEKARANG!\u201D");
  R("ref-reaksi-bintang", "refleks", "⭐", "Timing Bintang", "Hentikan bintang pas di lingkaran emas.");

  [["braga", "Braga 🌸", 30], ["wingstop", "Wingstop 🍗", 28], ["sidang", "Kampus Sidang 🎓", 26], ["pantai", "Pantai 🏖️", 30], ["pasarmalam", "Pasar Malam 🎪", 32], ["kebun", "Kebun Bunga 🌷", 24], ["salju", "Salju ❄️", 28], ["antariksa", "Antariksa 🚀", 34], ["rumahbubu", "Rumah Bubu 🏠", 24], ["kotakucing", "Kota Kucing 🐱", 26]].forEach(b =>
    R("papan-" + b[0], "papan", "🎲", "Balapan Papan: " + b[1], "Balapan dadu " + b[2] + " petak lawan Dudu. Petak soal bikin melaju!"));
  R("papan-var-daduganda", "papan", "🎲", "Papan Dadu Ganda", "Dua dadu sekaligus, langkah lebih jauh.");
  R("papan-var-kartu", "papan", "🃏", "Papan Kartu Langkah", "Tanpa dadu: ambil kartu langkah, ada kartu kejutan!");
  R("papan-var-mundur", "papan", "⏪", "Papan Mundur", "Start dari petak 30, balapan turun ke 0!");
  R("papan-var-kooperatif", "papan", "🤝", "Papan Kooperatif Berdua", "Bebi & Farhan satu tim: sampai finis bareng dalam 18 lemparan.");
  R("papan-var-banjir", "papan", "🌊", "Papan Banjir", "Tiap 5 ronde, banjir mendorong semua mundur 2 petak!");
  R("papan-var-pendek", "papan", "💨", "Papan Sprint 15", "Balapan pendek 15 petak. Gas!");
  R("papan-var-panjang", "papan", "🛣️", "Papan Maraton 40", "40 petak, banyak tangga dan ular.");
  R("papan-var-waktu", "papan", "⏱️", "Papan Lawan Waktu", "Cuma 14 ronde: yang paling jauh pas waktu habis menang.");
  R("papan-duel-ttt4", "papan", "❌", "Duel 4 Sejajar", "Tic-tac-toe papan 4x4 lawan Dudu.");
  R("papan-duel-empat", "papan", "🔴", "Duel Empat Sejajar", "Jatuhkan keping, bikin 4 sejajar duluan.");
  R("papan-duel-dadupro", "papan", "🎲", "Duel Dadu Pro", "Best of 5 lemparan dadu, ada token lempar ulang.");
  R("papan-duel-koin", "papan", "🪙", "Balapan Koin", "Tebak kepala/ekor, duluan 6 benar menang.");

  ["jalan", "candid", "kerja", "berdua"].forEach(c => {
    const lbl = { jalan: "Jalan-jalan", candid: "Candid", kerja: "Kerja", berdua: "Berdua" }[c];
    R("foto-zoom-" + c, "foto", "🔍", "Foto Zoom: " + lbl, "Foto mulai dari zoom ekstrem, makin jelas. Tebak captionnya!");
    R("foto-blur-" + c, "foto", "🌫️", "Foto Blur: " + lbl, "Foto buram yang perlahan jernih. Tebak captionnya!");
    R("foto-pasangan-" + c, "foto", "🧩", "Pasangan Foto: " + lbl, "Pasangkan foto " + lbl.toLowerCase() + " dengan caption aslinya.");
  });
  R("foto-puzzle-awal", "foto", "🧩", "Puzzle Foto Awal Kenal", "Susun puzzle 3x3 foto paling bersejarah kita.");
  R("foto-puzzle-jalan", "foto", "🧩", "Puzzle Foto Jalan", "Susun puzzle 3x3 foto jalan-jalan.");
  R("foto-puzzle-candid", "foto", "🧩", "Puzzle Foto Candid", "Susun puzzle 3x3 foto candid.");
  R("foto-puzzle-berdua", "foto", "🧩", "Puzzle Foto Berdua", "Susun puzzle 3x3 foto berdua.");
  R("foto-puzzle4-jalan", "foto", "🧩", "Puzzle 4x4 Jalan", "Puzzle geser 4x4 foto jalan-jalan. Lebih susah!");
  R("foto-puzzle4-candid", "foto", "🧩", "Puzzle 4x4 Candid", "Puzzle geser 4x4 foto candid. Lebih susah!");
  [["awal", "Awal Kenal"], ["jalan", "Jalan"], ["candid", "Candid"], ["kerja", "Kerja"], ["berdua", "Berdua"]].forEach(p =>
    R("foto-diff-" + p[0], "foto", "🔎", "Cari Perbedaan: " + p[1], "Ada 3 stiker nyempil di foto kedua. Temukan semuanya!"));
  R("foto-mozaik-16", "foto", "🖼️", "Mozaik Foto 16 Ubin", "Buka 16 ubin buat melihat foto candid.");
  R("foto-mozaik-25", "foto", "🖼️", "Mozaik Foto 25 Ubin", "Buka 25 ubin buat melihat foto jalan-jalan.");
  R("foto-mozaik-36", "foto", "🖼️", "Mozaik Foto 36 Ubin", "Buka 36 ubin buat melihat foto acak.");
  R("foto-mozaik-awal", "foto", "💎", "Mozaik Foto Awal", "25 ubin menutupi foto awal kenal kita.");
  [["jalan", "Jalan"], ["candid", "Candid"], ["semua", "Semua"]].forEach(p =>
    R("foto-cermin-" + p[0], "foto", "🪞", "Foto Cermin: " + p[1], "Tiga versi foto: asli, cermin, terbalik. Ketuk yang asli!"));
  R("foto-kategori-standar", "foto", "🗂️", "Tebak Kategori Foto", "Foto ini masuk kategori galeri yang mana?");
  R("foto-kategori-kilat", "foto", "⚡", "Tebak Kategori Kilat", "8 detik per foto buat nebak kategorinya.");

  ["sayang", "makan", "peluk", "tidur", "ketawa", "sedih", "kerja", "musik", "jalan", "hai"].forEach(m =>
    R("stik-cari-" + m, "stiker", "🔍", "Cari Stiker: " + MOOD_LBL[m], "Temukan 5 stiker mood " + m + " di kerumunan."));
  R("stik-nyasar-3x3", "stiker", "🕵️", "Stiker Nyasar 3x3", "Satu stiker bukan mood sayang. Temukan!");
  R("stik-nyasar-4x4", "stiker", "🕵️", "Stiker Nyasar 4x4", "Satu stiker bukan mood makan. Temukan!");
  R("stik-nyasar-5x5", "stiker", "🕵️", "Stiker Nyasar 5x5", "25 stiker bobok, satu nyasar. Jeli-jeli!");
  R("stik-nyasar-ganda", "stiker", "🕵️", "Stiker Nyasar Ganda", "Ada dua stiker nyasar di kerumunan ketawa.");
  R("stik-nyasar-campuran", "stiker", "🕵️", "Stiker Nyasar Peluk", "Satu bukan stiker peluk, batas 45 detik.");
  R("stik-nyasar-kilat", "stiker", "⚡", "Stiker Nyasar Kilat", "5 ronde cepat nebak stiker yang beda sendiri.");
  R("stik-simon-sayang", "stiker", "🔔", "Simon Stiker Sayang", "Hafalkan urutan kedipan stiker sayang.");
  R("stik-simon-makan", "stiker", "🔔", "Simon Stiker Makan", "Hafalkan urutan kedipan stiker makan.");
  R("stik-simon-campuran", "stiker", "🔔", "Simon Stiker Campuran", "Hafalkan urutan kedipan stiker acak.");
  R("stik-simon-emoji", "stiker", "🔔", "Simon Emoji", "Hafalkan urutan kedipan emoji.");
  R("stik-pilah-dua1", "stiker", "🧺", "Pilah Stiker: Sayang vs Sedih", "Masukkan stiker ke keranjang mood yang benar.");
  R("stik-pilah-dua2", "stiker", "🧺", "Pilah Stiker: Makan vs Tidur", "Mam atau bobok? Pilah dengan benar.");
  R("stik-pilah-dua3", "stiker", "🧺", "Pilah Stiker: Kerja vs Main", "Kerja atau main? Pilah dengan benar.");
  R("stik-pilah-tiga", "stiker", "🧺", "Pilah Stiker: 3 Mood Cinta", "Sayang, peluk, atau cium?");
  R("stik-pilah-empat", "stiker", "🧺", "Pilah Stiker: 4 Mood", "Makan, tidur, kerja, atau musik?");
  R("stik-susun-4", "stiker", "🎞️", "Susun Stiker 4", "Hafalkan urutan 4 stiker, ulangi persis.");
  R("stik-susun-5", "stiker", "🎞️", "Susun Stiker 5", "Hafalkan urutan 5 stiker, ulangi persis.");
  R("stik-susun-6", "stiker", "🎞️", "Susun Stiker 6", "Hafalkan urutan 6 stiker, ulangi persis.");
  R("stik-susun-emoji", "stiker", "🎞️", "Susun Emoji 5", "Hafalkan urutan 5 emoji, ulangi persis.");
  R("stik-susun-sayang", "stiker", "🎞️", "Susun Stiker Sayang", "Hafalkan urutan 5 stiker sayang.");

  ["botil", "bubu", "makanan", "tempat", "panggilan", "hewan", "benda", "campuran"].forEach(s => {
    const lbl = { botil: "Botil", bubu: "Bubu Dudu", makanan: "Makanan", tempat: "Tempat", panggilan: "Panggilan", hewan: "Hewan", benda: "Benda", campuran: "Campuran" }[s];
    R("kata-gantung-" + s, "kata", "🔤", "Tebak Kata: " + lbl, "Hangman kata-kata " + lbl.toLowerCase() + ". 3 kata per sesi.");
  });
  ["botil", "bubu", "makanan", "tempat", "benda", "campuran"].forEach(s => {
    const lbl = { botil: "Botil", bubu: "Bubu Dudu", makanan: "Makanan", tempat: "Tempat", benda: "Benda", campuran: "Campuran" }[s];
    R("kata-acak-" + s, "kata", "🔀", "Acak Kata: " + lbl, "Susun huruf acak jadi kata " + lbl.toLowerCase() + ".");
  });
  R("kata-ketik-botil", "kata", "⌨️", "Ketik Cepat: Botil", "Ketik kata botil yang muncul secepatnya.");
  R("kata-ketik-senyum", "kata", "⌨️", "Ketik Cepat: Baris Senyum", "Ketik baris senyum persis sama.");
  R("kata-ketik-pembuka", "kata", "⌨️", "Ketik Cepat: Pembuka Chat", "Ketik pembuka chat persis sama.");
  R("kata-ketik-pantunmini", "kata", "⌨️", "Ketik Cepat: Pantun Mini", "Ketik pantun mini persis sama.");
  R("kata-ketik-panggilan", "kata", "⌨️", "Ketik Cepat: Panggilan", "Ketik panggilan sayang persis sama.");
  R("kata-ketik-kalimat", "kata", "⌨️", "Ketik Cepat: Kalimat Botil", "Ketik kalimat botil persis sama.");
  [["botil", "Botil"], ["bubu", "Bubu Dudu"], ["makanan", "Makanan"], ["tempat", "Tempat"]].forEach(p =>
    R("kata-cari-" + p[0], "kata", "🔎", "Cari Kata: " + p[1], "Temukan 5 kata " + p[1].toLowerCase() + " tersembunyi di kotak huruf."));
  R("kata-petunjuk-bubu", "kata", "💡", "Tebak dari Petunjuk: Bubu", "Baca petunjuknya, tebak jawabannya.");
  R("kata-petunjuk-botil", "kata", "💡", "Tebak dari Petunjuk: Botil", "Kalimat botil ini artinya apa?");
  R("kata-petunjuk-kita", "kata", "💡", "Tebak dari Petunjuk: Kita", "Petunjuk seputar cerita kita.");
  R("kata-sambung-bebas", "kata", "⛓️", "Sambung Kata Bebas", "Rantai kata dari huruf terakhir. Target 8!");
  R("kata-sambung-botil", "kata", "⛓️", "Sambung Kata Botil", "Rantai kata botil dari huruf terakhir.");
  R("kata-sambung-makanan", "kata", "⛓️", "Sambung Kata Makanan", "Rantai nama makanan dari huruf terakhir.");

  [["kenangan", "Kenangan Kita"], ["makanan", "Makanan & Jajanan"], ["jalan", "Jalan-jalan"], ["impian", "Masa Depan"], ["andaikata", "Kalau-kalau"], ["apresiasi", "Apresiasi"]].forEach(p =>
    R("berdua-kartu-" + p[0], "berdua", "🃏", "Kartu Obrolan: " + p[1], "Ambil 5 kartu pertanyaan buat diobrolin bareng."));
  R("berdua-tod-manis", "berdua", "💘", "Truth or Dare: Manis", "Kartu truth & dare versi manis.");
  R("berdua-tod-berani", "berdua", "🔥", "Truth or Dare: Berani Dikit", "Sedikit lebih berani, tetap aman.");
  R("berdua-tod-bubu", "berdua", "🐼", "Truth or Dare: Bubu Dudu", "Edisi Bubu & Dudu. Gemas maksimal.");
  R("berdua-duel-suit", "berdua", "✌️", "Duel Suit Klasik", "Gunting-batu-kertas lawan Dudu, best of 5.");
  R("berdua-duel-suithewan", "berdua", "🐘", "Duel Suit Hewan", "Semut-gajah-orang lawan Dudu.");
  R("berdua-duel-koin", "berdua", "🪙", "Duel Tebak Koin", "8 lemparan, tebak kepala atau ekor.");
  R("berdua-duel-dadukecil", "berdua", "🎲", "Duel Dadu Besar-Kecil", "Tebak jumlah dua dadu: kecil, pas, besar.");
  R("berdua-duel-tambang", "berdua", "🪢", "Tarik Tambang Klik", "Klik ngebut buat narik tambang dari Dudu!");
  R("berdua-duel-jempol", "berdua", "👍", "Balap Jempol", "Duluan 30 ketukan lawan Farhan-bot.");
  R("berdua-ttt-mudah", "berdua", "💗", "Tic-Tac-Toe Mudah", "Dudu main santai. Kesempatan menang besar!");
  R("berdua-ttt-pintar", "berdua", "🧠", "Tic-Tac-Toe Pintar", "Dudu main serius: bisa menang dan memblokir.");
  R("berdua-ttt-lokal", "berdua", "👥", "Tic-Tac-Toe Berdua", "Main berdua di satu layar, gantian.");
  R("berdua-ttt-empat", "berdua", "💗", "Tic-Tac-Toe Papan Besar", "Papan 4x4, cukup 3 sejajar.");
  R("berdua-roda-panggilan", "berdua", "🎡", "Roda Panggilan Sayang", "Putar roda: hari ini dipanggil apa?");
  R("berdua-kompak-makanan", "berdua", "🍜", "Kuis Kompak: Makanan", "Tebak jawaban Farhan soal makanan.");
  R("berdua-kompak-jalan", "berdua", "🗺️", "Kuis Kompak: Jalan-jalan", "Tebak jawaban Farhan soal jalan-jalan.");

  const REG_BY_ID = {};
  REG.forEach(e => { REG_BY_ID[e.id] = e; });

  /* ---------------- API per sesi permainan ---------------- */
  let session = null; // { timers:[], intervals:[], entry }
  function clearSession() {
    if (!session) return;
    session.timers.forEach(t => clearTimeout(t));
    session.intervals.forEach(t => clearInterval(t));
    session = null;
  }
  function makeApi(entry, stage) {
    const api = {
      el: el, esc: esc, pick: pick, shuffle: shuffleA,
      stickers: stickersBy, photos: photosBy,
      photoCat: function (src, cap) { try { return photoCategory(src, cap); } catch (e) { return "candid"; } },
      words: function (cat) { try { return (typeof WORDS !== "undefined" && WORDS[cat]) || []; } catch (e) { return []; } },
      botil: function () { try { return (typeof BOTIL_WORDS !== "undefined" && BOTIL_WORDS) || {}; } catch (e) { return {}; } },
      hearts: fxHearts, confetti: fxConfetti, pop: fxPop,
      timer: function (fn, ms) { const t = setInterval(fn, ms); if (session) session.intervals.push(t); return t; },
      timeout: function (fn, ms) { const t = setTimeout(fn, ms); if (session) session.timers.push(t); return t; },
      out: function (initial) { const o = el("div", "tb-out", esc(initial || "—")); stage.appendChild(o); return o; },
      btn: function (label, fn, parent) {
        const b = el("button", "btn", esc(label)); b.type = "button";
        b.addEventListener("click", function () { fxPop(); fn(); });
        (parent || stage).appendChild(b); return b;
      },
      played: function () {
        try { if (window.W4 && W4.gamePlayed) W4.gamePlayed("w5-" + entry.id); } catch (e) {}
      },
      award: function (n) {
        n = Math.max(0, Math.min(200, Math.round(n || 0)));
        if (!n) return;
        try { if (window.W4 && W4.addPoints) W4.addPoints(n, "w5-" + entry.id); } catch (e) {}
      },
      replayBtn: function (parent) {
        const b = el("button", "btn", "Main Lagi 🔁"); b.type = "button";
        b.addEventListener("click", function () { fxPop(); openGame(entry.id); });
        (parent || stage).appendChild(b); return b;
      }
    };
    return api;
  }

  /* ---------------- MESIN: KUIS ---------------- */
  function engQuiz(stage, api, cfg) {
    let round = 0, pts = 0, streak = 0, lives = cfg.lives || 0, over = false, qTimer = null, totalLeft = cfg.totalTime || 0;
    const head = el("div", "w5-head"); stage.appendChild(head);
    const box = el("div", "w5-qbox"); stage.appendChild(box);
    const out = api.out("Semangat, Bebi!");
    function renderHead(extra) {
      head.textContent = "Soal " + Math.min(round + 1, cfg.rounds) + "/" + cfg.rounds + " • Poin: " + pts +
        (lives ? " • Nyawa: " + "❤️".repeat(Math.max(0, lives)) : "") +
        (totalLeft ? " • Sisa waktu: " + totalLeft + " dtk" : "") + (extra || "");
    }
    function finish(reason) {
      if (over) return; over = true;
      if (qTimer) clearInterval(qTimer);
      let total = pts;
      if (reason === "selesai") total += (cfg.bonus || 0);
      api.award(total);
      box.innerHTML = "";
      out.textContent = "Selesai! Kamu ngumpulin " + total + " 💗" + (reason === "waktu" ? " (waktu habis)" : reason === "nyawa" ? " (nyawa habis)" : "") + ". " + (total >= 50 ? "Pintar banget sih, Bebi!" : "Main lagi buat poin lebih banyak ya.");
      if (total >= 50) api.confetti(35);
      api.replayBtn(stage);
      renderHead();
    }
    if (cfg.totalTime) {
      const iv = api.timer(function () { totalLeft--; renderHead(); if (totalLeft <= 0) { clearInterval(iv); finish("waktu"); } }, 1000);
    }
    function next() {
      if (over) return;
      if (round >= cfg.rounds) { finish("selesai"); return; }
      const g = cfg.gen(api);
      if (!g) { finish("selesai"); return; }
      round++;
      renderHead();
      box.innerHTML = "";
      if (cfg.reverse) box.appendChild(el("p", "w5-qrev", "⚠️ Mode terbalik: pilih jawaban yang SALAH!"));
      box.appendChild(el("p", "w5-q", g.q));
      if (g.img) {
        const wrap = el("div", "w5-qimgwrap");
        const im = el("img", "w5-qimg"); im.src = g.img; im.alt = "Gambar soal"; im.loading = "lazy";
        if (cfg.imgZoom) { im.classList.add("w5-zooming"); }
        if (cfg.imgBlur) { im.classList.add("w5-blurring"); }
        wrap.appendChild(im); box.appendChild(wrap);
      }
      let qLeft = cfg.timePerQ || 0;
      if (qTimer) { clearInterval(qTimer); qTimer = null; }
      if (qLeft) {
        const tEl = el("p", "w5-qtimer", "⏱️ " + qLeft); box.appendChild(tEl);
        qTimer = setInterval(function () {
          qLeft--; if (tEl.parentNode) tEl.textContent = "⏱️ " + qLeft;
          if (qLeft <= 0) { clearInterval(qTimer); qTimer = null; answer(-1, g); }
        }, 1000);
        if (session) session.intervals.push(qTimer);
      }
      const order = shuffleA(g.opts.map((_, i) => i));
      order.forEach(function (oi) {
        const b = el("button", "btn w5-opt", g.opts[oi]);
        b.type = "button";
        b.addEventListener("click", function () { answer(oi, g); });
        box.appendChild(b);
      });
    }
    function answer(oi, g) {
      if (over) return;
      if (qTimer) { clearInterval(qTimer); qTimer = null; }
      let ok = (oi === g.ans);
      if (cfg.reverse) ok = (oi !== g.ans && oi >= 0);
      box.querySelectorAll("button").forEach(b => { b.disabled = true; });
      if (ok) {
        streak++;
        const gain = (cfg.ptsPer || 4) + (cfg.streakBonus ? Math.min(streak - 1, 5) : 0);
        pts += gain;
        out.textContent = "BENAR! +" + gain + " poin" + (streak > 1 ? " • streak " + streak + " 🔥" : "");
        api.hearts(3);
      } else {
        streak = 0;
        if (lives) { lives--; if (lives <= 0) { out.textContent = "Yah, salah dan nyawa habis."; finish("nyawa"); return; } }
        out.textContent = oi < 0 ? "Waktu habis! Lanjut ya." : "Belum tepat. Lanjut soal berikutnya ya, Bebi.";
      }
      renderHead();
      api.timeout(next, 550);
    }
    api.played();
    next();
  }

  /* ---------------- MESIN: MEMORI ---------------- */
  function engMemory(stage, api, cfg) {
    if (!cfg.items || !cfg.items.length) { api.out("Konten permainan belum siap. Coba lagi sebentar ya, Bebi."); return; }
    let items = shuffleA(cfg.items.slice());
    if (cfg.bombs) for (let i = 0; i < cfg.bombs; i++) items.push({ key: "__bomb" + i, html: cfg.bombHTML || "💣", bomb: true });
    items = shuffleA(items);
    const totalPairs = cfg.items.filter(x => !x.bomb).length / 2;
    let open = [], matched = new Set(), flips = 0, found = 0, combo = 0, over = false, timeLeft = cfg.timerSec || 0, lock = false;
    const out = api.out(cfg.previewSec ? "Hafalkan posisinya… kartu ditutup sebentar lagi!" : "Balik dua kartu, cari pasangan yang sama!");
    const grid = el("div", "w5-memgrid"); grid.style.setProperty("--cols", cfg.cols || 4); stage.appendChild(grid);
    const cards = [];
    items.forEach(function (it, i) {
      const c = el("button", "w5-memcard" + (cfg.previewSec ? " show" : ""), '<span class="w5-memfront">' + it.html + '</span><span class="w5-memback">💗</span>');
      c.type = "button";
      c.addEventListener("click", function () { flip(i); });
      grid.appendChild(c); cards.push(c);
    });
    if (cfg.previewSec) api.timeout(function () { cards.forEach(c => c.classList.remove("show")); out.textContent = "Mulai! Balik kartunya."; }, cfg.previewSec * 1000);
    let timerIv = null;
    if (cfg.timerSec) {
      timerIv = api.timer(function () {
        timeLeft--;
        if (timeLeft <= 0 && !over) { clearInterval(timerIv); endGame(false); }
        else if (!over) out.textContent = "Sisa waktu " + timeLeft + " dtk • Pasangan ketemu: " + found + "/" + totalPairs;
      }, 1000);
    }
    function flip(i) {
      if (over || lock) return;
      const c = cards[i];
      if (c.classList.contains("show") || matched.has(i)) return;
      api.pop();
      c.classList.add("show"); flips++;
      const it = items[i];
      if (it.bomb) {
        out.textContent = "BOOM! Bomnya mengacak kartu yang belum ketemu pasangannya!";
        lock = true;
        api.timeout(function () {
          const rest = [];
          cards.forEach(function (cc, j) { if (!matched.has(j) && j !== i) rest.push(j); });
          const shuffledHtml = shuffleA(rest.map(j => items[j]));
          rest.forEach(function (j, k) { items[j] = shuffledHtml[k]; cards[j].querySelector(".w5-memfront").innerHTML = items[j].html; cards[j].classList.remove("show"); });
          c.classList.remove("show"); c.classList.add("bombed"); matched.add(i);
          lock = false;
        }, 700);
        return;
      }
      open.push(i);
      if (open.length === 2) {
        const a = open[0], b = open[1]; open = [];
        if (items[a].key === items[b].key) {
          matched.add(a); matched.add(b); found++;
          combo++;
          out.textContent = "PASANGAN KETEMU! " + found + "/" + totalPairs + (cfg.combo && combo > 1 ? " • Kombo x" + combo + " 🔗" : "") + " • Buka kartu: " + flips;
          api.hearts(3);
          if (found >= totalPairs) endGame(true);
        } else {
          combo = 0;
          lock = true;
          api.timeout(function () { cards[a].classList.remove("show"); cards[b].classList.remove("show"); lock = false; }, 650);
        }
        if (cfg.flipBudget && flips >= cfg.flipBudget && found < totalPairs) endGame(false);
      }
    }
    function endGame(wonGame) {
      if (over) return; over = true;
      if (timerIv) clearInterval(timerIv);
      let total = Math.round((cfg.ptsBase || 30) * (found / totalPairs));
      if (wonGame) {
        total = (cfg.ptsBase || 30) + Math.max(0, Math.min(20, 30 - flips)) + (cfg.timerSec ? Math.min(15, timeLeft) : 0);
        api.confetti(35);
      }
      api.award(total);
      out.textContent = (wonGame ? "SEMUA PASANGAN KETEMU! " : "Sesi berakhir. ") + "Pasangan: " + found + "/" + totalPairs + ", buka kartu: " + flips + ". +" + total + " 💗";
      api.replayBtn(stage);
    }
    api.played();
  }

  /* ---------------- MESIN: TANGKAP JATUH & BALON ---------------- */
  function fallGame(stage, api, cfg, rising) {
    if (!cfg.items || !cfg.items.length) { api.out("Konten permainan belum siap. Coba lagi sebentar ya, Bebi."); return; }
    let score = 0, left = cfg.duration || 30, over = false;
    const out = api.out(cfg.label || "Klik yang benar!");
    const box = el("div", "w5-fallbox"); stage.appendChild(box);
    const fallers = [];
    const tick = api.timer(function () {
      fallers.slice().forEach(function (f) {
        f.pos += f.speed;
        if (f.pos > 108) { f.node.remove(); fallers.splice(fallers.indexOf(f), 1); }
        else f.node.style.top = f.pos + "%";
      });
    }, 40);
    const spawner = api.timer(function () {
      if (over || box.childElementCount > 13) return;
      const item = pick(cfg.items);
      const node = el("button", "w5-faller", item.html);
      node.type = "button";
      node.style.left = (4 + Math.random() * 84) + "%";
      const startPos = rising ? 100 : -12;
      node.style.top = startPos + "%";
      const f = { node: node, pos: startPos, speed: (rising ? -1 : 1) * (0.9 + Math.random() * 1.1) };
      node.addEventListener("click", function () {
        if (over) return;
        api.pop();
        if (item.good) { score += (cfg.ptsPer || 3); node.classList.add("got"); }
        else { score = Math.max(0, score - 3); node.classList.add("bad"); }
        out.textContent = "Skor: " + score + " • Sisa " + left + " dtk";
        node.remove(); const ix = fallers.indexOf(f); if (ix >= 0) fallers.splice(ix, 1);
      });
      box.appendChild(node); fallers.push(f);
    }, cfg.spawnEvery || 620);
    const clock = api.timer(function () {
      left--;
      if (left <= 0 && !over) {
        over = true;
        clearInterval(tick); clearInterval(spawner); clearInterval(clock);
        box.innerHTML = "";
        const total = Math.min(75, score);
        api.award(total);
        out.textContent = "Waktu habis! Skor akhir " + score + " → +" + total + " 💗. Refleksmu mantap!";
        if (total >= 45) api.confetti(30);
        api.replayBtn(stage);
      } else if (!over) out.textContent = "Skor: " + score + " • Sisa " + left + " dtk";
    }, 1000);
    api.played();
  }
  function engCatch(stage, api, cfg) { fallGame(stage, api, cfg, false); }
  function engBalloon(stage, api, cfg) { fallGame(stage, api, cfg, true); }

  /* ---------------- MESIN: WHACK ---------------- */
  function engWhack(stage, api, cfg) {
    let score = 0, left = cfg.duration || 30, over = false, active = -1, isTarget = false;
    const out = api.out(cfg.label || "Pukul targetnya!");
    const grid = el("div", "w5-whack"); stage.appendChild(grid);
    const holes = [];
    for (let i = 0; i < 9; i++) {
      const h = el("button", "w5-hole", ""); h.type = "button";
      h.addEventListener("click", function () {
        if (over || active !== i) return;
        api.pop();
        if (isTarget) { score += (cfg.ptsPer || 3); h.classList.add("hit"); }
        else { score = Math.max(0, score - 3); }
        out.textContent = "Skor: " + score + " • Sisa " + left + " dtk";
        active = -1; h.innerHTML = "";
      });
      grid.appendChild(h); holes.push(h);
    }
    const popper = api.timer(function () {
      if (over) return;
      if (active >= 0) { holes[active].innerHTML = ""; active = -1; }
      active = Math.floor(Math.random() * 9);
      isTarget = Math.random() < 0.72;
      holes[active].innerHTML = isTarget ? cfg.target : (cfg.decoy || "💣");
    }, 680);
    const clock = api.timer(function () {
      left--;
      if (left <= 0 && !over) {
        over = true; clearInterval(popper); clearInterval(clock);
        const total = Math.min(75, score);
        api.award(total);
        out.textContent = "Selesai! Skor " + score + " → +" + total + " 💗";
        api.replayBtn(stage);
      }
    }, 1000);
    api.played();
  }

  /* ---------------- MESIN: GRID KETUK ---------------- */
  function engTapGrid(stage, api, cfg) {
    const tiles = shuffleA((cfg.tiles || []).slice());
    const totalGood = tiles.filter(t => t.good).length;
    if (!totalGood) { api.out("Konten permainan belum siap. Coba lagi sebentar ya, Bebi."); return; }
    let found = 0, score = 0, left = cfg.duration || 0, over = false;
    const out = api.out(cfg.label || "Ketuk semua yang benar!");
    const grid = el("div", "w5-tapgrid"); stage.appendChild(grid);
    tiles.forEach(function (t) {
      const b = el("button", "w5-tile", t.html); b.type = "button";
      b.addEventListener("click", function () {
        if (over || b.classList.contains("found")) return;
        api.pop();
        if (t.good) {
          b.classList.add("found"); found++; score += (cfg.ptsPer || 4);
          out.textContent = "Ketemu " + found + "/" + totalGood + " • Skor " + score + (left ? " • Sisa " + left + " dtk" : "");
          if (found >= totalGood) endGame(true);
        } else {
          b.classList.add("wrong");
          if (left) left = Math.max(0, left - 2);
          out.textContent = "Itu bukan targetnya." + (left ? " Waktu -2 dtk!" : "") + " Ketemu " + found + "/" + totalGood;
          api.timeout(function () { b.classList.remove("wrong"); }, 400);
        }
      });
      grid.appendChild(b);
    });
    let clock = null;
    if (cfg.duration) {
      clock = api.timer(function () {
        left--;
        if (left <= 0 && !over) endGame(false);
      }, 1000);
    }
    function endGame(all) {
      if (over) return; over = true;
      if (clock) clearInterval(clock);
      let total = score + (all && cfg.duration ? Math.min(15, Math.ceil(left / 3)) : 0);
      api.award(total);
      out.textContent = (all ? "SEMUA KETEMU! " : "Waktu habis. ") + "Skor " + score + " → +" + total + " 💗";
      if (all) api.confetti(30);
      api.replayBtn(stage);
    }
    api.played();
  }

  /* ---------------- MESIN: TIMING BAR ---------------- */
  function engTiming(stage, api, cfg) {
    let tries = 0, total = 0, pos = 0, dir = 1, over = false;
    const out = api.out("Tekan BERHENTI pas penanda di zona berwarna. " + (cfg.tries || 5) + " kali kesempatan!");
    const bar = el("div", "w5-timingbar"); stage.appendChild(bar);
    (cfg.zones || []).forEach(function (z) {
      const seg = el("div", "w5-zone");
      seg.style.left = (z.from * 100) + "%"; seg.style.width = ((z.to - z.from) * 100) + "%";
      seg.title = z.label || "";
      bar.appendChild(seg);
    });
    const marker = el("div", "w5-marker", cfg.moving || "💗"); bar.appendChild(marker);
    const btn = api.btn("BERHENTI! ✋", function () {
      if (over) return;
      tries++;
      let hit = null;
      (cfg.zones || []).forEach(function (z) { if (pos >= z.from && pos <= z.to) hit = z; });
      if (hit) { total += hit.pts; out.textContent = "KENA " + (hit.label || "zona") + "! +" + hit.pts + " • Total " + total + " • Sisa " + ((cfg.tries || 5) - tries); api.hearts(4); }
      else out.textContent = "Meleset dikit. Total " + total + " • Sisa " + ((cfg.tries || 5) - tries);
      if (tries >= (cfg.tries || 5)) {
        over = true;
        api.award(total);
        out.textContent += " — SELESAI! +" + total + " 💗";
        if (total >= 60) api.confetti(35);
        api.replayBtn(stage);
      }
    });
    const stepMs = 16, span = (cfg.speed || 1200) / stepMs;
    const iv = api.timer(function () {
      if (over) return;
      pos += dir / span;
      if (pos >= 1) { pos = 1; dir = -1; }
      if (pos <= 0) { pos = 0; dir = 1; }
      marker.style.left = (pos * 100) + "%";
    }, stepMs);
    api.onCleanup ? api.onCleanup(function () { clearInterval(iv); }) : null;
    api.played();
  }

  /* ---------------- MESIN: BALAPAN PAPAN ---------------- */
  function engRace(stage, api, cfg) {
    const len = cfg.len || 26;
    let me = cfg.reverse ? len : 0, ai = cfg.reverse ? len : 0, rounds = 0, over = false, busy = false;
    const out = api.out(cfg.coop ? "Satu tim! Lempar dadu, jawab soal buat melaju bareng Farhan." : "Balapan lawan Dudu 🐻. Duluan sampai " + (cfg.reverse ? "petak 0" : "finis") + " menang!");
    const board = el("div", "w5-board"); stage.appendChild(board);
    const qbox = el("div", "w5-qbox"); stage.appendChild(qbox);
    const rollBtn = api.btn(cfg.stepCards ? "Ambil Kartu Langkah 🃏" : "Lempar Dadu 🎲", doRoll);
    function cellLabel(i) {
      let s = "";
      if (i === me) s += "💗";
      if (i === ai) s += cfg.coop ? "🧑" : "🐻";
      if ((cfg.ladders || {})[i]) s += "🪜";
      if ((cfg.snakes || {})[i]) s += "🐍";
      return s || String(i);
    }
    function render() {
      board.innerHTML = "";
      for (let i = 0; i <= len; i++) {
        const c = el("div", "w5-cell2" + (i === 0 || i === len ? " end" : ""), cellLabel(i));
        board.appendChild(c);
      }
    }
    function goal(p) { return cfg.reverse ? p <= 0 : p >= len; }
    function moveSteps(p, steps) {
      p = cfg.reverse ? p - steps : p + steps;
      p = Math.max(0, Math.min(len, p));
      if ((cfg.ladders || {})[p] !== undefined) p = cfg.ladders[p];
      if ((cfg.snakes || {})[p] !== undefined) p = cfg.snakes[p];
      return p;
    }
    function rollValue() {
      if (cfg.stepCards) { const cards = [1, 2, 2, 3, 3, 4, 5, -1]; return pick(cards); }
      let v = 1 + Math.floor(Math.random() * 6);
      if (cfg.dice === 2) v += 1 + Math.floor(Math.random() * 6);
      return v;
    }
    function askQuestion(cb) {
      let g = null;
      try { g = cfg.gen(api); } catch (e) { g = null; }
      if (!g) { cb(true); return; }
      qbox.innerHTML = "";
      qbox.appendChild(el("p", "w5-q", "Petak soal! " + g.q));
      if (g.img) { const im = el("img", "w5-qimg"); im.src = g.img; im.alt = "Gambar soal"; qbox.appendChild(im); }
      shuffleA(g.opts.map((_, i) => i)).forEach(function (oi) {
        const b = el("button", "btn w5-opt", g.opts[oi]); b.type = "button";
        b.addEventListener("click", function () { api.pop(); qbox.innerHTML = ""; cb(oi === g.ans); });
        qbox.appendChild(b);
      });
    }
    function finish() {
      over = true; rollBtn.disabled = true;
      let pts, msg;
      if (cfg.coop) {
        const doneBoth = goal(me) && goal(ai);
        pts = doneBoth ? 55 : 25; msg = doneBoth ? "FINIS BARENG! Kerja sama kita nggak ada lawan. +55 💗" : "Waktu/lemparan habis sebelum finis bareng. +25 💗 buat kekompakannya.";
      } else if (goal(me) && !goal(ai)) { pts = 50; msg = "MENANG balapan! +50 💗 🏆 Dudu kalah gesit."; }
      else if (goal(ai) && !goal(me)) { pts = 15; msg = "Dudu finis duluan. +15 💗. Rematch ya!"; }
      else {
        const myDist = cfg.reverse ? me : len - me, aiDist = cfg.reverse ? ai : len - ai;
        if (myDist < aiDist) { pts = 40; msg = "Ronde habis — kamu lebih dekat ke finis. Menang tipis! +40 💗"; }
        else if (aiDist < myDist) { pts = 15; msg = "Ronde habis — Dudu lebih dekat ke finis. +15 💗"; }
        else { pts = 25; msg = "Ronde habis — seri! +25 💗"; }
      }
      api.award(pts);
      out.textContent = msg;
      if (pts >= 50) api.confetti(40);
      api.replayBtn(stage);
    }
    function doRoll() {
      if (over || busy) return;
      busy = true; api.pop();
      rounds++;
      const v = rollValue();
      if (cfg.stepCards && v === -1) { me = moveSteps(me, -1); out.textContent = "Kartu mundur 1! Posisi kamu " + me + "."; afterPlayer(0); return; }
      me = moveSteps(me, v);
      out.textContent = (cfg.stepCards ? "Kartu: maju " + v : "Dadu: " + v) + ". Posisi kamu " + me + "/" + len + ".";
      render();
      const onQuestion = (me % (cfg.qEvery || 4) === 0) && me !== 0 && me !== len;
      if (goal(me)) { finish(); return; }
      if (onQuestion) {
        askQuestion(function (ok) {
          if (ok) { me = moveSteps(me, 2); out.textContent += " Jawaban benar, bonus maju 2! Posisi " + me + "."; render(); if (goal(me)) { finish(); return; } }
          else out.textContent += " Jawaban meleset, nggak ada bonus.";
          afterPlayer();
        });
      } else afterPlayer();
    }
    function afterPlayer() {
      if (over) return;
      if (cfg.budget && rounds >= cfg.budget) { finish(); return; }
      api.timeout(function () {
        if (over) return;
        if (cfg.coop) {
          ai = moveSteps(ai, 1 + Math.floor(Math.random() * 3));
          out.textContent += " Farhan maju ke " + ai + ".";
        } else {
          const v = rollValue();
          ai = moveSteps(ai, v > 0 ? v : 1);
          out.textContent += " Dudu maju ke " + ai + ".";
          if (goal(ai)) { render(); finish(); return; }
        }
        if (cfg.flood && rounds % 5 === 0) {
          me = moveSteps(me, -2); ai = moveSteps(ai, -2);
          out.textContent += " 🌊 BANJIR! Semua mundur 2.";
        }
        render();
        if (cfg.coop && goal(me) && goal(ai)) { finish(); return; }
        if (cfg.budget && rounds >= cfg.budget) { finish(); return; }
        busy = false;
      }, 650);
    }
    render();
    api.played();
  }

  /* ---------------- MESIN: HANGMAN ---------------- */
  function engHangman(stage, api, cfg) {
    let wi = 0, total = 0, over = false;
    const out = api.out("Tebak hurufnya sebelum gambar hati habis!");
    const box = el("div", "w5-hangbox"); stage.appendChild(box);
    function playWord() {
      if (wi >= cfg.words.length) {
        over = true;
        api.award(total);
        out.textContent = "Selesai semua kata! Total +" + total + " 💗";
        if (total >= 30) api.confetti(30);
        api.replayBtn(stage);
        return;
      }
      const w = cfg.words[wi];
      let guessed = new Set(), wrong = 0;
      box.innerHTML = "";
      box.appendChild(el("p", "w5-hint", "Petunjuk: " + esc(w.hint) + " • Kata " + (wi + 1) + "/" + cfg.words.length + " • Salah: " + wrong + "/" + cfg.maxWrong));
      const disp = el("div", "w5-word2", ""); box.appendChild(disp);
      const keys = el("div", "w5-keys"); box.appendChild(keys);
      function renderDisp() {
        disp.textContent = w.word.split("").map(ch => guessed.has(ch) ? ch : "_").join(" ");
      }
      renderDisp();
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function (ch) {
        const b = el("button", "w5-key", ch); b.type = "button";
        b.addEventListener("click", function () {
          if (over || b.disabled) return;
          api.pop(); b.disabled = true;
          guessed.add(ch);
          if (!w.word.includes(ch)) {
            wrong++;
            box.querySelector(".w5-hint").textContent = "Petunjuk: " + w.hint + " • Kata " + (wi + 1) + "/" + cfg.words.length + " • Salah: " + wrong + "/" + cfg.maxWrong;
          }
          renderDisp();
          const wonW = w.word.split("").every(c => guessed.has(c));
          if (wonW) { total += (cfg.ptsPer || 12); out.textContent = "Kata \u201C" + w.word + "\u201D ketebak! +" + (cfg.ptsPer || 12); wi++; api.timeout(playWord, 700); }
          else if (wrong >= cfg.maxWrong) { out.textContent = "Kata ini \u201C" + w.word + "\u201D. Lanjut kata berikutnya."; wi++; api.timeout(playWord, 900); }
        });
        keys.appendChild(b);
      });
    }
    api.played();
    playWord();
  }

  /* ---------------- MESIN: ACAK KATA ---------------- */
  function engUnscramble(stage, api, cfg) {
    let wi = 0, total = 0;
    const out = api.out("Susun huruf acak jadi kata yang benar!");
    const box = el("div", "w5-qbox"); stage.appendChild(box);
    function playWord() {
      if (wi >= cfg.words.length) {
        api.award(total);
        out.textContent = "Selesai! Total +" + total + " 💗";
        if (total >= 35) api.confetti(30);
        box.innerHTML = ""; api.replayBtn(stage);
        return;
      }
      const w = cfg.words[wi];
      let scrambled = shuffleA(w.word.split("")).join("");
      if (scrambled === w.word) scrambled = w.word.split("").reverse().join("");
      box.innerHTML = "";
      box.appendChild(el("p", "w5-q", "🔀 " + scrambled + " — kata apa ini? (" + esc(w.hint) + ")"));
      const input = el("input", "w5-input"); input.type = "text"; input.setAttribute("placeholder", "Tulis kata yang benar…");
      box.appendChild(input);
      const b = el("button", "btn", "Cek ✅"); b.type = "button";
      b.addEventListener("click", function () {
        api.pop();
        if (input.value.trim().toUpperCase() === w.word) { total += (cfg.ptsPer || 9); out.textContent = "BENAR: " + w.word + "! +" + (cfg.ptsPer || 9); wi++; playWord(); }
        else out.textContent = "Belum tepat. Hurufnya: " + scrambled + ". Coba lagi.";
      });
      box.appendChild(b);
    }
    api.played();
    playWord();
  }

  /* ---------------- MESIN: KETIK CEPAT ---------------- */
  function engTyping(stage, api, cfg) {
    let idx = 0, total = 0, startTs = null, over = false;
    const out = api.out(cfg.label || "Ketik teks yang muncul persis sama!");
    const target = el("div", "w5-type-target"); stage.appendChild(target);
    const input = el("textarea", "w5-input w5-type-input"); input.rows = 2; input.setAttribute("placeholder", "Ketik di sini…");
    stage.appendChild(input);
    function showNext() {
      if (idx >= cfg.texts.length) {
        over = true;
        const secs = Math.max(1, Math.round((Date.now() - startTs) / 1000));
        api.award(total);
        out.textContent = "Selesai " + cfg.texts.length + " teks dalam " + secs + " detik! +" + total + " 💗";
        input.disabled = true;
        api.replayBtn(stage);
        return;
      }
      target.textContent = cfg.texts[idx];
      input.value = "";
      input.focus();
    }
    input.addEventListener("input", function () {
      if (over) return;
      if (!startTs) startTs = Date.now();
      if (input.value === cfg.texts[idx]) {
        total += 12; idx++;
        out.textContent = "Persis! " + idx + "/" + cfg.texts.length + " teks beres.";
        api.hearts(2);
        showNext();
      }
    });
    api.played();
    showNext();
  }

  /* ---------------- MESIN: CARI KATA ---------------- */
  function engWordsearch(stage, api, cfg) {
    const size = cfg.size || 8;
    const words = cfg.words.map(w => w.toUpperCase());
    let grid = [], placed = [];
    function tryBuild() {
      grid = Array.from({ length: size * size }, () => "");
      placed = [];
      for (const w of words) {
        let ok = false;
        for (let attempt = 0; attempt < 60 && !ok; attempt++) {
          const horiz = Math.random() < 0.5;
          const r = Math.floor(Math.random() * size), c = Math.floor(Math.random() * size);
          const dr = horiz ? 0 : 1, dc = horiz ? 1 : 0;
          if (r + dr * (w.length - 1) >= size || c + dc * (w.length - 1) >= size) continue;
          let fits = true;
          for (let k = 0; k < w.length; k++) { const cell = grid[(r + dr * k) * size + (c + dc * k)]; if (cell && cell !== w[k]) { fits = false; break; } }
          if (!fits) continue;
          const cells = [];
          for (let k = 0; k < w.length; k++) { const ix = (r + dr * k) * size + (c + dc * k); grid[ix] = w[k]; cells.push(ix); }
          placed.push({ word: w, cells: cells, found: false });
          ok = true;
        }
        if (!ok) return false;
      }
      for (let i = 0; i < grid.length; i++) if (!grid[i]) grid[i] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)];
      return true;
    }
    if (!tryBuild()) { tryBuild(); }
    let selected = [], total = 0, foundCount = 0;
    const out = api.out("Klik huruf-huruf berurutan membentuk kata tersembunyi, lalu tekan CEK KATA. Kata mendatar atau menurun.");
    const listEl = el("p", "w5-ws-list", "Cari: " + words.join(" • ")); stage.appendChild(listEl);
    const gridEl = el("div", "w5-ws"); gridEl.style.setProperty("--cols", size); stage.appendChild(gridEl);
    const cells = [];
    grid.forEach(function (ch, i) {
      const b = el("button", "w5-wscell", ch); b.type = "button";
      b.addEventListener("click", function () {
        api.pop();
        const ix = selected.indexOf(i);
        if (ix >= 0) { selected.splice(ix, 1); b.classList.remove("sel"); }
        else { selected.push(i); b.classList.add("sel"); }
      });
      gridEl.appendChild(b); cells.push(b);
    });
    const row = el("div", "btn-row"); stage.appendChild(row);
    const checkBtn = el("button", "btn", "Cek Kata ✅"); checkBtn.type = "button"; row.appendChild(checkBtn);
    const resetBtn = el("button", "btn btn-ghost", "Ulang Pilihan"); resetBtn.type = "button"; row.appendChild(resetBtn);
    resetBtn.addEventListener("click", function () { selected = []; cells.forEach(c => c.classList.remove("sel")); });
    checkBtn.addEventListener("click", function () {
      api.pop();
      const str = selected.map(i => grid[i]).join("");
      const rev = str.split("").reverse().join("");
      const hit = placed.find(p => !p.found && (p.word === str || p.word === rev));
      if (hit) {
        hit.found = true; foundCount++; total += (cfg.ptsPer || 9);
        hit.cells.forEach(i => { cells[i].classList.add("found"); cells[i].classList.remove("sel"); });
        selected = [];
        out.textContent = "Kata \u201C" + hit.word + "\u201D ketemu! +" + (cfg.ptsPer || 9) + " • " + foundCount + "/" + placed.length;
        if (foundCount >= placed.length) {
          api.award(total + 10);
          out.textContent += " — SEMUA KETEMU! Bonus +10. Total " + (total + 10) + " 💗";
          api.confetti(35);
          api.replayBtn(stage);
        }
      } else {
        out.textContent = "\u201C" + str + "\u201D bukan kata target. Coba urutan lain.";
      }
    });
    api.played();
  }

  /* ---------------- MESIN: SIMON ---------------- */
  function engSimon(stage, api, cfg) {
    let seq = [], input = [], level = 0, total = 0, busy = true, over = false;
    const out = api.out(cfg.label || "Perhatikan urutan kedipannya…");
    const grid = el("div", "w5-simon"); stage.appendChild(grid);
    const pads = cfg.pads.map(function (h, i) {
      const b = el("button", "w5-pad", h); b.type = "button";
      b.addEventListener("click", function () { press(i); });
      grid.appendChild(b); return b;
    });
    const startBtn = api.btn("Mulai ▶️", function () { startBtn.remove(); nextLevel(); });
    function flash(i, cb) {
      pads[i].classList.add("flash");
      api.timeout(function () { pads[i].classList.remove("flash"); if (cb) cb(); }, 420);
    }
    function playSeq(k) {
      if (k >= seq.length) { busy = false; input = []; out.textContent = "Giliranmu! Ulangi urutan " + seq.length + " kedipan."; return; }
      api.timeout(function () { flash(seq[k], function () { playSeq(k + 1); }); }, 260);
    }
    function nextLevel() {
      level++;
      seq.push(Math.floor(Math.random() * cfg.pads.length));
      busy = true;
      out.textContent = "Level " + level + " — perhatikan…";
      api.timeout(function () { playSeq(0); }, 500);
    }
    function press(i) {
      if (busy || over || !seq.length) return;
      api.pop();
      flash(i);
      input.push(i);
      const k = input.length - 1;
      if (input[k] !== seq[k]) {
        over = true;
        api.award(total);
        out.textContent = "Urutan meleset di level " + level + ". Total +" + total + " 💗. Ingatanmu lumayan tajam!";
        api.replayBtn(stage);
        return;
      }
      if (input.length === seq.length) {
        total += (cfg.ptsPer || 6);
        out.textContent = "Level " + level + " beres! +" + (cfg.ptsPer || 6) + " • Total " + total;
        busy = true;
        api.timeout(nextLevel, 800);
      }
    }
    api.played();
  }

  /* ---------------- MESIN: PILAH KE KERANJANG ---------------- */
  function engSortBins(stage, api, cfg) {
    if (!cfg.items || !cfg.items.length) { api.out("Konten permainan belum siap. Coba lagi sebentar ya, Bebi."); return; }
    const items = shuffleA(cfg.items.slice());
    let idx = 0, total = 0;
    const out = api.out(cfg.label || "Masukkan ke keranjang yang benar!");
    const stageBox = el("div", "w5-sort-stage"); stage.appendChild(stageBox);
    const row = el("div", "btn-row"); stage.appendChild(row);
    cfg.bins.forEach(function (label, bi) {
      const b = el("button", "btn", "🧺 " + esc(label)); b.type = "button";
      b.addEventListener("click", function () {
        if (idx >= items.length) return;
        api.pop();
        if (items[idx].bin === bi) { total += (cfg.ptsPer || 4); out.textContent = "BENAR! +" + (cfg.ptsPer || 4) + " • " + (idx + 1) + "/" + items.length; idx++; show(); }
        else out.textContent = "Bukan keranjang itu. Coba perhatikan mood-nya lagi.";
      });
      row.appendChild(b);
    });
    function show() {
      if (idx >= items.length) {
        stageBox.innerHTML = "🎉";
        api.award(total);
        out.textContent = "Semua terpilah! Total +" + total + " 💗";
        api.confetti(30);
        api.replayBtn(stage);
        return;
      }
      stageBox.innerHTML = items[idx].html;
    }
    api.played();
    show();
  }

  /* ---------------- MESIN: PUZZLE GESER ---------------- */
  function engSlidePuzzle(stage, api, cfg) {
    const n = cfg.n || 3, totalCells = n * n;
    let tiles = [], blank = totalCells - 1, moves = 0, over = false;
    const out = api.out("Klik ubin di sebelah kotak kosong buat menggeser. Susun fotonya sampai utuh!");
    const grid = el("div", "w5-puzzle"); grid.style.setProperty("--cols", n); stage.appendChild(grid);
    // Samakan rasio ubin dengan rasio asli foto supaya irisan tidak gepeng.
    const probe = new Image();
    probe.onload = function () {
      if (!probe.naturalWidth || !probe.naturalHeight) return;
      const ar = probe.naturalWidth / probe.naturalHeight;
      grid.style.setProperty("--imgAR", ar.toFixed(4));
      if (ar < 0.75) grid.style.maxWidth = "250px";
    };
    probe.src = cfg.img;
    for (let i = 0; i < totalCells; i++) tiles.push(i);
    // acak dengan langkah valid dari posisi selesai (pasti bisa diselesaikan)
    let cur = blank;
    for (let k = 0; k < totalCells * 14; k++) {
      const opts = neighbors(cur, n);
      const nxt = pick(opts);
      const t = tiles[cur]; tiles[cur] = tiles[nxt]; tiles[nxt] = t; cur = nxt;
    }
    blank = tiles.indexOf(totalCells - 1);
    function neighbors(i, n2) {
      const r = Math.floor(i / n2), c = i % n2, res = [];
      if (r > 0) res.push(i - n2);
      if (r < n2 - 1) res.push(i + n2);
      if (c > 0) res.push(i - 1);
      if (c < n2 - 1) res.push(i + 1);
      return res;
    }
    function render() {
      grid.innerHTML = "";
      tiles.forEach(function (tv, i) {
        const d = el("button", "w5-ptile" + (tv === totalCells - 1 ? " blank" : ""));
        d.type = "button";
        if (tv !== totalCells - 1) {
          const r = Math.floor(tv / n), c = tv % n;
          d.style.backgroundImage = "url('" + cfg.img + "')";
          d.style.backgroundSize = (n * 100) + "% " + (n * 100) + "%";
          d.style.backgroundPosition = (n === 1 ? 0 : (c / (n - 1)) * 100) + "% " + (n === 1 ? 0 : (r / (n - 1)) * 100) + "%";
        }
        d.addEventListener("click", function () {
          if (over) return;
          if (!neighbors(blank, n).includes(i)) return;
          api.pop();
          tiles[blank] = tv; tiles[i] = totalCells - 1; blank = i; moves++;
          render();
          if (tiles.every((v, j) => v === j)) {
            over = true;
            api.award(cfg.pts || 40);
            out.textContent = "FOTO UTUH dalam " + moves + " geseran! +" + (cfg.pts || 40) + " 💗 🎉";
            api.confetti(40);
            api.replayBtn(stage);
          }
        });
        grid.appendChild(d);
      });
    }
    api.played();
    render();
  }

  /* ---------------- MESIN: CARI PERBEDAAN ---------------- */
  function engSpotDiff(stage, api, cfg) {
    let found = 0, misses = 0;
    const extras = cfg.extras || [];
    const out = api.out("Foto bawah punya " + extras.length + " stiker nyempil. Klik stikernya!");
    const wrap = el("div", "w5-diffwrap"); stage.appendChild(wrap);
    const top = el("img", "w5-diffimg"); top.src = cfg.img; top.alt = "Foto asli"; wrap.appendChild(top);
    const bottomWrap = el("div", "w5-diffbottom"); wrap.appendChild(bottomWrap);
    const bottom = el("img", "w5-diffimg"); bottom.src = cfg.img; bottom.alt = "Foto dengan stiker"; bottomWrap.appendChild(bottom);
    const spots = [{ l: 12, t: 18 }, { l: 68, t: 55 }, { l: 40, t: 78 }];
    extras.forEach(function (src, i) {
      const s = el("button", "w5-diffsticker");
      s.type = "button";
      s.style.left = spots[i % spots.length].l + "%";
      s.style.top = spots[i % spots.length].t + "%";
      const im = el("img"); im.src = src; im.alt = "Stiker nyempil";
      s.appendChild(im);
      s.addEventListener("click", function () {
        if (s.classList.contains("found")) return;
        api.pop();
        s.classList.add("found"); found++;
        out.textContent = "Ketemu " + found + "/" + extras.length + " stiker!";
        if (found >= extras.length) {
          const pts = Math.max(12, (cfg.pts || 35) - misses * 3);
          api.award(pts);
          out.textContent = "SEMUA KETEMU! +" + pts + " 💗. Matamu jeli kayak elang gemas.";
          api.confetti(30);
          api.replayBtn(stage);
        }
      });
      bottomWrap.appendChild(s);
    });
    bottom.addEventListener("click", function () { misses++; });
    api.played();
  }

  /* ---------------- MESIN: KARTU (DECK) ---------------- */
  function engDeck(stage, api, cfg) {
    const cards = cfg.cards.slice();
    let drawn = 0, done = 0;
    const out = api.out(cfg.label || "Ambil kartunya!");
    const cardBox = el("div", "w5-cardbox", "🃏 Tekan AMBIL KARTU buat mulai"); stage.appendChild(cardBox);
    const row = el("div", "btn-row"); stage.appendChild(row);
    const drawBtn = el("button", "btn", "Ambil Kartu 🃏"); drawBtn.type = "button"; row.appendChild(drawBtn);
    const doneBtn = el("button", "btn btn-ghost", "Sudah Dijawab/Dikerjakan ✅"); doneBtn.type = "button"; doneBtn.disabled = true; row.appendChild(doneBtn);
    drawBtn.addEventListener("click", function () {
      if (!cards.length) { out.textContent = "Kartunya habis!"; return; }
      api.pop();
      const c = cards.pop(); drawn++;
      cardBox.textContent = c;
      doneBtn.disabled = false; drawBtn.disabled = true;
    });
    doneBtn.addEventListener("click", function () {
      api.pop();
      done++;
      out.textContent = "Kartu beres " + done + "/" + cfg.need + ".";
      doneBtn.disabled = true; drawBtn.disabled = false;
      cardBox.textContent = "🃏 Ambil kartu berikutnya…";
      if (done >= cfg.need) {
        const total = cfg.need * (cfg.ptsPer || 6) + 8;
        api.award(total);
        out.textContent = "SELESAI " + cfg.need + " kartu! +" + total + " 💗. Obrolan berkualitas, poin berkualitas.";
        api.confetti(30);
        drawBtn.disabled = true;
        api.replayBtn(stage);
      }
    });
    api.played();
  }

  /* ---------------- MESIN: PASANGAN ---------------- */
  function engPairs(stage, api, cfg) {
    let selLeft = -1, matched = 0, total = 0;
    const out = api.out(cfg.label || "Pasangkan yang cocok!");
    const wrap = el("div", "w5-pairs"); stage.appendChild(wrap);
    const leftCol = el("div", "w5-pairs-col"); wrap.appendChild(leftCol);
    const rightCol = el("div", "w5-pairs-col"); wrap.appendChild(rightCol);
    cfg.pairs.forEach(function (p, i) {
      const b = el("button", "w5-pair-l", p.left); b.type = "button";
      b.addEventListener("click", function () {
        if (b.classList.contains("done")) return;
        api.pop();
        leftCol.querySelectorAll("button").forEach(x => x.classList.remove("sel"));
        b.classList.add("sel"); selLeft = i;
      });
      leftCol.appendChild(b);
    });
    shuffleA(cfg.pairs.map((p, i) => i)).forEach(function (pi) {
      const b = el("button", "btn w5-pair-r", esc(cfg.pairs[pi].right)); b.type = "button";
      b.addEventListener("click", function () {
        if (b.classList.contains("done") || selLeft < 0) { if (selLeft < 0) out.textContent = "Pilih dulu gambar/teks di kolom kiri."; return; }
        api.pop();
        if (selLeft === pi) {
          b.classList.add("done"); b.disabled = true;
          const lb = leftCol.children[selLeft];
          lb.classList.add("done"); lb.classList.remove("sel"); lb.disabled = true;
          matched++; total += (cfg.ptsPer || 8);
          out.textContent = "PAS! " + matched + "/" + cfg.pairs.length + " pasangan.";
          selLeft = -1;
          if (matched >= cfg.pairs.length) {
            total += 10;
            api.award(total);
            out.textContent = "SEMUA PASANGAN BERES! +" + total + " 💗";
            api.confetti(30);
            api.replayBtn(stage);
          }
        } else {
          out.textContent = "Bukan pasangannya. Coba yang lain.";
          b.classList.add("wrong");
          api.timeout(function () { b.classList.remove("wrong"); }, 400);
        }
      });
      rightCol.appendChild(b);
    });
    api.played();
  }

  /* ---------------- MESIN: SUSUN URUTAN ---------------- */
  function engSequence(stage, api, cfg) {
    if (!cfg.items || !cfg.items.length) { api.out("Konten permainan belum siap. Coba lagi sebentar ya, Bebi."); return; }
    const items = cfg.items.slice();
    let phase = "show", progress = 0, total = 0, mistakes = 0;
    const out = api.out("Hafalkan urutan ini baik-baik…");
    const showRow = el("div", "w5-seq-show"); stage.appendChild(showRow);
    items.forEach(function (h) { const s = el("span", "w5-seq-item", h); showRow.appendChild(s); });
    const grid = el("div", "w5-tapgrid"); grid.style.display = "none"; stage.appendChild(grid);
    api.timeout(function () {
      phase = "play";
      showRow.style.display = "none";
      grid.style.display = "";
      out.textContent = "Sekarang ketuk dengan urutan yang sama seperti tadi!";
      shuffleA(items.map((h, i) => i)).forEach(function (ix) {
        const b = el("button", "w5-tile", items[ix]); b.type = "button";
        b.addEventListener("click", function () {
          if (phase !== "play" || b.classList.contains("found")) return;
          api.pop();
          if (ix === progress) {
            b.classList.add("found"); progress++; total += (cfg.ptsPer || 6);
            out.textContent = "Benar! " + progress + "/" + items.length;
            if (progress >= items.length) {
              phase = "done";
              api.award(total + 8);
              out.textContent = "URUTAN SEMPURNA! +" + (total + 8) + " 💗. Ingatan fotograﬁs!";
              api.confetti(35);
              api.replayBtn(stage);
            }
          } else {
            mistakes++;
            out.textContent = "Urutan ke-" + (progress + 1) + " bukan itu. Kesalahan: " + mistakes + "/3";
            if (mistakes >= 3) {
              phase = "done";
              api.award(total);
              out.textContent = "Tiga kali meleset — sesi selesai. +" + total + " 💗";
              api.replayBtn(stage);
            }
          }
        });
        grid.appendChild(b);
      });
    }, cfg.showMs || 3000);
    api.played();
  }

  /* ---------------- ekspor W5 ---------------- */
  const IMPLS = {};
  const loadedShelves = {};
  const loadingShelves = {};
  window.W5 = {
    registry: REG,
    impl: function (id, fn) { IMPLS[id] = fn; },
    eng: {
      quiz: engQuiz, memory: engMemory, catchIt: engCatch, balloon: engBalloon, whack: engWhack,
      tapGrid: engTapGrid, timing: engTiming, race: engRace, hangman: engHangman,
      unscramble: engUnscramble, typing: engTyping, wordsearch: engWordsearch, simon: engSimon,
      sortBins: engSortBins, slidePuzzle: engSlidePuzzle, spotDiff: engSpotDiff, deck: engDeck,
      pairs: engPairs, sequence: engSequence
    },
    open: function (id) { openGame(id); },
    impls: IMPLS
  };

  function loadShelf(shelf) {
    if (loadedShelves[shelf]) return Promise.resolve(true);
    if (loadingShelves[shelf]) return loadingShelves[shelf];
    loadingShelves[shelf] = new Promise(function (resolve) {
      const s = document.createElement("script");
      s.src = "arena/" + shelf + ".js?v=wave5";
      s.onload = function () { loadedShelves[shelf] = true; resolve(true); };
      s.onerror = function () { resolve(false); };
      document.body.appendChild(s);
    });
    return loadingShelves[shelf];
  }

  /* ---------------- hub UI ---------------- */
  let rootEl = null, gridEl = null, stageWrap = null, stageEl = null, stageTitle = null, curShelf = "kuis", searchTerm = "";
  function entryCard(entry) {
    const c = el("div", "tb-card w5-card");
    c.innerHTML = "<h3>" + entry.e + " " + esc(entry.name) + "</h3><p class=\"tb-desc\">" + esc(entry.desc) + "</p>";
    const b = el("button", "btn", "Main ▶️"); b.type = "button";
    b.addEventListener("click", function () { fxPop(); openGame(entry.id); });
    c.appendChild(b);
    return c;
  }
  function renderGrid() {
    if (!gridEl) return;
    gridEl.innerHTML = "";
    let list = REG;
    if (searchTerm) list = REG.filter(e => (e.name + " " + e.desc).toLowerCase().includes(searchTerm));
    else list = REG.filter(e => e.shelf === curShelf);
    if (!list.length) { gridEl.appendChild(el("p", "w5-small", "Nggak ketemu. Coba kata lain ya, Bebi.")); return; }
    list.slice(0, 60).forEach(e => gridEl.appendChild(entryCard(e)));
    if (list.length > 60) gridEl.appendChild(el("p", "w5-small", "Menampilkan 60 dari " + list.length + " — persempit pakai pencarian atau rak lain ya."));
  }
  function renderDaily() {
    const wrap = $("w5Daily");
    if (!wrap) return;
    const rnd = seedRand("w5harian" + todayKey());
    const picks = [];
    const shelvesCopy = SHELVES.map(s => s[0]);
    let guard = 0;
    while (picks.length < 3 && guard++ < 60) {
      const shelf = shelvesCopy[Math.floor(rnd() * shelvesCopy.length)];
      const pool = REG.filter(e => e.shelf === shelf);
      const cand = pool[Math.floor(rnd() * pool.length)];
      if (cand && !picks.includes(cand)) picks.push(cand);
    }
    wrap.innerHTML = "";
    wrap.appendChild(el("h3", "w5-daily-title", "🔥 Game Hari Ini — pilihan spesial buat Bebi:"));
    const row = el("div", "tb-grid");
    picks.forEach(e => row.appendChild(entryCard(e)));
    wrap.appendChild(row);
  }
  function openGame(id) {
    const entry = REG_BY_ID[id];
    if (!entry || !stageWrap || !stageEl) return;
    clearSession();
    session = { timers: [], intervals: [], entry: entry };
    stageWrap.style.display = "";
    stageEl.innerHTML = "";
    if (stageTitle) stageTitle.textContent = entry.e + " " + entry.name;
    stageWrap.scrollIntoView({ behavior: "smooth", block: "start" });
    const api = makeApi(entry, stageEl);
    const run = function () {
      const fn = IMPLS[id];
      if (!fn) { stageEl.appendChild(el("p", "tb-out", "Modul permainan gagal dimuat. Cek koneksi lalu coba lagi ya.")); return; }
      try { fn(stageEl, api); }
      catch (err) { stageEl.appendChild(el("p", "tb-out", "Ada error kecil di permainan ini. Coba permainan lain dulu ya, Bebi.")); }
    };
    if (IMPLS[id]) run();
    else {
      stageEl.appendChild(el("p", "tb-out", "Memuat permainan…"));
      loadShelf(entry.shelf).then(function (ok) {
        stageEl.innerHTML = "";
        if (ok) run();
        else stageEl.appendChild(el("p", "tb-out", "Modul permainan gagal dimuat. Cek koneksi lalu coba lagi ya."));
      });
    }
  }
  function closeGame() {
    clearSession();
    if (stageWrap) stageWrap.style.display = "none";
    if (stageEl) stageEl.innerHTML = "";
  }
  function init() {
    rootEl = $("w5Arena");
    if (!rootEl) return;
    // daftarkan Arena Raksasa ke rotasi Kejutan & Sorotan (wave4)
    try {
      if (window.W4 && W4.features && !W4.features.some(f => f.id === "w5arena")) {
        W4.features.push({ id: "w5arena", name: "Arena Raksasa", e: "🏟️", h: "Arena Raksasa" });
      }
    } catch (e) {}
    rootEl.innerHTML =
      '<div id="w5Daily"></div>' +
      '<div class="w5-shelves" id="w5Shelves"></div>' +
      '<input type="text" id="w5Search" class="w5-search" placeholder="🔎 Cari permainan… (total ' + REG.length + ' permainan baru!)" />' +
      '<div id="w5StageWrap" style="display:none"><div class="tb-card w5-stage-card">' +
      '<h3 id="w5StageTitle"></h3><div id="w5Stage"></div>' +
      '<button type="button" class="btn btn-ghost" id="w5Back">⬅️ Kembali ke Rak</button>' +
      "</div></div>" +
      '<div id="w5Grid" class="tb-grid"></div>';
    gridEl = $("w5Grid"); stageWrap = $("w5StageWrap"); stageEl = $("w5Stage"); stageTitle = $("w5StageTitle");
    const shelvesEl = $("w5Shelves");
    SHELVES.forEach(function (sh) {
      const count = REG.filter(e => e.shelf === sh[0]).length;
      const b = el("button", "w5-shelf" + (sh[0] === curShelf ? " active" : ""), sh[1] + " (" + count + ")");
      b.type = "button";
      b.addEventListener("click", function () {
        fxPop();
        curShelf = sh[0]; searchTerm = "";
        const si = $("w5Search"); if (si) si.value = "";
        shelvesEl.querySelectorAll(".w5-shelf").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        renderGrid();
      });
      shelvesEl.appendChild(b);
    });
    const search = $("w5Search");
    if (search) search.addEventListener("input", function () { searchTerm = search.value.trim().toLowerCase(); renderGrid(); });
    const back = $("w5Back");
    if (back) back.addEventListener("click", function () { fxPop(); closeGame(); });
    renderDaily();
    renderGrid();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
