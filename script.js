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
      'Proses tetap memaksa memakai CPU sampai selesai',
      'Komputer akan melakukan restart otomatis'
    ],
    ans: 1,
    exp: 'Jika Time Quantum habis sebelum proses tuntas, CPU dialihkan ke proses berikutnya dan proses tadi kembali mengantre di belakang.'
  },
  {
    id: 31,
    cat: 'hwrr',
    catLabel: 'CPU Round Robin',
    q: 'Diketahui 3 proses mengantre berurutan: P1 (waktu butuh 6 ms), P2 (3 ms), dan P3 (4 ms). Jika Time Quantum = 3 ms, berapa sisa waktu yang dibutuhkan P1 setelah putaran pertama selesai?',
    opts: ['0 ms (selesai)', '2 ms', '3 ms', '6 ms'],
    ans: 2,
    exp: 'P1 butuh 6 ms. Pada putaran pertama P1 mendapat jatah Time Quantum 3 ms, sehingga sisa waktunya adalah 6 - 3 = 3 ms.'
  },
  {
    id: 32,
    cat: 'hwrr',
    catLabel: 'CPU Round Robin',
    q: 'Dari soal sebelumnya: P1 (6 ms), P2 (3 ms), P3 (4 ms) dengan Time Quantum = 3 ms. Proses manakah yang pertama kali selesai tuntas pada putaran pertama?',
    opts: ['P1', 'P2', 'P3', 'Semuanya selesai bersamaan'],
    ans: 1,
    exp: 'P2 hanya membutuhkan 3 ms, tepat sama dengan Time Quantum (3 ms), sehingga P2 langsung selesai dalam 1 kali giliran.'
  },
  {
    id: 33,
    cat: 'hwrr',
    catLabel: 'CPU Round Robin',
    q: 'Diketahui proses A (5 ms) dan proses B (4 ms) dengan Time Quantum = 2 ms. Urutan eksekusi CPU yang tepat hingga kedua proses selesai adalah...',
    opts: [
      'A → A → A → B → B',
      'A → B → A → B → A',
      'B → A → B → A → B',
      'A → B → B → A → A'
    ],
    ans: 1,
    exp: 'Putaran 1: A(2ms, sisa 3), B(2ms, sisa 2). Putaran 2: A(2ms, sisa 1), B(2ms, selesai). Putaran 3: A(1ms, selesai). Urutannya: A → B → A → B → A.'
  },
  {
    id: 34,
    cat: 'hwrr',
    catLabel: 'CPU Round Robin',
    q: 'Keunggulan utama dari penjadwalan CPU Round Robin dibandingkan eksekusi satu proses sampai habis adalah...',
    opts: [
      'Tidak membutuhkan sistem operasi',
      'Setiap proses mendapat giliran yang adil sehingga tidak ada proses pendek yang menunggu terlalu lama',
      'Hanya bisa menjalankan satu aplikasi saja',
      'Menghapus kebutuhan RAM pada komputer'
    ],
    ans: 1,
    exp: 'Round Robin mencegah monopoli CPU oleh satu proses panjang karena semua proses mendapat giliran secara adil dan bergantian.'
  },

  // --- BAB 4: APLIKASI MICROSOFT WORD (14 Soal) ---
  {
    id: 35,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Kombinasi tombol shortcut di Microsoft Word untuk menebalkan huruf (Bold) adalah...',
    opts: ['Ctrl + I', 'Ctrl + U', 'Ctrl + B', 'Ctrl + T'],
    ans: 2,
    exp: 'Ctrl + B (Bold) digunakan untuk membuat teks menjadi cetak tebal.'
  },
  {
    id: 36,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Fungsi dari kombinasi shortcut Ctrl + I pada aplikasi Microsoft Word adalah...',
    opts: [
      'Menggarisbawahi huruf',
      'Memiringkan huruf (Italic)',
      'Menebalkan huruf',
      'Membuat rata tengah'
    ],
    ans: 1,
    exp: 'Ctrl + I (Italic) berfungsi untuk memiringkan teks yang dipilih.'
  },
  {
    id: 37,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Untuk memberikan garis bawah pada judul dokumen di Microsoft Word menggunakan shortcut keyboard, tombol yang ditekan adalah...',
    opts: ['Ctrl + U', 'Ctrl + G', 'Ctrl + B', 'Shift + U'],
    ans: 0,
    exp: 'Ctrl + U (Underline) digunakan untuk menggarisbawahi huruf atau kata.'
  },
  {
    id: 38,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Perhatikan daftar bahan berikut di Microsoft Word:
1. Kecap
2. Ladaku
3. Bawang
Fitur yang digunakan untuk membuat daftar bernomor berurutan seperti di atas secara otomatis adalah...',
    opts: ['Bullets', 'Numbering', 'Superscript', 'Multilevel Heading'],
    ans: 1,
    exp: 'Numbering digunakan untuk membuat daftar berurut yang diawali angka atau huruf secara otomatis.'
  },
  {
    id: 39,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Untuk menuliskan bilangan berpangkat seperti 8⁹ pada Microsoft Word (angka 9 berukuran kecil di bagian atas), fitur pemformatan yang digunakan adalah...',
    opts: ['Subscript', 'Superscript', 'Strikethrough', 'Drop Cap'],
    ans: 1,
    exp: 'Superscript menaikkan posisi karakter menjadi lebih kecil di atas garis teks normal, seperti penulisan pangkat 8⁹.'
  },
  {
    id: 40,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Untuk membuat baris baru di dalam dokumen Microsoft Word TANPA membuat paragraf baru, kombinasi tombol yang harus ditekan adalah...',
    opts: ['Ctrl + Enter', 'Alt + Enter', 'Shift + Enter', 'Tab + Enter'],
    ans: 2,
    exp: 'Shift + Enter menghasilkan Line Break (ganti baris) di dalam paragraf yang sama tanpa menambah jarak spasi antarparagraf.'
  },
  {
    id: 41,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Anet ingin menyusun data identitas siswa yang terdiri dari kolom "Nama" dan kolom "Kelas" dalam kotak-kotak baris dan kolom yang rapi di Word. Fitur yang digunakan adalah...',
    opts: ['WordArt', 'Table (Tabel)', 'Shapes', 'Header & Footer'],
    ans: 1,
    exp: 'Fitur Table (Insert → Table) digunakan untuk menyusun teks dalam format grid baris dan kolom seperti kolom Nama dan Kelas.'
  },
  {
    id: 42,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Apa perbedaan utama antara menekan tombol Enter biasa dengan menekan kombinasi Shift + Enter di Microsoft Word?',
    opts: [
      'Enter menghapus kata, Shift + Enter menyalin kata',
      'Enter membuat paragraf baru, sedangkan Shift + Enter membuat baris baru tanpa membuat paragraf baru',
      'Enter memiringkan teks, Shift + Enter menebalkan teks',
      'Tidak ada perbedaan sama sekali'
    ],
    ans: 1,
    exp: 'Enter mengakhiri paragraf dan memulai paragraf baru, sementara Shift + Enter hanya turun baris dalam paragraf yang sama.'
  },
  {
    id: 43,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Jika sebuah kata di Microsoft Word sudah diblok, lalu pengguna menekan Ctrl + B diikuti Ctrl + U, bagaimana tampilan kata tersebut?',
    opts: [
      'Miring dan dicoret',
      'Tebal dan bergaris bawah',
      'Tebal dan miring',
      'Berpangkat dan bergaris bawah'
    ],
    ans: 1,
    exp: 'Ctrl + B membuat teks menjadi tebal (Bold), dan Ctrl + U menambahkan garis bawah (Underline).'
  },
  {
    id: 44,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Saat menulis alamat surat atau bait puisi agar setiap baris turun ke bawah secara rapat tanpa jarak antarparagraf, tombol yang paling tepat digunakan di akhir baris adalah...',
    opts: ['Shift + Enter', 'Ctrl + B', 'Ctrl + Enter', 'Backspace'],
    ans: 0,
    exp: 'Shift + Enter memindahkan kursor ke baris baru di bawahnya tanpa memicu spasi antarparagraf.'
  },
  {
    id: 45,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Ikon huruf "I" yang tercetak miring pada grup Font di tab Home Microsoft Word memiliki fungsi yang sama dengan shortcut...',
    opts: ['Ctrl + B', 'Ctrl + I', 'Ctrl + U', 'Shift + Enter'],
    ans: 1,
    exp: 'Ikon "I" adalah tombol Italic yang shortcut keyboard-nya adalah Ctrl + I.'
  },
  {
    id: 46,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Penulisan satuan luas seperti "100 m²" membutuhkan angka 2 kecil di bagian atas huruf m. Fitur yang dipakai adalah...',
    opts: ['Numbering', 'Underline', 'Superscript', 'Italic'],
    ans: 2,
    exp: 'Superscript digunakan untuk menulis pangkat matematika maupun satuan persegi/kubik seperti m² dan cm³.'
  },
  {
    id: 47,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Ketika mengetik daftar langkah kerja "1. Buka aplikasi", lalu menekan Enter dan otomatis muncul angka "2." di baris berikutnya, fitur yang sedang aktif adalah...',
    opts: ['Superscript', 'Numbering', 'Bold', 'Table'],
    ans: 1,
    exp: 'Fitur Numbering secara otomatis melanjutkan penomoran berurut setiap kali pengguna menekan tombol Enter.'
  },
  {
    id: 48,
    cat: 'word',
    catLabel: 'Aplikasi Word',
    q: 'Manakah pasangan shortcut dan fungsi Microsoft Word berikut yang SALAH?',
    opts: [
      'Ctrl + B = Menebalkan huruf',
      'Ctrl + I = Memiringkan huruf',
      'Ctrl + U = Menggarisbawahi huruf',
      'Shift + Enter = Membuat paragraf baru'
    ],
    ans: 3,
    exp: 'Shift + Enter berfungsi membuat garis/baris baru TANPA membuat paragraf baru.'
  }
];

// ==================== DATA 16 FLASHCARD ====================
const FLASHCARDS = [
  { cat: 'Berpikir Komputasional', q: 'Apa itu Dekomposisi?', a: 'Proses memecah masalah yang besar dan rumit menjadi bagian-bagian kecil yang lebih sederhana agar lebih mudah dipahami dan diselesaikan.' },
  { cat: 'Berpikir Komputasional', q: 'Apa itu Algoritma?', a: 'Urutan langkah-langkah yang logis dan teratur untuk menyelesaikan suatu masalah.' },
  { cat: 'Berpikir Komputasional', q: 'Apa itu Pengenalan Pola?', a: 'Proses mencari dan mengenali kesamaan atau pola dari suatu masalah agar lebih mudah diselesaikan.' },
  { cat: 'Berpikir Komputasional', q: 'Apa itu Abstraksi?', a: 'Proses mengambil informasi yang penting saja dan mengabaikan hal-hal yang tidak diperlukan agar masalah lebih mudah diselesaikan.' },
  { cat: 'Searching', q: 'Bagaimana cara kerja Linear Searching?', a: 'Mencari data satu per satu dari awal hingga data yang ingin dicari ditemukan.' },
  { cat: 'Searching', q: 'Bagaimana cara kerja Binary Searching & apa syarat wajibnya?', a: 'Membagi data menjadi 2 ruang secara berulang sampai data ditemukan. SYARAT WAJIB: Data harus sudah terurut.' },
  { cat: 'Sorting', q: 'Apa itu Bubble Sorting?', a: 'Pengurutan data dengan membandingkan dua angka yang berdekatan, lalu menukarnya jika urutannya salah hingga tersusun benar.' },
  { cat: 'Sorting', q: 'Apa itu Selection Sorting?', a: 'Pengurutan data dengan mencari nilai terkecil dari kumpulan data, kemudian menukarnya ke posisi paling depan secara berulang.' },
  { cat: 'Sorting', q: 'Apa itu Insertion Sorting?', a: 'Pengurutan data dengan mengambil satu angka, kemudian menyisipkannya ke posisi yang tepat sesuai urutan.' },
  { cat: 'Sorting', q: 'Bedanya Ascending dan Descending?', a: 'Ascending: terkecil ke terbesar (A-Z). Descending: terbesar ke terkecil (Z-A).' },
  { cat: 'Hardware Komputer', q: 'Apa itu perangkat Input & sebutkan 3 contohnya!', a: 'Perangkat yang memasukkan data ke komputer. Contoh: Mouse, Keyboard, Scanner.' },
  { cat: 'Hardware Komputer', q: 'Apa itu perangkat Output & sebutkan 4 contohnya!', a: 'Perangkat yang mengeluarkan hasil akhir proses komputer. Contoh: Monitor, Proyektor, Speaker, Printer.' },
  { cat: 'CPU Scheduling', q: 'Apa itu penjadwalan Round Robin & Time Quantum?', a: 'Round Robin: memberi waktu kerja CPU secara bergantian kepada tiap proses. Time Quantum: batas waktu tiap proses memakai CPU.' },
  { cat: 'Aplikasi Word', q: 'Sebutkan shortcut Bold, Italic, dan Underline!', a: 'Bold: Ctrl + B | Italic: Ctrl + I | Underline: Ctrl + U.' },
  { cat: 'Aplikasi Word', q: 'Fitur apa untuk membuat list angka (1. Kecap, 2. Ladaku) dan format pangkat (8⁹)?', a: 'List angka: Numbering | Format pangkat: Superscript.' },
  { cat: 'Aplikasi Word', q: 'Apa fungsi kombinasi tombol Shift + Enter di Word?', a: 'Membuat garis/baris baru tanpa membuat paragraf baru.' }
];

// ==================== STATE & STORAGE ====================
const state = {
  completedChapters: JSON.parse(localStorage.getItem('anet_chapters') || '[]'),
  bestScore: localStorage.getItem('anet_best_score') || '-',
  streak: parseInt(localStorage.getItem('anet_streak') || '0', 10),
  activeCategory: 'all',
  currentQuestions: [...ALL_QUESTIONS],
  userAnswers: {},
  examMode: false,
  examSubmitted: false,
  reviewWrongOnly: false,
  timerInterval: null,
  secondsLeft: 25 * 60,
  fcIndex: 0
};

// ==================== NAVIGATION TABS ====================
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const targetPanel = document.getElementById('tab-' + btn.dataset.tab);
    if (targetPanel) targetPanel.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// ==================== STATS & CHAPTER PROGRESS ====================
function updateTopStats() {
  document.getElementById('statMateriCount').textContent = `${state.completedChapters.length} / 4`;
  document.getElementById('statBestScore').textContent = state.bestScore === '-' ? '-' : `${state.bestScore}%`;
  document.getElementById('statStreak').textContent = `${state.streak} 🔥`;
}

document.querySelectorAll('.chapter-check').forEach(cb => {
  const id = cb.dataset.id;
  if (state.completedChapters.includes(id)) {
    cb.checked = true;
    cb.closest('.done-toggle').classList.add('checked');
  }
  cb.addEventListener('change', () => {
    const label = cb.closest('.done-toggle');
    if (cb.checked) {
      if (!state.completedChapters.includes(id)) state.completedChapters.push(id);
      label.classList.add('checked');
    } else {
      state.completedChapters = state.completedChapters.filter(item => item !== id);
      label.classList.remove('checked');
    }
    localStorage.setItem('anet_chapters', JSON.stringify(state.completedChapters));
    updateTopStats();
  });
});

// ==================== SIMULATOR 1: SEARCHING & SORTING ====================
const simArrayContainer = document.getElementById('simArrayContainer');
const simSearchSortLog = document.getElementById('simSearchSortLog');

function renderSimArray(arr, activeIdx = [], foundIdx = -1, dimIdx = []) {
  simArrayContainer.innerHTML = '';
  arr.forEach((val, idx) => {
    const div = document.createElement('div');
    div.className = 'arr-cell';
    if (activeIdx.includes(idx)) div.classList.add('active');
    if (idx === foundIdx) div.classList.add('found');
    if (dimIdx.includes(idx)) div.classList.add('dim');
    div.innerHTML = `${val}<small>[${idx}]</small>`;
    simArrayContainer.appendChild(div);
  });
}

renderSimArray([34, 12, 23, 9, 41]);

document.getElementById('btnRunSearchSort').addEventListener('click', () => {
  const mode = document.getElementById('simAlgoType').value;
  if (mode === 'linear') {
    const arr = [34, 12, 23, 9, 41];
    renderSimArray(arr, [0, 1], 2);
    simSearchSortLog.textContent = 'Linear Search (Target: 23): Cek [0]=34 (salah) → Cek [1]=12 (salah) → Cek [2]=23 (KETEMU di langkah ke-3!).';
  } else if (mode === 'binary') {
    const sorted = [9, 12, 23, 34, 41];
    renderSimArray(sorted, [], 2, [0, 1, 3, 4]);
    simSearchSortLog.textContent = 'Binary Search (Target: 23): Data diurutkan dulu menjadi [9, 12, 23, 34, 41]. Bagi 2 ruang → titik tengah indeks [2] adalah 23. Langsung KETEMU!';
  } else if (mode === 'bubble') {
    const sorted = [9, 12, 23, 34, 41];
    renderSimArray(sorted, [0, 1]);
    simSearchSortLog.textContent = 'Bubble Sort (Ascending): Bandingkan dua angka berdekatan (34 & 12 → tukar, dst.) hingga terurut dari kecil ke besar: [9, 12, 23, 34, 41].';
  } else if (mode === 'selection') {
    const sorted = [9, 12, 23, 34, 41];
    renderSimArray(sorted, [], 0);
    simSearchSortLog.textContent = 'Selection Sort (Ascending): Cari nilai terkecil (9) → tukar ke posisi paling depan [0], ulangi untuk sisa data → [9, 12, 23, 34, 41].';
  } else if (mode === 'insertion') {
    const sorted = [9, 12, 23, 34, 41];
    renderSimArray(sorted, [2]);
    simSearchSortLog.textContent = 'Insertion Sort (Ascending): Ambil satu angka (misal 12), sisipkan di depan 34, lalu ambil 23 sisipkan di antara 12 & 34 → [9, 12, 23, 34, 41].';
  } else if (mode === 'desc') {
    const desc = [41, 34, 23, 12, 9];
    renderSimArray(desc, [0, 4]);
    simSearchSortLog.textContent = 'Sorting Descending: Mengurutkan data dari nilai terbesar ke terkecil → [41, 34, 23, 12, 9].';
  }
});

// ==================== SIMULATOR 2: ROUND ROBIN ====================
const rrGanttChart = document.getElementById('rrGanttChart');
const rrLog = document.getElementById('rrLog');

function runRoundRobinSim() {
  const quantum = parseInt(document.getElementById('rrQuantum').value, 10);
  const queue = [
    { name: 'P1', rem: 7, cls: 'p1-color' },
    { name: 'P2', rem: 4, cls: 'p2-color' },
    { name: 'P3', rem: 5, cls: 'p3-color' }
  ];
  let time = 0;
  const slices = [];

  while (queue.some(p => p.rem > 0)) {
    for (let i = 0; i < queue.length; i++) {
      const p = queue[i];
      if (p.rem > 0) {
        const exec = Math.min(quantum, p.rem);
        const start = time;
        time += exec;
        p.rem -= exec;
        slices.push({
          name: p.name,
          cls: p.cls,
          range: `${start}-${time}ms`,
          rem: p.rem
        });
      }
    }
  }

  rrGanttChart.innerHTML = '';
  slices.forEach(s => {
    const block = document.createElement('div');
    block.className = `gantt-block ${s.cls}`;
    block.innerHTML = `${s.name} (${s.rem === 0 ? 'Selesai' : 'sisa ' + s.rem})<span>${s.range}</span>`;
    rrGanttChart.appendChild(block);
  });

  rrLog.textContent = `Time Quantum = ${quantum} ms | Total putaran eksekusi: ${slices.length} giliran bergantian. Total waktu CPU: ${time} ms.`;
}

document.getElementById('btnRunRR').addEventListener('click', runRoundRobinSim);
runRoundRobinSim();

// ==================== QUIZ ENGINE ====================
const questionContainer = document.getElementById('questionContainer');
const questionNavGrid = document.getElementById('questionNavGrid');
const letters = ['A', 'B', 'C', 'D'];

function getFilteredQuestions() {
  let list = state.currentQuestions;
  if (!state.examMode && state.activeCategory !== 'all') {
    list = list.filter(q => q.cat === state.activeCategory);
  }
  if (state.reviewWrongOnly) {
    list = list.filter(q => state.userAnswers[q.id] !== undefined && state.userAnswers[q.id] !== q.ans);
  }
  return list;
}

function renderQuiz() {
  const list = getFilteredQuestions();
  questionContainer.innerHTML = '';

  if (list.length === 0) {
    questionContainer.innerHTML = `<div class="question-card" style="text-align:center;color:var(--muted);">Tidak ada soal yang ditampilkan pada filter ini.</div>`;
  }

  list.forEach((item, index) => {
    const userChoice = state.userAnswers[item.id];
    const isAnswered = userChoice !== undefined;
    const showFeedback = (!state.examMode && isAnswered) || (state.examMode && state.examSubmitted);

    const card = document.createElement('div');
    card.className = 'question-card';
    card.id = `q-card-${item.id}`;

    let optsHtml = '';
    item.opts.forEach((optText, optIdx) => {
      let btnClass = 'opt-btn';
      if (showFeedback) {
        if (optIdx === item.ans) btnClass += ' correct';
        else if (optIdx === userChoice && userChoice !== item.ans) btnClass += ' wrong';
      } else if (userChoice === optIdx) {
        btnClass += ' selected';
      }

      const disabledAttr = (showFeedback && !state.examMode) || state.examSubmitted ? 'disabled' : '';
      optsHtml += `
        <button type="button" class="${btnClass}" ${disabledAttr} data-qid="${item.id}" data-opt="${optIdx}">
          <span class="opt-letter">${letters[optIdx]}</span>
          <span>${optText}</span>
        </button>
      `;
    });

    card.innerHTML = `
      <div class="q-meta">
        <span class="q-num">Soal #${index + 1}</span>
        <span class="q-cat">${item.catLabel}</span>
      </div>
      <div class="q-text">${item.q}</div>
      <div class="options-list">${optsHtml}</div>
      <div class="explanation-box ${showFeedback ? 'visible' : ''}">
        <strong>Pembahasan:</strong> ${item.exp}
      </div>
    `;
    questionContainer.appendChild(card);
  });

  questionContainer.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectOption(Number(btn.dataset.qid), Number(btn.dataset.opt));
    });
  });

  renderNavGrid(list);
}

function renderNavGrid(list) {
  questionNavGrid.innerHTML = '';
  let answeredCount = 0;

  list.forEach((item, idx) => {
    const userChoice = state.userAnswers[item.id];
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'nav-dot';
    dot.textContent = idx + 1;

    if (userChoice !== undefined) {
      answeredCount++;
      if (state.examMode && !state.examSubmitted) {
        dot.classList.add('ans-pending');
      } else if (userChoice === item.ans) {
        dot.classList.add('ans-correct');
      } else {
        dot.classList.add('ans-wrong');
      }
    }

    dot.addEventListener('click', () => {
      const target = document.getElementById(`q-card-${item.id}`);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });

    questionNavGrid.appendChild(dot);
  });

  document.getElementById('progressSummary').textContent = `${answeredCount}/${list.length}`;
}

function selectOption(qId, optIdx) {
  if (state.examSubmitted) return;
  const question = ALL_QUESTIONS.find(q => q.id === qId);
  state.userAnswers[qId] = optIdx;

  if (!state.examMode) {
    if (optIdx === question.ans) {
      state.streak++;
    } else {
      state.streak = 0;
    }
    localStorage.setItem('anet_streak', state.streak);
    updateTopStats();
  }

  renderQuiz();
  checkAutoRecap();
}

function checkAutoRecap() {
  const list = getFilteredQuestions();
  if (!state.examMode && list.length > 0) {
    const allDone = list.every(q => state.userAnswers[q.id] !== undefined);
    if (allDone) showRecap(list);
  }
}

function showRecap(list) {
  let correct = 0;
  let wrong = 0;
  let empty = 0;

  list.forEach(q => {
    const ans = state.userAnswers[q.id];
    if (ans === undefined) empty++;
    else if (ans === q.ans) correct++;
    else wrong++;
  });

  const score = Math.round((correct / list.length) * 100);
  if (state.bestScore === '-' || score > parseInt(state.bestScore, 10)) {
    state.bestScore = score;
    localStorage.setItem('anet_best_score', score);
    updateTopStats();
  }

  document.getElementById('recapScoreText').textContent = `${score} / 100`;
  document.getElementById('recapCorrect').textContent = correct;
  document.getElementById('recapWrong').textContent = wrong;
  document.getElementById('recapUnanswered').textContent = empty;

  let msg = 'Keren banget Anet! Terus pertahankan ketelitiannya pas ujian nanti ya.';
  if (score < 70) msg = 'Semangat Anet! Cek lagi pembahasan soal yang masih salah di bawah biar makin paham.';
  else if (score === 100) msg = 'Sempurna 100! Anet sudah siap tempur 100% buat ujian Informatika!';

  document.getElementById('recapMsg').textContent = msg;
  document.getElementById('recapCard').classList.add('visible');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    exitExamMode();
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.activeCategory = btn.dataset.cat;
    state.reviewWrongOnly = false;
    document.getElementById('recapCard').classList.remove('visible');
    renderQuiz();
  });
});

document.getElementById('btnShuffle').addEventListener('click', () => {
  state.currentQuestions = [...state.currentQuestions].sort(() => Math.random() - 0.5);
  renderQuiz();
});

document.getElementById('btnResetQuiz').addEventListener('click', () => {
  exitExamMode();
  state.userAnswers = {};
  state.reviewWrongOnly = false;
  state.currentQuestions = [...ALL_QUESTIONS];
  document.getElementById('recapCard').classList.remove('visible');
  renderQuiz();
});

function pickRandom(arr, n) {
  return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

document.getElementById('btnExamMode').addEventListener('click', () => {
  const bkSet = pickRandom(ALL_QUESTIONS.filter(q => q.cat === 'bk'), 2);
  const ssSet = pickRandom(ALL_QUESTIONS.filter(q => q.cat === 'searchsort'), 4);
  const hwSet = pickRandom(ALL_QUESTIONS.filter(q => q.catLabel === 'Hardware Komputer'), 3);
  const rrSet = pickRandom(ALL_QUESTIONS.filter(q => q.catLabel === 'CPU Round Robin'), 3);
  const wdSet = pickRandom(ALL_QUESTIONS.filter(q => q.cat === 'word'), 4);

  state.examMode = true;
  state.examSubmitted = false;
  state.reviewWrongOnly = false;
  state.userAnswers = {};
  state.currentQuestions = [...bkSet, ...ssSet, ...hwSet, ...rrSet, ...wdSet];
  state.secondsLeft = 25 * 60;

  document.getElementById('examBar').classList.add('visible');
  document.getElementById('recapCard').classList.remove('visible');
  startExamTimer();
  renderQuiz();
});

function startExamTimer() {
  clearInterval(state.timerInterval);
  updateTimerDisplay();
  state.timerInterval = setInterval(() => {
    state.secondsLeft--;
    updateTimerDisplay();
    if (state.secondsLeft <= 0) {
      finishExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = String(Math.floor(state.secondsLeft / 60)).padStart(2, '0');
  const secs = String(state.secondsLeft % 60).padStart(2, '0');
  document.getElementById('examTimer').textContent = `${mins}:${secs}`;
}

function finishExam() {
  clearInterval(state.timerInterval);
  state.examSubmitted = true;
  renderQuiz();
  showRecap(state.currentQuestions);
  document.getElementById('recapCard').scrollIntoView({ behavior: 'smooth' });
}

function exitExamMode() {
  clearInterval(state.timerInterval);
  state.examMode = false;
  state.examSubmitted = false;
  document.getElementById('examBar').classList.remove('visible');
}

document.getElementById('btnFinishExam').addEventListener('click', finishExam);

document.getElementById('btnReviewWrong').addEventListener('click', () => {
  state.reviewWrongOnly = !state.reviewWrongOnly;
  document.getElementById('btnReviewWrong').textContent = state.reviewWrongOnly
    ? 'Tampilkan Semua Soal Lagi'
    : 'Lihat Soal yang Salah Saja';
  renderQuiz();
});

// ==================== FLASHCARD ENGINE ====================
const flashcardBox = document.getElementById('flashcardBox');

function renderFlashcard() {
  const item = FLASHCARDS[state.fcIndex];
  flashcardBox.classList.remove('flipped');
  document.getElementById('fcCategory').textContent = item.cat;
  document.getElementById('fcQuestion').textContent = item.q;
  document.getElementById('fcAnswer').textContent = item.a;
  document.getElementById('fcCounter').textContent = `${state.fcIndex + 1} / ${FLASHCARDS.length}`;
}

flashcardBox.addEventListener('click', () => {
  flashcardBox.classList.toggle('flipped');
});

document.getElementById('btnFcPrev').addEventListener('click', () => {
  state.fcIndex = (state.fcIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
  renderFlashcard();
});

document.getElementById('btnFcNext').addEventListener('click', () => {
  state.fcIndex = (state.fcIndex + 1) % FLASHCARDS.length;
  renderFlashcard();
});

// ==================== MUSIC PLAYER (COLORING SYNTH + LOCAL MP3) ====================
const btnMusicToggle = document.getElementById('btnMusicToggle');
const musicPlayIcon = document.getElementById('musicPlayIcon');
const musicPulse = document.getElementById('musicPulse');
const musicTrackTitle = document.getElementById('musicTrackTitle');
const musicPresetSelect = document.getElementById('musicPresetSelect');
const audioFileInput = document.getElementById('audioFileInput');
const musicVolume = document.getElementById('musicVolume');
const localAudioPlayer = document.getElementById('localAudioPlayer');

let audioCtx = null;
let masterGain = null;
let synthTimer = null;
let isPlaying = false;
let usingLocalFile = false;
let stepIndex = 0;

const SYNTH_TRACKS = {
  coloring: {
    name: 'Coloring — About You Vibe',
    tempoMs: 520,
    chords: [
      [146.83, 220.00, 293.66, 369.99],
      [146.83, 220.00, 293.66, 369.99],
      [123.47, 185.00, 246.94, 329.63],
      [123.47, 185.00, 246.94, 329.63],
      [110.00, 164.81, 220.00, 277.18],
      [110.00, 164.81, 220.00, 277.18],
      [98.00,  146.83, 196.00, 246.94],
      [98.00,  146.83, 196.00, 246.94]
    ],
    melody: [587.33, 554.37, 493.88, 440.00, 369.99, 440.00, 493.88, 554.37]
  },
  lofi: {
    name: 'Late Night Study Lofi',
    tempoMs: 600,
    chords: [
      [130.81, 196.00, 246.94, 329.63],
      [110.00, 164.81, 196.00, 261.63],
      [87.31,  130.81, 174.61, 220.00],
      [98.00,  146.83, 196.00, 246.94]
    ],
    melody: [523.25, 493.88, 392.00, 329.63, 349.23, 392.00, 440.00, 392.00]
  },
  dream: {
    name: 'Pastel Dream Chords',
    tempoMs: 560,
    chords: [
      [164.81, 246.94, 329.63, 415.30],
      [138.59, 207.65, 277.18, 329.63],
      [110.00, 164.81, 220.00, 277.18],
      [123.47, 185.00, 246.94, 311.13]
    ],
    melody: [659.25, 622.25, 554.37, 493.88, 440.00, 493.88, 554.37, 622.25]
  }
};

function setMusicUIState(playing) {
  isPlaying = playing;
  musicPlayIcon.textContent = playing ? '⏸' : '▶';
  if (playing) {
    musicPulse.classList.add('playing');
  } else {
    musicPulse.classList.remove('playing');
  }
}

function playSynthStep() {
  if (!audioCtx || !masterGain) return;
  const track = SYNTH_TRACKS[musicPresetSelect.value] || SYNTH_TRACKS.coloring;
  const now = audioCtx.currentTime;

  if (stepIndex % 2 === 0) {
    const chord = track.chords[(stepIndex / 2) % track.chords.length];
    chord.forEach(freq => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 1.2);
    });
  }

  const melFreq = track.melody[stepIndex % track.melody.length];
  const melOsc = audioCtx.createOscillator();
  const melGain = audioCtx.createGain();
  melOsc.type = 'triangle';
  melOsc.frequency.setValueAtTime(melFreq, now);

  melGain.gain.setValueAtTime(0.001, now);
  melGain.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
  melGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.48);

  melOsc.connect(melGain);
  melGain.connect(masterGain);
  melOsc.start(now);
  melOsc.stop(now + 0.5);

  stepIndex++;
}

function startSynth() {
  stopAllAudio();
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = parseFloat(musicVolume.value);
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }

  const track = SYNTH_TRACKS[musicPresetSelect.value] || SYNTH_TRACKS.coloring;
  musicTrackTitle.textContent = track.name;
  stepIndex = 0;
  playSynthStep();
  synthTimer = setInterval(playSynthStep, track.tempoMs);
  setMusicUIState(true);
}

function stopAllAudio() {
  if (synthTimer) {
    clearInterval(synthTimer);
    synthTimer = null;
  }
  if (!localAudioPlayer.paused) {
    localAudioPlayer.pause();
  }
  setMusicUIState(false);
}

btnMusicToggle.addEventListener('click', () => {
  if (isPlaying) {
    stopAllAudio();
  } else {
    if (usingLocalFile && localAudioPlayer.src) {
      localAudioPlayer.volume = parseFloat(musicVolume.value);
      localAudioPlayer.play();
      setMusicUIState(true);
    } else {
      startSynth();
    }
  }
});

musicPresetSelect.addEventListener('change', () => {
  usingLocalFile = false;
  const track = SYNTH_TRACKS[musicPresetSelect.value];
  musicTrackTitle.textContent = track.name;
  if (isPlaying) {
    startSynth();
  }
});

audioFileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  stopAllAudio();
  usingLocalFile = true;
  localAudioPlayer.src = URL.createObjectURL(file);
  localAudioPlayer.volume = parseFloat(musicVolume.value);
  musicTrackTitle.textContent = file.name.replace(/\.[^/.]+$/, '');
  localAudioPlayer.play();
  setMusicUIState(true);
});

musicVolume.addEventListener('input', () => {
  const vol = parseFloat(musicVolume.value);
  localAudioPlayer.volume = vol;
  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime(vol, audioCtx.currentTime);
  }
});

// ==================== INITIALIZE ====================
updateTopStats();
renderQuiz();
renderFlashcard();
