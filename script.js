// Data Ringkasan Materi sesuai Kisi-kisi
const materiData = [
  {
    topik: "Berfikir Komputasional",
    bobot: "2 Soal",
    accent: "pink-accent",
    items: [
      { judul: "Dekomposisi", desc: "Memecah masalah besar dan rumit menjadi bagian-bagian kecil yang lebih sederhana agar mudah dipahami dan diselesaikan." },
      { judul: "Algoritma", desc: "Urutan langkah-langkah yang logis dan teratur untuk menyelesaikan suatu masalah." },
      { judul: "Pengenalan Pola", desc: "Proses mencari dan mengenali kesamaan atau pola dari suatu masalah agar lebih mudah diselesaikan." },
      { judul: "Abstraksi", desc: "Proses mengambil informasi yang penting saja dan mengabaikan hal-hal yang tidak diperlukan." }
    ]
  },
  {
    topik: "Searching",
    bobot: "2 Soal",
    accent: "blue-accent",
    items: [
      { judul: "Linear Searching", desc: "Mencari data satu per satu dari awal hingga data yang ingin dicari ditemukan." },
      { judul: "Binary Searching", desc: "Mencari data dengan membagi data menjadi 2 ruang secara berulang sampai data ditemukan. Syarat wajib: data harus sudah terurut." }
    ]
  },
  {
    topik: "Sorting",
    bobot: "2 Soal",
    accent: "pink-accent",
    items: [
      { judul: "Bubble Sorting", desc: "Membandingkan dua angka berdekatan, lalu menukarnya jika urutannya salah hingga semua data tersusun benar." },
      { judul: "Selection Sorting", desc: "Mencari nilai terkecil dari kumpulan data, lalu menukarnya ke posisi paling depan secara berulang." },
      { judul: "Insertion Sorting", desc: "Mengambil satu angka, kemudian menyisipkannya ke posisi yang tepat sesuai urutan." },
      { judul: "Ascending & Descending", desc: "Ascending: terkecil ke terbesar (A-Z). Descending: terbesar ke terkecil (Z-A)." }
    ]
  },
  {
    topik: "Hardware Komputer",
    bobot: "3 Soal",
    accent: "blue-accent",
    items: [
      { judul: "Perangkat Input", desc: "Perangkat yang memasukkan data ke komputer. Contoh: mouse, keyboard, scanner." },
      { judul: "Perangkat Output", desc: "Hasil akhir dari proses/perintah yang dikeluarkan komputer setelah mengolah data. Contoh: monitor, proyektor, speaker, printer." }
    ]
  },
  {
    topik: "CPU Scheduling Round Robin",
    bobot: "3 Soal",
    accent: "pink-accent",
    items: [
      { judul: "Round Robin", desc: "Metode penjadwalan proses pada sistem operasi dengan memberikan waktu kerja bergantian kepada setiap proses dalam jangka waktu tertentu." },
      { judul: "Time Quantum", desc: "Batas waktu maksimal yang diberikan kepada setiap proses untuk menggunakan CPU dalam metode Round Robin." }
    ]
  },
  {
    topik: "Aplikasi Word",
    bobot: "4 Soal",
    accent: "blue-accent",
    items: [
      { judul: "Shortcut Format Teks", desc: "Bold (Ctrl + B) untuk menebalkan, Italic (Ctrl + I) untuk memiringkan, Underline (Ctrl + U) untuk menggarisbawahi." },
      { judul: "Numbering & Superscript", desc: "Numbering untuk membuat daftar bernomor otomatis; Superscript untuk format pangkat pada bilangan/teks." },
      { judul: "Line Break (Shift + Enter)", desc: "Membuat baris baru tanpa membuat paragraf baru." }
    ]
  }
];

// Bank Soal Interaktif (18 Soal proporsional sesuai kisi-kisi)
const questionBank = [
  // Berfikir Komputasional
  {
    topic: "Berfikir Komputasional",
    question: "Saat merancang aplikasi kasir sekolah, Rina membagi tugas menjadi modul login, modul transaksi, dan modul laporan stok. Penerapan berpikir komputasional yang dilakukan Rina adalah...",
    options: ["Abstraksi", "Dekomposisi", "Pengenalan Pola", "Algoritma"],
    answer: 1,
    explanation: "Dekomposisi adalah memecah masalah besar dan rumit menjadi bagian-bagian kecil yang lebih sederhana."
  },
  {
    topic: "Berfikir Komputasional",
    question: "Ketika membuat peta jalur evakuasi sekolah, siswa hanya menggambar denah ruangan, tangga, dan pintu keluar tanpa menggambar warna cat dinding atau merek meja. Langkah ini disebut...",
    options: ["Algoritma", "Dekomposisi", "Abstraksi", "Pengenalan Pola"],
    answer: 2,
    explanation: "Abstraksi mengambil informasi penting saja dan mengabaikan detail yang tidak diperlukan."
  },
  // Searching
  {
    topic: "Searching",
    question: "Syarat mutlak agar algoritma Binary Searching dapat dijalankan dengan benar pada sekumpulan data adalah...",
    options: ["Jumlah data harus genap", "Data wajib sudah dalam keadaan terurut", "Data tidak boleh memiliki angka negatif", "Data harus dicari dari indeks paling belakang"],
    answer: 1,
    explanation: "Binary Searching membagi ruang pencarian menjadi dua bagian sehingga data wajib sudah terurut."
  },
  {
    topic: "Searching",
    question: "Metode pencarian yang memeriksa elemen data satu per satu secara berurutan mulai dari awal hingga target ditemukan disebut...",
    options: ["Binary Searching", "Selection Searching", "Linear Searching", "Bubble Searching"],
    answer: 2,
    explanation: "Linear Searching mencari data satu per satu hingga data yang dicari ditemukan."
  },
  // Sorting
  {
    topic: "Sorting",
    question: "Algoritma pengurutan yang bekerja dengan membandingkan dua data yang berdekatan lalu menukarnya jika posisinya salah disebut...",
    options: ["Insertion Sorting", "Selection Sorting", "Bubble Sorting", "Binary Sorting"],
    answer: 2,
    explanation: "Bubble Sorting membandingkan dua elemen bersebelahan dan menukarnya jika urutannya salah."
  },
  {
    topic: "Sorting",
    question: "Daftar nama siswa diurutkan dari huruf Z menuju huruf A. Jenis pengurutan ini disebut...",
    options: ["Ascending", "Descending", "Linear", "Quantum"],
    answer: 1,
    explanation: "Descending mengurutkan data dari terbesar ke terkecil, atau abjad Z ke A."
  },
  {
    topic: "Sorting",
    question: "Metode pengurutan yang mencari nilai terkecil dari kumpulan data lalu menukarnya ke posisi paling depan secara berulang adalah...",
    options: ["Selection Sorting", "Bubble Sorting", "Insertion Sorting", "Round Robin"],
    answer: 0,
    explanation: "Selection Sorting memilih nilai terkecil lalu menempatkannya di posisi depan secara bertahap."
  },
  // Hardware Komputer
  {
    topic: "Hardware Komputer",
    question: "Manakah kelompok perangkat keras berikut yang seluruhnya berfungsi sebagai perangkat Input?",
    options: ["Keyboard, Mouse, Scanner", "Monitor, Printer, Speaker", "Scanner, Proyektor, Mouse", "Keyboard, Monitor, Speaker"],
    answer: 0,
    explanation: "Keyboard, mouse, dan scanner memasukkan data ke dalam komputer."
  },
  {
    topic: "Hardware Komputer",
    question: "Perangkat keras yang menampilkan hasil pengolahan data komputer ke layar lebar untuk presentasi di kelas adalah...",
    options: ["Scanner", "Proyektor", "Keyboard", "Mouse"],
    answer: 1,
    explanation: "Proyektor adalah perangkat output yang menampilkan hasil proses visual dari komputer."
  },
  {
    topic: "Hardware Komputer",
    question: "Perbedaan utama antara perangkat Input dan perangkat Output adalah...",
    options: [
      "Input mengeluarkan suara, Output memasukkan teks",
      "Input memasukkan data ke komputer, Output menghasilkan keluaran hasil olahan data",
      "Input selalu terhubung nirkabel, Output selalu memakai kabel",
      "Input hanya berupa perangkat lunak, Output berupa perangkat keras"
    ],
    answer: 1,
    explanation: "Input bertugas memasukkan data, sedangkan Output menampilkan/mengeluarkan hasil akhir pengolahan."
  },
  // CPU Scheduling Round Robin
  {
    topic: "CPU Scheduling Round Robin",
    question: "Dalam penjadwalan CPU Round Robin, batas waktu maksimal yang diberikan kepada setiap proses untuk menggunakan CPU secara bergantian disebut...",
    options: ["Burst Time", "Time Quantum", "Turnaround Time", "Response Delay"],
    answer: 1,
    explanation: "Time Quantum adalah jatah batas waktu yang diberikan kepada setiap proses dalam metode Round Robin."
  },
  {
    topic: "CPU Scheduling Round Robin",
    question: "Jika Time Quantum = 3 detik dan Proses P1 membutuhkan waktu CPU 7 detik, berapa sisa waktu P1 setelah putaran pertama selesai?",
    options: ["3 detik", "4 detik", "7 detik", "0 detik"],
    answer: 1,
    explanation: "Setelah memakai jatah 3 detik pada putaran pertama, sisa waktu P1 adalah 7 - 3 = 4 detik."
  },
  {
    topic: "CPU Scheduling Round Robin",
    question: "Bagaimana cara kerja utama metode CPU Scheduling Round Robin pada sistem operasi?",
    options: [
      "Menjalankan proses terpendek sampai selesai tanpa jeda",
      "Memberikan waktu kerja secara bergantian kepada setiap proses dalam jangka waktu tertentu",
      "Menjalankan proses terakhir yang masuk terlebih dahulu",
      "Menunggu semua proses selesai sebelum memberi hasil"
    ],
    answer: 1,
    explanation: "Round Robin membagi waktu kerja CPU secara bergantian kepada tiap proses berdasarkan Time Quantum."
  },
  // Aplikasi Word
  {
    topic: "Aplikasi Word",
    question: "Kombinasi tombol shortcut pada Microsoft Word untuk membuat teks menjadi miring (Italic) adalah...",
    options: ["Ctrl + B", "Ctrl + U", "Ctrl + I", "Shift + Enter"],
    answer: 2,
    explanation: "Ctrl + I digunakan untuk Italic, Ctrl + B untuk Bold, dan Ctrl + U untuk Underline."
  },
  {
    topic: "Aplikasi Word",
    question: "Fitur pada Microsoft Word yang digunakan untuk membuat daftar bernomor secara otomatis seperti 1, 2, 3 adalah...",
    options: ["Bullets", "Numbering", "Superscript", "Subscript"],
    answer: 1,
    explanation: "Numbering digunakan untuk membuat format list bernomor secara otomatis."
  },
  {
    topic: "Aplikasi Word",
    question: "Untuk menuliskan format pangkat pada bilangan matematika (contoh: 2³) di Microsoft Word, fitur yang dipakai adalah...",
    options: ["Underline", "Numbering", "Superscript", "Italic"],
    answer: 2,
    explanation: "Superscript digunakan untuk membuat huruf atau angka berukuran kecil di bagian atas (pangkat)."
  },
  {
    topic: "Aplikasi Word",
    question: "Jika ingin berpindah ke baris baru di dalam dokumen Word tanpa membuat paragraf baru, kombinasi tombol yang ditekan adalah...",
    options: ["Ctrl + Enter", "Shift + Enter", "Alt + Enter", "Ctrl + B"],
    answer: 1,
    explanation: "Shift + Enter menghasilkan line break (garis baru) dalam paragraf yang sama."
  },
  {
    topic: "Aplikasi Word",
    question: "Kombinasi tombol Ctrl + B dan Ctrl + U secara berurutan berfungsi untuk...",
    options: [
      "Menebalkan huruf dan menggarisbawahi huruf",
      "Memiringkan huruf dan menebalkan huruf",
      "Menggarisbawahi huruf dan membuat pangkat",
      "Membuat baris baru dan daftar nomor"
    ],
    answer: 0,
    explanation: "Ctrl + B adalah Bold (menebalkan huruf) dan Ctrl + U adalah Underline (menggarisbawahi huruf)."
  }
];

// Render Materi
const materiContainer = document.getElementById("materiContainer");
materiData.forEach((group) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="card-header ${group.accent}">
      <h3>${group.topik}</h3>
      <span class="tag">${group.bobot}</span>
    </div>
    <div class="card-body">
      ${group.items.map(item => `
        <div class="materi-item">
          <strong>${item.judul}</strong>
          <p>${item.desc}</p>
        </div>
      `).join("")}
    </div>
  `;
  materiContainer.appendChild(card);
});

// Navigasi Tab
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// ================= SIMULASI SEARCHING =================
let searchArray = [12, 19, 25, 34, 41, 58, 67, 73];
const searchArrayBox = document.getElementById("searchArrayBox");
const searchLog = document.getElementById("searchLog");

function renderSearchArray(highlights = {}) {
  searchArrayBox.innerHTML = "";
  searchArray.forEach((val, idx) => {
    const cell = document.createElement("div");
    cell.className = "array-cell";
    if (highlights[idx]) cell.classList.add(highlights[idx]);
    cell.innerHTML = `<span>${val}</span><small>idx ${idx}</small>`;
    searchArrayBox.appendChild(cell);
  });
}

document.getElementById("resetSearchBtn").addEventListener("click", () => {
  const nums = Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 10);
  nums.sort((a, b) => a - b);
  searchArray = [...new Set(nums)];
  while (searchArray.length < 8) {
    searchArray.push(searchArray[searchArray.length - 1] + 5);
  }
  document.getElementById("searchTarget").value = searchArray[Math.floor(Math.random() * searchArray.length)];
  renderSearchArray();
  searchLog.textContent = "Data terurut baru telah dibuat. Siap melakukan pencarian!";
});

document.getElementById("runSearchBtn").addEventListener("click", async () => {
  const target = Number(document.getElementById("searchTarget").value);
  const method = document.getElementById("searchMethod").value;
  let steps = 0;

  if (method === "linear") {
    for (let i = 0; i < searchArray.length; i++) {
      steps++;
      renderSearchArray({ [i]: "checking" });
      searchLog.textContent = `Langkah ${steps}: Memeriksa indeks ${i} (nilai ${searchArray[i]})...`;
      await new Promise(r => setTimeout(r, 450));
      if (searchArray[i] === target) {
        renderSearchArray({ [i]: "found" });
        searchLog.textContent = `Ditemukan! Angka ${target} ada di indeks ${i} dalam ${steps} langkah (Linear Search).`;
        return;
      }
    }
    renderSearchArray();
    searchLog.textContent = `Angka ${target} tidak ditemukan setelah memeriksa ${steps} elemen.`;
  } else {
    let low = 0;
    let high = searchArray.length - 1;
    while (low <= high) {
      steps++;
      const mid = Math.floor((low + high) / 2);
      const highlights = {};
      for (let k = 0; k < searchArray.length; k++) {
        if (k < low || k > high) highlights[k] = "dimmed";
      }
      highlights[mid] = "checking";
      renderSearchArray(highlights);
      searchLog.textContent = `Langkah ${steps}: Ruang [${low}..${high}], cek nilai tengah indeks ${mid} (${searchArray[mid]})...`;
      await new Promise(r => setTimeout(r, 650));

      if (searchArray[mid] === target) {
        renderSearchArray({ [mid]: "found" });
        searchLog.textContent = `Ditemukan! Angka ${target} ada di indeks ${mid} hanya dalam ${steps} langkah (Binary Search).`;
        return;
      } else if (searchArray[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    renderSearchArray();
    searchLog.textContent = `Angka ${target} tidak ditemukan dalam ${steps} langkah.`;
  }
});

renderSearchArray();

// ================= SIMULASI SORTING =================
let sortArray = [45, 20, 72, 15, 60, 33];
const sortBarBox = document.getElementById("sortBarBox");
const sortLog = document.getElementById("sortLog");

function renderSortBars(activeIndices = []) {
  sortBarBox.innerHTML = "";
  const maxVal = Math.max(...sortArray, 100);
  sortArray.forEach((val, idx) => {
    const bar = document.createElement("div");
    bar.className = "sort-bar" + (activeIndices.includes(idx) ? " active-bar" : "");
    bar.style.height = `${Math.max((val / maxVal) * 120, 28)}px`;
    bar.textContent = val;
    sortBarBox.appendChild(bar);
  });
}

document.getElementById("resetSortBtn").addEventListener("click", () => {
  sortArray = Array.from({ length: 6 }, () => Math.floor(Math.random() * 80) + 15);
  renderSortBars();
  sortLog.textContent = "Data acak baru siap diurutkan.";
});

document.getElementById("runSortBtn").addEventListener("click", async () => {
  const algo = document.getElementById("sortAlgo").value;
  const order = document.getElementById("sortOrder").value;
  const compare = (a, b) => (order === "asc" ? a > b : a < b);
  const arr = [...sortArray];
  const n = arr.length;

  if (algo === "bubble") {
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        renderSortBars([j, j + 1]);
        sortLog.textContent = `Bubble Sort: Bandingkan ${arr[j]} dan ${arr[j + 1]}`;
        await new Promise(r => setTimeout(r, 350));
        if (compare(arr[j], arr[j + 1])) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          sortArray = [...arr];
          renderSortBars([j, j + 1]);
        }
      }
    }
  } else if (algo === "selection") {
    for (let i = 0; i < n - 1; i++) {
      let targetIdx = i;
      for (let j = i + 1; j < n; j++) {
        renderSortBars([targetIdx, j]);
        await new Promise(r => setTimeout(r, 300));
        if (compare(arr[targetIdx], arr[j])) targetIdx = j;
      }
      if (targetIdx !== i) {
        [arr[i], arr[targetIdx]] = [arr[targetIdx], arr[i]];
        sortArray = [...arr];
        renderSortBars([i, targetIdx]);
        sortLog.textContent = `Selection Sort: Tukar posisi ${arr[targetIdx]} dengan ${arr[i]}`;
        await new Promise(r => setTimeout(r, 350));
      }
    }
  } else {
    for (let i = 1; i < n; i++) {
      let key = arr[i];
      let j = i - 1;
      while (j >= 0 && compare(arr[j], key)) {
        arr[j + 1] = arr[j];
        sortArray = [...arr];
        renderSortBars([j, j + 1]);
        sortLog.textContent = `Insertion Sort: Sisipkan ${key} ke posisi yang tepat`;
        await new Promise(r => setTimeout(r, 350));
        j--;
      }
      arr[j + 1] = key;
      sortArray = [...arr];
    }
  }
  renderSortBars();
  sortLog.textContent = `Selesai! Data berhasil diurutkan secara ${order === "asc" ? "Ascending" : "Descending"}.`;
});

renderSortBars();

// ================= SIMULASI ROUND ROBIN =================
document.getElementById("runRrBtn").addEventListener("click", () => {
  const quantum = Math.max(1, Number(document.getElementById("rrQuantum").value) || 2);
  const queue = [
    { name: "P1", rem: 5, cls: "gantt-p1" },
    { name: "P2", rem: 3, cls: "gantt-p2" },
    { name: "P3", rem: 4, cls: "gantt-p3" }
  ];
  const gantt = document.getElementById("rrGantt");
  const rrLog = document.getElementById("rrLog");
  gantt.innerHTML = "";

  let time = 0;
  let steps = [];
  while (queue.some(p => p.rem > 0)) {
    for (const proc of queue) {
      if (proc.rem > 0) {
        const exec = Math.min(proc.rem, quantum);
        const start = time;
        time += exec;
        proc.rem -= exec;
        const block = document.createElement("div");
        block.className = `gantt-block ${proc.cls}`;
        block.textContent = `${proc.name} (${start}-${time}s)`;
        gantt.appendChild(block);
        steps.push(`${proc.name} jalan ${exec}s (sisa ${proc.rem}s)`);
      }
    }
  }
  rrLog.textContent = `Time Quantum = ${quantum}s → Urutan eksekusi: ${steps.join(" → ")}. Total waktu: ${time}s.`;
});

// ================= SISTEM KUIS INTERAKTIF =================
let activeQuestions = [...questionBank];
let userAnswers = {};

const quizList = document.getElementById("quizList");
const progressText = document.getElementById("progressText");
const liveScoreText = document.getElementById("liveScoreText");
const progressFill = document.getElementById("progressFill");
const resultModal = document.getElementById("resultModal");

function updateProgress() {
  const total = activeQuestions.length;
  const answeredKeys = activeQuestions.filter((_, idx) => userAnswers[idx] !== undefined);
  const correctCount = answeredKeys.filter((q) => {
    const idx = activeQuestions.indexOf(q);
    return userAnswers[idx] === q.answer;
  }).length;

  progressText.textContent = `Terjawab: ${answeredKeys.length} / ${total}`;
  const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  liveScoreText.textContent = `Skor Sementara: ${score}`;
  progressFill.style.width = total > 0 ? `${(answeredKeys.length / total) * 100}%` : "0%";
}

function renderQuiz() {
  quizList.innerHTML = "";
  resultModal.classList.add("hidden");

  activeQuestions.forEach((item, qIdx) => {
    const card = document.createElement("div");
    card.className = "question-card";
    const chosen = userAnswers[qIdx];

    const optionsHtml = item.options.map((opt, oIdx) => {
      let cls = "option-btn";
      if (chosen !== undefined) {
        if (oIdx === item.answer) cls += " correct";
        else if (oIdx === chosen) cls += " wrong";
      }
      const disabled = chosen !== undefined ? "disabled" : "";
      const prefix = String.fromCharCode(65 + oIdx);
      return `<button class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${disabled}><strong>${prefix}.</strong> ${opt}</button>`;
    }).join("");

    card.innerHTML = `
      <div class="q-meta">
        <span class="q-topic">${item.topic}</span>
        <span>Soal #${qIdx + 1}</span>
      </div>
      <div class="q-text">${item.question}</div>
      <div class="options-list">${optionsHtml}</div>
      <div class="explanation-box ${chosen !== undefined ? "show" : ""}">
        <strong>Pembahasan:</strong> ${item.explanation}
      </div>
    `;
    quizList.appendChild(card);
  });

  document.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qIdx = Number(btn.dataset.q);
      const oIdx = Number(btn.dataset.o);
      if (userAnswers[qIdx] !== undefined) return;
      userAnswers[qIdx] = oIdx;
      renderQuiz();
      updateProgress();
    });
  });

  updateProgress();
}

document.getElementById("topicFilter").addEventListener("change", (e) => {
  const val = e.target.value;
  userAnswers = {};
  activeQuestions = val === "all"
    ? [...questionBank]
    : questionBank.filter(q => q.topic === val);
  renderQuiz();
});

document.getElementById("shuffleQuizBtn").addEventListener("click", () => {
  userAnswers = {};
  activeQuestions = [...activeQuestions].sort(() => Math.random() - 0.5);
  renderQuiz();
});

document.getElementById("resetQuizBtn").addEventListener("click", () => {
  userAnswers = {};
  renderQuiz();
});

document.getElementById("finishQuizBtn").addEventListener("click", () => {
  const total = activeQuestions.length;
  let correct = 0;
  const perTopic = {};

  activeQuestions.forEach((q, idx) => {
    if (!perTopic[q.topic]) perTopic[q.topic] = { total: 0, correct: 0 };
    perTopic[q.topic].total++;
    if (userAnswers[idx] === q.answer) {
      correct++;
      perTopic[q.topic].correct++;
    }
  });

  const finalScore = total > 0 ? Math.round((correct / total) * 100) : 0;
  document.getElementById("finalScoreCircle").textContent = finalScore;
  document.getElementById("resultSummary").textContent =
    `Kamu menjawab benar ${correct} dari ${total} soal.`;

  const breakdown = document.getElementById("topicBreakdown");
  breakdown.innerHTML = Object.entries(perTopic).map(([topic, stat]) => `
    <div class="breakdown-item">
      <strong>${topic}</strong><br/>
      Benar: ${stat.correct} / ${stat.total} soal
    </div>
  `).join("");

  resultModal.classList.remove("hidden");
  resultModal.scrollIntoView({ behavior: "smooth" });
});

renderQuiz();
