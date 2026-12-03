// ==================== BANK 48 SOAL SESUAI KISI-KISI ====================
const ALL_QUESTIONS = [
  // --- BAB 1: BERPIKIR KOMPUTASIONAL (8 Soal) ---
  {
    id: 1,
    cat: 'bk',
    catLabel: 'Berpikir Komputasional',
    q: 'Proses memecah masalah yang besar dan rumit menjadi bagian-bagian kecil yang lebih sederhana agar lebih mudah dipahami dan diselesaikan disebut...',
    opts: ['Abstraksi', 'Dekomposisi', 'Pengenalan Pola', 'Algoritma'],
    ans: 1,
    exp: 'Dekomposisi adalah proses memecah masalah besar dan kompleks menjadi sub-masalah yang lebih kecil sehingga mudah dikelola.'
  },
  {
    id: 2,
    cat: 'bk',
    catLabel: 'Berpikir Komputasional',
    q: 'Urutan langkah-langkah yang logis, sistematis, dan teratur untuk menyelesaikan suatu masalah disebut...',
    opts: ['Algoritma', 'Dekomposisi', 'Abstraksi', 'Simulasi'],
    ans: 0,
    exp: 'Algoritma merupakan urutan instruksi atau langkah logis dan teratur yang dirancang untuk menyelesaikan suatu persoalan.'
  },
  {
    id: 3,
    cat: 'bk',
    catLabel: 'Berpikir Komputasional',
    q: 'Ketika membuat peta jalur TransJakarta, pembuat peta hanya menampilkan garis rute dan nama halte sambil mengabaikan bentuk gedung atau pohon di pinggir jalan. Proses ini menerapkan prinsip...',
    opts: ['Dekomposisi', 'Pengenalan Pola', 'Abstraksi', 'Iterasi'],
    ans: 2,
    exp: 'Abstraksi adalah proses menyaring informasi yang penting saja dan mengabaikan detail yang tidak relevan dengan tujuan penyelesaian masalah.'
  },
  {
    id: 4,
    cat: 'bk',
    catLabel: 'Berpikir Komputasional',
    q: 'Anet mengamati bahwa setiap hari Senin pagi lalu lintas menuju sekolah selalu padat dibanding hari Minggu, sehingga ia berangkat 20 menit lebih awal di hari Senin. Kemampuan ini merupakan contoh...',
    opts: ['Dekomposisi', 'Pengenalan Pola', 'Abstraksi', 'Debugging'],
    ans: 1,
    exp: 'Pengenalan pola adalah proses menemukan kesamaan atau keteraturan berulang dari data/kejadian untuk memprediksi atau mempermudah solusi.'
  },
  {
    id: 5,
    cat: 'bk',
    catLabel: 'Berpikir Komputasional',
    q: 'Panitia pensi sekolah membagi tugas menjadi tim acara, tim konsumsi, tim perlengkapan, dan tim dokumentasi agar persiapan berjalan lancar. Langkah tersebut menerapkan...',
    opts: ['Abstraksi', 'Algoritma', 'Dekomposisi', 'Pengenalan Pola'],
    ans: 2,
    exp: 'Membagi proyek acara yang besar menjadi divisi-divisi kecil yang spesifik adalah penerapan nyata dari dekomposisi.'
  },
  {
    id: 6,
    cat: 'bk',
    catLabel: 'Berpikir Komputasional',
    q: 'Berikut ini yang merupakan urutan 4 pilar utama dalam Berpikir Komputasional adalah...',
    opts: [
      'Dekomposisi, Pengenalan Pola, Abstraksi, Algoritma',
      'Input, Proses, Output, Storage',
      'Searching, Sorting, Stacking, Queueing',
      'Analisis, Desain, Coding, Testing'
    ],
    ans: 0,
    exp: 'Empat pilar utama Berpikir Komputasional terdiri dari Dekomposisi, Pengenalan Pola, Abstraksi, dan Algoritma.'
  },
  {
    id: 7,
    cat: 'bk',
    catLabel: 'Berpikir Komputasional',
    q: 'Resep cara membuat nasi goreng yang mencantumkan langkah-langkah mulai dari menyiapkan bumbu, menumis, memasukkan nasi, hingga menyajikan adalah contoh dari...',
    opts: ['Abstraksi', 'Pengenalan Pola', 'Algoritma', 'Dekomposisi'],
    ans: 2,
    exp: 'Resep berisi langkah-langkah berurutan dan logis untuk mencapai hasil akhir, yang identik dengan konsep algoritma.'
  },
  {
    id: 8,
    cat: 'bk',
    catLabel: 'Berpikir Komputasional',
    q: 'Dalam soal cerita matematika yang panjang, siswa hanya mencatat angka-angka yang ditanyakan dan mengabaikan nama tokoh serta warna baju dalam cerita. Siswa tersebut melakukan...',
    opts: ['Pengenalan Pola', 'Abstraksi', 'Dekomposisi', 'Enkripsi'],
    ans: 1,
    exp: 'Mengambil informasi inti yang dibutuhkan untuk perhitungan dan mengabaikan detail cerita yang tidak berpengaruh adalah abstraksi.'
  },

  // --- BAB 2: SEARCHING & SORTING (12 Soal) ---
  {
    id: 9,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Metode pencarian data yang bekerja dengan cara memeriksa elemen satu per satu dari awal hingga data yang dicari ditemukan disebut...',
    opts: ['Binary Searching', 'Linear Searching', 'Bubble Searching', 'Selection Searching'],
    ans: 1,
    exp: 'Linear Searching (pencarian beruntun) mengecek setiap elemen secara bertahap satu per satu sampai target ditemukan atau data habis.'
  },
  {
    id: 10,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Apa syarat mutlak yang wajib dipenuhi sebelum algoritma Binary Searching dapat dijalankan pada sekumpulan data?',
    opts: [
      'Jumlah data harus genap',
      'Data wajib sudah dalam keadaan terurut',
      'Data tidak boleh memiliki angka nol',
      'Data harus berupa huruf abjad'
    ],
    ans: 1,
    exp: 'Syarat wajib Binary Searching adalah data harus sudah terurut (ascending atau descending) agar pembagian ruang menjadi 2 bagian berjalan akurat.'
  },
  {
    id: 11,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Cara kerja utama algoritma Binary Searching adalah...',
    opts: [
      'Menukar dua angka yang berdekatan secara berulang',
      'Mencari nilai terkecil lalu memindahkannya ke depan',
      'Membagi data menjadi 2 ruang (cek nilai tengah) secara berulang hingga data ditemukan',
      'Memeriksa data dari indeks paling belakang satu per satu'
    ],
    ans: 2,
    exp: 'Binary Searching membelah ruang pencarian menjadi dua bagian di titik tengah, lalu membuang separuh bagian yang tidak memuat target.'
  },
  {
    id: 12,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Diberikan deret data: [14, 7, 29, 3, 18]. Jika kita ingin mencari angka 3 menggunakan Linear Searching dari kiri ke kanan, berapa kali perbandingan data dilakukan?',
    opts: ['1 kali', '2 kali', '4 kali', '5 kali'],
    ans: 2,
    exp: 'Linear Searching mengecek berurutan: 14 (ke-1), 7 (ke-2), 29 (ke-3), 3 (ke-4, ketemu!). Jadi ada 4 kali pengecekan.'
  },
  {
    id: 13,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Diberikan data terurut: [5, 10, 15, 20, 25, 30, 35]. Jika dicari angka 30 menggunakan Binary Searching, elemen pertama yang diperiksa sebagai titik tengah adalah...',
    opts: ['5', '15', '20', '30'],
    ans: 2,
    exp: 'Terdapat 7 elemen (indeks 0 sampai 6). Titik tengah berada di indeks ke-3, yaitu angka 20.'
  },
  {
    id: 14,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Algoritma pengurutan data yang bekerja dengan membandingkan dua angka yang berdekatan, lalu menukarnya jika urutannya salah hingga semua tersusun rapi disebut...',
    opts: ['Selection Sorting', 'Insertion Sorting', 'Bubble Sorting', 'Binary Sorting'],
    ans: 2,
    exp: 'Bubble Sorting membandingkan pasangan elemen yang bersebelahan dan menukarnya jika posisinya terbalik.'
  },
  {
    id: 15,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Metode pengurutan dengan cara mencari nilai terkecil dari kumpulan data, kemudian menukarnya ke posisi paling depan secara berulang disebut...',
    opts: ['Bubble Sorting', 'Selection Sorting', 'Insertion Sorting', 'Linear Sorting'],
    ans: 1,
    exp: 'Selection Sorting menyeleksi (mencari) elemen paling minimum dari sisa data lalu menukarnya ke posisi terdepan yang belum terurut.'
  },
  {
    id: 16,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Algoritma pengurutan yang cara kerjanya mengambil satu angka, kemudian menyisipkannya ke posisi yang tepat sesuai urutan (mirip menyusun kartu di tangan) adalah...',
    opts: ['Insertion Sorting', 'Bubble Sorting', 'Selection Sorting', 'Quick Searching'],
    ans: 0,
    exp: 'Insertion Sorting mengambil satu elemen lalu menyisipkannya ke posisi yang sesuai di antara elemen-elemen sebelumnya yang sudah terurut.'
  },
  {
    id: 17,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Hasil pengurutan daftar nama: ["Zara", "Nadia", "Dina", "Anet"] secara Ascending adalah...',
    opts: [
      '["Zara", "Nadia", "Dina", "Anet"]',
      '["Anet", "Dina", "Nadia", "Zara"]',
      '["Dina", "Anet", "Nadia", "Zara"]',
      '["Zara", "Dina", "Nadia", "Anet"]'
    ],
    ans: 1,
    exp: 'Ascending pada huruf abjad mengurutkan data dari A menuju Z: Anet, Dina, Nadia, Zara.'
  },
  {
    id: 18,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Hasil pengurutan bilangan [42, 15, 88, 27, 60] secara Descending adalah...',
    opts: [
      '[15, 27, 42, 60, 88]',
      '[88, 60, 42, 27, 15]',
      '[88, 42, 60, 27, 15]',
      '[15, 42, 27, 60, 88]'
    ],
    ans: 1,
    exp: 'Descending mengurutkan data dari nilai terbesar ke terkecil: 88, 60, 42, 27, 15.'
  },
  {
    id: 19,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Diketahui data awal [8, 3, 5, 2]. Pada langkah pertama Selection Sorting (Ascending), angka manakah yang dipilih dan ditukar dengan angka 8?',
    opts: ['Angka 3', 'Angka 5', 'Angka 2', 'Tidak ada yang ditukar'],
    ans: 2,
    exp: 'Selection Sorting mencari nilai terkecil dari seluruh data [8, 3, 5, 2], yaitu 2, lalu menukarnya dengan elemen paling depan (8).'
  },
  {
    id: 20,
    cat: 'searchsort',
    catLabel: 'Searching & Sorting',
    q: 'Manakah pernyataan yang BENAR mengenai perbedaan Linear Search dan Binary Search?',
    opts: [
      'Linear Search wajib terurut, Binary Search boleh acak',
      'Linear Search membagi data menjadi 2 ruang, Binary Search mengecek satu per satu',
      'Binary Search wajib terurut, sedangkan Linear Search dapat digunakan pada data acak',
      'Keduanya tidak bisa digunakan pada data angka'
    ],
    ans: 2,
    exp: 'Binary Search hanya bekerja valid pada data terurut, sedangkan Linear Search bisa mencari di data acak maupun terurut.'
  },

  // --- BAB 3: HARDWARE KOMPUTER & CPU SCHEDULING ROUND ROBIN (14 Soal) ---
  {
    id: 21,
    cat: 'hwrr',
    catLabel: 'Hardware Komputer',
    q: 'Perangkat keras komputer yang berfungsi untuk memasukkan data atau perintah ke dalam komputer disebut perangkat...',
    opts: ['Output', 'Input', 'Storage', 'Display'],
    ans: 1,
    exp: 'Perangkat Input (masukan) bertugas mengirimkan data/perintah dari pengguna ke dalam sistem komputer.'
  },
  {
    id: 22,
    cat: 'hwrr',
    catLabel: 'Hardware Komputer',
    q: 'Manakah kelompok perangkat berikut yang seluruhnya termasuk perangkat Input?',
    opts: [
      'Mouse, Keyboard, Scanner',
      'Monitor, Printer, Speaker',
      'Keyboard, Proyektor, Mouse',
      'Scanner, Monitor, Speaker'
    ],
    ans: 0,
    exp: 'Mouse, Keyboard, dan Scanner semuanya berfungsi memasukkan data (klik, ketikan, pindaian gambar) ke komputer.'
  },
  {
    id: 23,
    cat: 'hwrr',
    catLabel: 'Hardware Komputer',
    q: 'Perangkat yang menampilkan atau mengeluarkan hasil akhir dari suatu proses setelah komputer menerima input dan melakukan pengolahan data disebut perangkat...',
    opts: ['Input', 'Output', 'Prosesor', 'Memori'],
    ans: 1,
    exp: 'Perangkat Output menyajikan hasil akhir pengolahan data kepada pengguna dalam bentuk visual, suara, atau cetakan.'
  },
  {
    id: 24,
    cat: 'hwrr',
    catLabel: 'Hardware Komputer',
    q: 'Berikut ini yang termasuk contoh perangkat Output pada komputer adalah...',
    opts: [
      'Keyboard, Mouse, Scanner',
      'Monitor, Proyektor, Speaker, Printer',
      'Scanner, Printer, Keyboard',
      'Mouse, Speaker, Mikrofon'
    ],
    ans: 1,
    exp: 'Monitor dan Proyektor (output visual), Speaker (output audio), serta Printer (output cetak) adalah perangkat Output.'
  },
  {
    id: 25,
    cat: 'hwrr',
    catLabel: 'Hardware Komputer',
    q: 'Anet ingin mengubah dokumen fisik (kertas) menjadi file gambar digital di dalam laptopnya. Perangkat input yang harus digunakan adalah...',
    opts: ['Printer', 'Proyektor', 'Scanner', 'Speaker'],
    ans: 2,
    exp: 'Scanner berfungsi memindai dokumen fisik menjadi data digital untuk dimasukkan ke komputer.'
  },
  {
    id: 26,
    cat: 'hwrr',
    catLabel: 'Hardware Komputer',
    q: 'Saat presentasi di depan kelas, guru menghubungkan laptop ke alat yang memancarkan tampilan layar ke dinding papan tulis. Alat tersebut berfungsi sebagai perangkat...',
    opts: ['Input', 'Output', 'Penyimpanan', 'Jaringan'],
    ans: 1,
    exp: 'Proyektor mengeluarkan hasil tampilan visual dari komputer ke bidang layar lebar, sehingga termasuk perangkat Output.'
  },
  {
    id: 27,
    cat: 'hwrr',
    catLabel: 'Hardware Komputer',
    q: 'Perbedaan fungsi utama antara Scanner dan Printer adalah...',
    opts: [
      'Scanner adalah output, Printer adalah input',
      'Scanner memasukkan data fisik ke komputer (input), sedangkan Printer mencetak data komputer ke kertas (output)',
      'Keduanya adalah perangkat output',
      'Keduanya adalah perangkat input'
    ],
    ans: 1,
    exp: 'Scanner membaca dokumen fisik masuk ke komputer (Input), sedangkan Printer mengeluarkan hasil olahan komputer ke media kertas (Output).'
  },
  {
    id: 28,
    cat: 'hwrr',
    catLabel: 'CPU Round Robin',
    q: 'Metode penjadwalan proses pada sistem operasi dengan cara memberikan waktu kerja CPU secara bergantian kepada setiap proses dalam jangka waktu tertentu disebut...',
    opts: ['First Come First Served', 'Round Robin', 'Binary Scheduling', 'Bubble Scheduling'],
    ans: 1,
    exp: 'Round Robin menjadwalkan setiap proses mendapat giliran menggunakan CPU secara bergantian berdasarkan jatah waktu tertentu.'
  },
  {
    id: 29,
    cat: 'hwrr',
    catLabel: 'CPU Round Robin',
    q: 'Batas waktu maksimal yang diberikan kepada setiap proses untuk menggunakan CPU dalam satu kali giliran pada metode Round Robin disebut...',
    opts: ['Burst Time', 'Waiting Time', 'Time Quantum', 'Turnaround Time'],
    ans: 2,
    exp: 'Time Quantum adalah jatah batas waktu tetap yang diberikan CPU kepada masing-masing proses pada penjadwalan Round Robin.'
  },
  {
    id: 30,
    cat: 'hwrr',
    catLabel: 'CPU Round Robin',
    q: 'Dalam penjadwalan Round Robin, apa yang terjadi jika sebuah proses belum selesai dieksekusi ketika jatah Time Quantum-nya sudah habis?',
    opts: [
      'Proses tersebut langsung dihapus dan dibatalkan',
      'Proses dihentikan sementara dan dimasukkan kembali ke antrean paling belakang untuk menunggu giliran berikutnya',
      '