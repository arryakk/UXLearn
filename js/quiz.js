<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tantangan Quiz - UXLearn</title>
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/kids-theme.css">
  <style>
    .quiz-wrapper { max-width: 800px; margin: 30px auto 60px; padding: 0 20px; }
    .quiz-box {
      background: #FFFFFF;
      border: 3px solid var(--navy);
      border-radius: 28px;
      padding: 32px;
      box-shadow: 8px 8px 0px var(--navy);
    }
    .option-btn {
      display: block;
      width: 100%;
      text-align: left;
      padding: 16px 20px;
      margin-bottom: 12px;
      background: #F8FAFC !important;
      font-size: 16px;
      font-weight: 700;
    }
    .option-btn:hover { background: var(--yellow) !important; }
  </style>
</head>
<body>
  <nav class="navbar">
    <a class="logo" href="index.html">UX<span>Learn.</span> 🎨</a>
    <div class="nav-actions">
      <a class="btn btn-light" href="index.html">← Menu Utama</a>
      <a class="btn btn-primary" href="game.html">🎮 Mini Game</a>
    </div>
  </nav>

  <main class="quiz-wrapper">
    <div class="quiz-box" id="quizBox">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
        <span class="tag" id="qProgress">SOAL 1 DARI 5</span>
        <span class="kids-streak-badge">⭐ Skor: <b id="qScore">0</b></span>
      </div>
      <h2 id="qTitle" style="font-size: 24px; margin-bottom: 20px;">Memuat soal...</h2>
      <div id="qOptions"></div>
    </div>
  </main>

  <script>
    const quizData = [
      {
        q: "1. Bagian dari desain yang fokus pada warna tombol, ikon, dan tampilan visual disebut...",
        opts: ["A. User Interface (UI)", "B. User Experience (UX)", "C. Database", "D. Wireframe"],
        ans: 0
      },
      {
        q: "2. Sketsa kasar kotak-kotak sebelum aplikasi diberi warna dan gambar disebut...",
        opts: ["A. Prototype", "B. Tipografi", "C. Wireframe", "D. Persona"],
        ans: 2
      },
      {
        q: "3. Apa tujuan utama dari User Experience (UX)?",
        opts: ["A. Bikin tulisan warna-warni", "B. Bikin pengguna nyaman dan tidak bingung", "C. Menambah banyak iklan", "D. Memperberat aplikasi"],
        ans: 1
      },
      {
        q: "4. Kartu profil karakter khayalan yang mewakili calon pengguna aplikasi disebut...",
        opts: ["A. User Persona", "B. Usability Testing", "C. Kontras Warna", "D. Whitespace"],
        ans: 0
      },
      {
        q: "5. Tahap mengajak teman mencoba langsung aplikasi buatan kita untuk melihat kemudahannya adalah...",
        opts: ["A. Sihir Warna", "B. Menyusun Lego", "C. Usability Testing", "D. Coding HTML"],
        ans: 2
      }
    ];

    let idx = 0;
    let score = 0;

    function renderQuiz() {
      const item = quizData[idx];
      document.getElementById("qProgress").innerText = `SOAL ${idx + 1} DARI ${quizData.length}`;
      document.getElementById("qTitle").innerText = item.q;
      const optBox = document.getElementById("qOptions");
      optBox.innerHTML = "";
      item.opts.forEach((text, i) => {
        const btn = document.createElement("button");
        btn.className = "btn option-btn";
        btn.innerText = text;
        btn.onclick = () => {
          if (i === item.ans) score += 20;
          document.getElementById("qScore").innerText = score;
          idx++;
          if (idx < quizData.length) {
            renderQuiz();
          } else {
            document.getElementById("quizBox").innerHTML = `
              <div style="text-align:center;">
                <div style="font-size: 72px;">${score >= 80 ? '🏆🎉' : '🌟👏'}</div>
                <h1>Quiz Selesai!</h1>
                <h2>Skor Akhir Kamu: ${score} / 100</h2>
                <p style="font-weight:700;">${score >= 80 ? 'Luar biasa! Kamu resmi jadi Jagoan UI/UX Cilik!' : 'Hebat! Yuk baca misi lagi biar dapet nilai 100!'}</p><br>
                <button class="btn btn-primary" onclick="location.reload()">🔄 Ulangi Quiz</button>
                <a class="btn btn-light" href="index.html">🏠 Balik ke Menu Utama</a>
              </div>
            `;
          }
        };
        optBox.appendChild(btn);
      });
    }

    renderQuiz();
  </script>
</body>
</html>