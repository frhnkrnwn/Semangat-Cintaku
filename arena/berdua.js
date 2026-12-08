/* ============================================================
   ARENA RAKSASA — Rak BERDUA (22 entri)
   IDs: berdua-kartu-{6}, berdua-tod-{3}, berdua-duel-{6},
        berdua-ttt-{4}, berdua-roda, berdua-kompak-{2}
   ============================================================ */
(function () {
  "use strict";
  const W5 = window.W5; if (!W5) return;

  const KARTU = {
    kenangan: ["Foto kita yang paling kamu suka itu yang mana? Kenapa?", "Momen apa yang paling pengen kamu ulang dari kita?", "Pertama kali kamu ngerasa \u201Cwah, dia orangnya\u201D itu kapan?", "Chat kita yang mana yang masih suka kamu baca ulang?", "Tempat yang paling berkesan buat kita sejauh ini?", "Hal kecil apa dari aku yang ternyata paling kamu ingat?", "Kalau hari pertama kita kenal diulang, kamu mau ubah apa?", "Lagu apa yang langsung ngingetin kamu ke aku?", "Momen paling lucu kita yang bikin ngakak sampai sekarang?", "Foto awal kenal kita: apa yang kamu pikirin pas itu?"],
    makanan: ["Kalau cuma boleh makan satu jajanan selamanya pas sama aku, pilih apa?", "Bakso atau seblak buat date berikutnya?", "Warung mana yang pengen banget kamu ajak aku coba?", "Kamu tim es teh atau es jeruk pas makan bareng?", "Makanan apa yang selalu kamu pesankan buat aku?", "Kalau aku masak buat kamu, kamu pengen dimasakin apa?", "Camilan wajib pas kita jalan apa?", "Kamu lebih suka date makan di luar atau masak bareng di rumah?", "Minuman yang paling \u201Ckita banget\u201D apa?", "Kalau ada food truck kita berdua, jualan apa?"],
    jalan: ["Kalau bisa teleport sekarang, kita jalan ke mana?", "Braga lagi atau coba tempat baru? Kenapa?", "Liburan impian kita versi hemat itu kayak apa?", "Kamu lebih suka jalan pagi atau jalan malam sama aku?", "Di kendaraan, kamu tim nyetir atau tim nemenin sambil nyanyi?", "Tempat di kota ini yang belum pernah kita datangi bareng?", "Kalau hujan pas kita jalan, kamu tim neduh sambil jajan atau terobos?", "Foto jalan-jalan kita yang paling estetik menurutmu?", "Kamu pengen foto kita di landmark mana suatu hari nanti?", "Road trip kita: playlist-nya isi lagu apa aja?"],
    impian: ["Lima tahun lagi, kamu bayangin kita lagi apa?", "Rumah impian kita halamannya mau diisi apa?", "Kalau kita punya usaha bareng, usahanya apa?", "Satu mimpi kamu yang pengen aku bantu wujudkan?", "Kota mana yang pengen kita tinggali suatu hari?", "Kalau dapat rezeki nomplok, hal pertama buat kita apa?", "Tradisi tahunan apa yang pengen kita punya?", "Di hari tua nanti, kamu pengen kita dikenang sebagai pasangan yang gimana?", "Satu hal yang pengen kita pelajari bareng?", "Kalau ada kapsul waktu buat kita, kamu mau isi apa?"],
    andaikata: ["Kalau kita jadi Bubu & Dudu beneran, siapa jadi siapa?", "Kalau bisa tukeran hidup sehari sama aku, kamu mau ngapain?", "Kalau kita menang undian liburan, kamu pilih gunung atau pantai?", "Kalau cuma boleh ngomong pakai bahasa botil sehari, sanggup nggak?", "Kalau kita punya kekuatan super berdua, maunya apa?", "Kalau hari ini diulang 100 kali kayak film, kamu bosan nggak sama aku?", "Kalau kita buka kafe, nama kafenya apa?", "Kalau kucing kita bisa ngomong, dia bakal bilang apa soal kita?", "Kalau waktu bisa berhenti 1 jam, kita pakai buat apa?", "Kalau kita jadi karakter game, kelas kita apa?"],
    apresiasi: ["Sebut satu hal dari aku yang kamu syukuri minggu ini.", "Pujian apa yang paling pengen kamu dengar dari aku hari ini?", "Hal baik apa yang kamu lihat aku lakukan akhir-akhir ini?", "Satu sifatku yang paling kamu andalkan?", "Kapan terakhir kamu ngerasa paling aku sayang? Ceritain.", "Satu hal kecil yang aku lakukan tapi efeknya besar buat kamu?", "Kalau harus kasih aku penghargaan, kategorinya apa?", "Bagian dari hubungan kita yang paling kamu banggakan?", "Satu terima kasih yang belum sempat kamu ucapkan?", "Doa baik apa yang kamu mau aku dengar hari ini?"]
  };
  Object.keys(KARTU).forEach(function (pack) {
    W5.impl("berdua-kartu-" + pack, function (stage, api) {
      W5.eng.deck(stage, api, { cards: api.shuffle(KARTU[pack]), need: 5, ptsPer: 6, label: "Ambil kartu, jawab bareng-bareng (atau di hati juga boleh). 5 kartu = selesai!" });
    });
  });

  const TOD = {
    manis: { truth: ["Kapan terakhir kamu senyum gara-gara aku?", "Hal paling manis yang pernah aku bilang ke kamu?", "Bagian wajahku yang paling kamu suka?", "Kalau aku lagi sedih, kamu biasanya ngapain?", "Satu kebiasaanku yang diam-diam kamu suka?"], dare: ["Peyuk aku (atau bantal) 10 detik penuh.", "Bilang \u201Caku sayang kamu\u201D pakai bahasa botil.", "Tatap mata aku 15 detik tanpa ketawa.", "Nyanyikan satu baris lagu buat aku.", "Pijat bahu aku 30 detik."] },
    berani: { truth: ["Pernah nggak kamu cemburu diam-diam? Kapan?", "Hal paling berani yang pernah kamu lakukan buat kita?", "Satu hal yang pengen kamu ubah dari cara kita berantem?", "Kapan kamu paling ngerasa jauh dari aku?", "Rahasia kecil apa yang belum pernah kamu cerita?"], dare: ["Telepon/Chat aku sekarang: \u201Ctanen.\u201D", "Kirim satu foto selfie paling gemas ke aku.", "Tulis namaku di tanganmu, foto, kirim.", "Joget 15 detik pakai lagu favorit kita.", "Janji satu kencan dadakan minggu ini."] },
    bubu: { truth: ["Kalau kamu jadi Bubu, hal pertama yang kamu lakukan?", "Kamu lebih mirip Bubu atau Dudu? Kenapa?", "Mood stiker Bubu Dudu yang paling kamu banget hari ini?", "Kalau Dudu ngambek, Bubu harus ngapain menurutmu?", "Stiker kita yang paling sering kamu kirim itu yang mana?"], dare: ["Tirukan ekspresi Bubu paling gemas yang kamu bisa.", "Kasih tutu (atau air) ke pasangan sambil bilang \u201Cnum tutu dulu\u201D.", "Bobok pura-pura 10 detik di bahu aku.", "Gambar Bubu & Dudu pakai jari di udara.", "Peluk bergaya Bubu-Dudu: nempel terus 20 detik."] }
  };
  Object.keys(TOD).forEach(function (pack) {
    W5.impl("berdua-tod-" + pack, function (stage, api) {
      const cards = [];
      TOD[pack].truth.forEach(t => cards.push("💬 TRUTH: " + t));
      TOD[pack].dare.forEach(d => cards.push("🔥 DARE: " + d));
      W5.eng.deck(stage, api, { cards: api.shuffle(cards), need: 5, ptsPer: 6, label: "Truth atau dare versi aman. Ambil kartu, kerjakan/jawab, lanjut!" });
    });
  });

  /* ---------- duel-duel ---------- */
  function suitPlay(choices, beats, label) {
    return function (stage, api) {
      const out = api.out(label + " Best of 5 lawan Dudu!");
      const box = api.el("div", "w5-dice2", "✊"); stage.appendChild(box);
      const row = api.el("div", "btn-row"); stage.appendChild(row);
      let me = 0, ai = 0, over = false;
      choices.forEach(function (c) {
        const b = api.el("button", "btn", c[1] + " " + c[0]); b.type = "button";
        b.addEventListener("click", function () {
          if (over) return;
          api.pop();
          const mine = c[0], theirs = api.pick(choices)[0];
          box.textContent = c[1] + " vs " + choices.find(x => x[0] === theirs)[1];
          if (mine === theirs) out.textContent = "Seri! Kamu " + me + " — " + ai + " Dudu.";
          else if (beats[mine] === theirs) { me++; out.textContent = mine + " ngalahin " + theirs + "! Kamu " + me + " — " + ai + " Dudu."; }
          else { ai++; out.textContent = theirs + " ngalahin " + mine + ". Kamu " + me + " — " + ai + " Dudu."; }
          if (me >= 3 || ai >= 3) {
            over = true;
            const win = me > ai;
            api.award(win ? 40 : 15);
            out.textContent = win ? "MENANG suit " + me + "—" + ai + "! +40 💗" : "Dudu menang suit " + ai + "—" + me + ". +15 💗";
            if (win) api.confetti(35);
            api.replayBtn(stage);
          }
        });
        row.appendChild(b);
      });
      api.played();
    };
  }
  W5.impl("berdua-duel-suit", suitPlay(
    [["gunting", "✌️"], ["batu", "✊"], ["kertas", "🖐️"]],
    { gunting: "kertas", kertas: "batu", batu: "gunting" },
    "Suit klasik: gunting > kertas > batu > gunting."));
  W5.impl("berdua-duel-suithewan", suitPlay(
    [["semut", "🐜"], ["gajah", "🐘"], ["orang", "🧍"]],
    { semut: "gajah", gajah: "orang", orang: "semut" },
    "Suit hewan: semut > gajah > orang > semut."));

  W5.impl("berdua-duel-koin", function (stage, api) {
    const out = api.out("8 lemparan koin. Tebak tiap lemparan: Kepala 💗 atau Ekor 🐻. Makin banyak benar, makin besar poin!");
    const box = api.el("div", "w5-dice2", "🪙"); stage.appendChild(box);
    const row = api.el("div", "btn-row"); stage.appendChild(row);
    let n = 0, right = 0, over = false;
    [["Kepala 💗", "K"], ["Ekor 🐻", "E"]].forEach(function (opt) {
      const b = api.el("button", "btn", opt[0]); b.type = "button";
      b.addEventListener("click", function () {
        if (over) return;
        api.pop();
        const flip = Math.random() < 0.5 ? "K" : "E";
        box.textContent = flip === "K" ? "💗" : "🐻";
        n++; if (flip === opt[1]) right++;
        out.textContent = "Lemparan " + n + "/8 — benar " + right + ".";
        if (n >= 8) {
          over = true;
          const pts = right * 7 + (right >= 7 ? 10 : 0);
          api.award(pts);
          out.textContent = "Beres! Benar " + right + "/8. +" + pts + " 💗. " + (right >= 7 ? "Dukun koin resmi!" : "Feeling koinmu lumayan!");
          api.replayBtn(stage);
        }
      });
      row.appendChild(b);
    });
    api.played();
  });

  W5.impl("berdua-duel-dadukecil", function (stage, api) {
    const out = api.out("Dua dadu dilempar. Tebak jumlahnya: Kecil (2-6), Pas (7), atau Besar (8-12). 6 ronde!");
    const box = api.el("div", "w5-dice2", "🎲🎲"); stage.appendChild(box);
    const row = api.el("div", "btn-row"); stage.appendChild(row);
    let n = 0, score = 0, over = false;
    [["Kecil 2-6", "K"], ["Pas 7", "P"], ["Besar 8-12", "B"]].forEach(function (opt) {
      const b = api.el("button", "btn", opt[0]); b.type = "button";
      b.addEventListener("click", function () {
        if (over) return;
        api.pop();
        const d1 = 1 + Math.floor(Math.random() * 6), d2 = 1 + Math.floor(Math.random() * 6), sum = d1 + d2;
        const real = sum === 7 ? "P" : (sum < 7 ? "K" : "B");
        box.textContent = "🎲 " + d1 + " + " + d2 + " = " + sum;
        n++;
        if (real === opt[1]) { const p = real === "P" ? 14 : 8; score += p; out.textContent = "TEBAKAN BENAR! +" + p + ". Ronde " + n + "/6, skor " + score; }
        else out.textContent = "Meleset, keluarnya " + sum + ". Ronde " + n + "/6, skor " + score;
        if (n >= 6) { over = true; api.award(score); out.textContent += " — SELESAI! Total +" + score + " 💗"; api.replayBtn(stage); }
      });
      row.appendChild(b);
    });
    api.played();
  });

  W5.impl("berdua-duel-tambang", function (stage, api) {
    const out = api.out("Klik tombolmu secepat-cepatnya buat narik tambang ke sisimu sebelum Dudu narik balik!");
    const bar = api.el("div", "w5-tug"); const marker = api.el("div", "w5-tugmark", "🎀"); bar.appendChild(marker); stage.appendChild(bar);
    const b = api.el("button", "btn btn-big", "TARIK! 🪢"); b.type = "button"; stage.appendChild(b);
    let pos = 50, over = false;
    marker.style.left = pos + "%";
    const iv = api.timer(function () {
      if (over) return;
      pos = Math.min(97, pos + 1.6);
      marker.style.left = pos + "%";
      if (pos >= 97) { over = true; api.award(12); out.textContent = "Dudu menang tarik tambang. +12 💗. Klikmu kurang ngebut!"; api.replayBtn(stage); }
    }, 300);
    b.addEventListener("click", function () {
      if (over) return;
      api.pop();
      pos = Math.max(3, pos - 3.2);
      marker.style.left = pos + "%";
      if (pos <= 3) { over = true; clearInterval(iv); api.award(42); out.textContent = "MENANG tarik tambang! +42 💗. Jempolmu juara!"; api.confetti(35); api.replayBtn(stage); }
    });
    api.played();
  });

  W5.impl("berdua-duel-jempol", function (stage, api) {
    const out = api.out("Balap jempol: ketuk tombolmu sampai 30! Farhan-bot ikut balapan. Duluan sampai 30 menang.");
    const counts = api.el("div", "w5-dice2", "Bebi 0 — 0 Farhan"); stage.appendChild(counts);
    const row = api.el("div", "btn-row"); stage.appendChild(row);
    let me = 0, him = 0, over = false;
    const iv = api.timer(function () {
      if (over) return;
      him++; counts.textContent = "Bebi " + me + " — " + him + " Farhan";
      if (him >= 30) { over = true; api.award(12); out.textContent = "Farhan-bot duluan 30. +12 💗. Jempolmu pemanasan dulu ya."; api.replayBtn(stage); }
    }, 340);
    const b = api.el("button", "btn btn-big", "👍 KETUK!"); b.type = "button"; row.appendChild(b);
    b.addEventListener("click", function () {
      if (over) return;
      me++; counts.textContent = "Bebi " + me + " — " + him + " Farhan";
      if (me >= 30) { over = true; clearInterval(iv); api.award(40); out.textContent = "MENANG balap jempol! +40 💗. Farhan-bot sampai ngos-ngosan."; api.confetti(35); api.replayBtn(stage); }
    });
    api.played();
  });

  /* ---------- tic-tac-toe ---------- */
  function tttPlay(mode) {
    return function (stage, api) {
      const out = api.out(mode === "lokal" ? "Main berdua di satu layar: 💗 jalan duluan, 🐻 kedua." : "Kamu 💗, Dudu 🐻. Tiga sejajar menang!");
      const grid = api.el("div", "w5-ttt"); stage.appendChild(grid);
      let board = Array(9).fill(""), turn = "💗", over = false;
      const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
      function win(b) { for (const L of LINES) if (b[L[0]] && L.every(i => b[i] === b[L[0]])) return b[L[0]]; return null; }
      function aiMove() {
        const empty = board.map((v, i) => v ? null : i).filter(v => v !== null);
        if (!empty.length) return;
        if (mode === "pintar") {
          for (const c of empty) { const t = board.slice(); t[c] = "🐻"; if (win(t)) { board[c] = "🐻"; return; } }
          for (const c of empty) { const t = board.slice(); t[c] = "💗"; if (win(t)) { board[c] = "🐻"; return; } }
          if (!board[4]) { board[4] = "🐻"; return; }
        }
        board[api.pick(empty)] = "🐻";
      }
      function render() {
        grid.innerHTML = "";
        board.forEach(function (v, i) {
          const c = api.el("button", "w5-cell", v || "·"); c.type = "button";
          c.addEventListener("click", function () {
            if (over || board[i]) return;
            api.pop();
            board[i] = turn;
            if (finish()) { render(); return; }
            if (mode === "lokal") { turn = turn === "💗" ? "🐻" : "💗"; out.textContent = "Giliran " + turn; render(); return; }
            aiMove();
            finish(); render();
          });
          grid.appendChild(c);
        });
      }
      function finish() {
        const w = win(board);
        const full = board.every(v => v);
        if (!w && !full) return false;
        over = true;
        if (w === "💗") { api.award(35); out.textContent = "💗 MENANG! +35 💗 🎉"; api.confetti(30); }
        else if (w === "🐻") { api.award(mode === "lokal" ? 35 : 10); out.textContent = mode === "lokal" ? "🐻 MENANG! +35 💗 🎉" : "Dudu menang. +10 💗."; }
        else { api.award(18); out.textContent = "Seri! +18 💗. Sama kuat, sama sayang."; }
        api.replayBtn(stage);
        return true;
      }
      api.played(); render();
    };
  }
  W5.impl("berdua-ttt-mudah", tttPlay("mudah"));
  W5.impl("berdua-ttt-pintar", tttPlay("pintar"));
  W5.impl("berdua-ttt-lokal", tttPlay("lokal"));
  W5.impl("berdua-ttt-empat", function (stage, api) {
    const out = api.out("Papan 4x4, cukup 3 sejajar buat menang. Kamu 💗, Dudu 🐻.");
    const grid = api.el("div", "w5-ttt4"); stage.appendChild(grid);
    let board = Array(16).fill(""), over = false;
    const LINES = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) LINES.push([r * 4 + c, r * 4 + c + 1, r * 4 + c + 2]);
    for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) LINES.push([r * 4 + c, (r + 1) * 4 + c, (r + 2) * 4 + c]);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { LINES.push([r * 4 + c, (r + 1) * 4 + c + 1, (r + 2) * 4 + c + 2]); LINES.push([r * 4 + c + 2, (r + 1) * 4 + c + 1, (r + 2) * 4 + c]); }
    function win(b) { for (const L of LINES) if (b[L[0]] && L.every(i => b[i] === b[L[0]])) return b[L[0]]; return null; }
    function render() {
      grid.innerHTML = "";
      board.forEach(function (v, i) {
        const c = api.el("button", "w5-cell", v || "·"); c.type = "button";
        c.addEventListener("click", function () {
          if (over || board[i]) return;
          api.pop(); board[i] = "💗";
          if (finish()) { render(); return; }
          const empty = board.map((x, j) => x ? null : j).filter(x => x !== null);
          if (empty.length) board[api.pick(empty)] = "🐻";
          finish(); render();
        });
        grid.appendChild(c);
      });
    }
    function finish() {
      const w = win(board);
      if (!w && !board.every(v => v)) return false;
      over = true;
      if (w === "💗") { api.award(38); out.textContent = "MENANG 3 sejajar di papan besar! +38 💗 🎉"; api.confetti(35); }
      else if (w === "🐻") { api.award(10); out.textContent = "Dudu menang. +10 💗."; }
      else { api.award(18); out.textContent = "Seri! +18 💗."; }
      api.replayBtn(stage);
      return true;
    }
    api.played(); render();
  });

  /* ---------- roda + kompak ---------- */
  W5.impl("berdua-roda-panggilan", function (stage, api) {
    const NAMES = ["Bebi", "Mi Amor", "Cayang", "Bebi Bubu", "Sayangku", "Manisku", "Bidadariku", "Kesayanganku", "Bebi Gemas", "Nona Tutu", "Ratu Hatiku", "Pemilik Senyum Braga"];
    const out = api.out("Putar rodanya — hari ini Farhan manggil kamu apa?");
    const box = api.el("div", "w5-dice2", "🎡"); stage.appendChild(box);
    const b = api.btn("Putar Roda 🎡", function () {
      let ticks = 0;
      const target = api.pick(NAMES);
      const iv = api.timer(function () {
        box.textContent = api.pick(NAMES);
        if (++ticks > 14) {
          clearInterval(iv);
          box.textContent = "💗 " + target + " 💗";
          api.award(10);
          out.textContent = "Hari ini panggilannya: " + target + "! +10 💗. Catat ya, jangan protes. 😌";
          api.hearts(5);
        }
      }, 90);
    });
    stage.appendChild(b);
    api.played();
  });

  const KOMPAK = {
    makanan: [
      ["Kalau date makan, Farhan bakal pilih apa buat Bebi?", ["Bakso", "Seblak", "Ayam geprek", "Es krim"], "Bakso"],
      ["Minuman yang Farhan pesankan pas di Braga?", ["Es teh manis", "Kopi susu", "Es jeruk", "Air mineral"], "Es teh manis"],
      ["Jajanan yang menurut Farhan paling Bebi banget?", ["Boba", "Martabak", "Cilok", "Dimsum"], "Boba"],
      ["Farhan tim makan pedas atau nggak?", ["Pedas sedang", "Pedas banget", "Nggak pedas", "Tergantung mood"], "Pedas sedang"],
      ["Kalau Bebi ngambek, Farhan suapin apa?", ["Es krim", "Bakso", "Cokelat", "Apa pun yang ada"], "Es krim"]
    ],
    jalan: [
      ["Tempat jalan favorit Farhan bareng Bebi?", ["Braga", "Mall", "Taman kota", "Stasiun"], "Braga"],
      ["Farhan lebih suka jalan kapan?", ["Sore ke malam", "Pagi", "Siang bolong", "Tengah malam"], "Sore ke malam"],
      ["Di jalan, Farhan paling sering ngapain?", ["Fotoin Bebi", "Beli jajan", "Pegangan tangan", "Semua benar"], "Semua benar"],
      ["Kendaraan favorit buat jalan berdua?", ["Motor Beat kesayangan", "Mobil", "Kereta", "Jalan kaki"], "Motor Beat kesayangan"],
      ["Kalau hujan di tengah jalan, Farhan bakal?", ["Neduh sambil jajan", "Terobos aja", "Pulang langsung", "Pesan ojek online"], "Neduh sambil jajan"]
    ]
  };
  Object.keys(KOMPAK).forEach(function (pack) {
    W5.impl("berdua-kompak-" + pack, function (stage, api) {
      let idx = 0, score = 0;
      const qs = KOMPAK[pack];
      const out = api.out("Jawab sesuai tebakanmu tentang jawaban Farhan. 5 soal!");
      const box = api.el("div", "w5-qbox"); stage.appendChild(box);
      function next() {
        if (idx >= qs.length) {
          const pts = score * 9 + (score === 5 ? 15 : 0);
          api.award(pts);
          out.textContent = "Kamu hafal Farhan " + score + "/5! +" + pts + " 💗. " + (score === 5 ? "Kompak sempurna — kalian emang satu frekuensi." : "Lumayan kompak! Sisanya tanya langsung ke orangnya.");
          box.innerHTML = "";
          api.replayBtn(stage);
          return;
        }
        const q = qs[idx];
        box.innerHTML = "";
        box.appendChild(api.el("p", "w5-q", q[0]));
        api.shuffle(q[1].map((_, i) => i)).forEach(function (oi) {
          const b = api.el("button", "btn w5-opt", q[1][oi]); b.type = "button";
          b.addEventListener("click", function () {
            api.pop();
            if (q[1][oi] === q[2]) { score++; out.textContent = "BENAR! Itu jawaban Farhan. Skor " + score; }
            else out.textContent = "Bukan — Farhan jawabnya \u201C" + q[2] + "\u201D. Skor " + score;
            idx++;
            api.timeout(next, 500);
          });
          box.appendChild(b);
        });
      }
      api.played();
      next();
    });
  });
})();
