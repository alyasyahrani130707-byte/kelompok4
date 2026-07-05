// Bank soal — Kuis Sains & Rasa Ingin Tahu
// Setiap objek: category, question, options[4], correctIndex, explanation

const QUESTIONS = [
  {
    category: "Dasar Web",
    question: "Bahasa yang digunakan untuk membuat struktur dasar halaman web adalah..",
    options: ["CSS", "HTML", "JavaScript", "PHP"],
    correctIndex: 1,
    explanation: "HTML digunakan untuk membuat struktur atau kerangka halaman web."
  },
  {
    category: "Dasar Web",
    question:"CSS digunakan untuk...",
    options: ["Mengatur tampilan halaman web", "Membuat database", "Mengolah data", "Menjalankan server"],
    correctIndex: 0,
    explanation:  "CSS berfungsi mengatur tampilan seperti warna, font, dan layout halaman web."
  },
  {
    category: "JavaScript",
    question: "JavaScript digunakan untuk...",
    options: ["Membuat halaman menjadi interaktif", "Mengatur jaringan", "Mengedit gambar", "Mengelola database"],
    correctIndex: 0,
    explanation: "JavaScript membuat halaman web menjadi dinamis dan interaktif."
  },
  {
    category: "JavaScript",
    question: "Manakah cara yang benar untuk mendeklarasikan variabel pada JavaScript modern?",
    options: ["var", "let", "const", "Semua benar"],
    correctIndex: 3,
    explanation: "JavaScript mendukung deklarasi variabel menggunakan var, let, dan const, meskipun let dan const lebih disarankan pada JavaScript modern."
  },  
  {
    category: "CSS",
    question: "Properti CSS yang digunakan untuk mengatur ukuran huruf adalah...",
    options: ["font-style", "font-size", "font-weight", "text-size"],
    correctIndex: 1,
    explanation: "Properti font-size digunakan untuk mengatur ukuran teks."
  },
  {
    category: "CSS",
    question: "Properti CSS yang digunakan untuk mengubah warna teks adalah...",
    options: ["background", "font-size", "color", "text-align"],
    correctIndex: 2,
    explanation: "Properti color digunakan untuk mengatur warna teks."
  },
  {
    category: "JavaScript",
    question: "Fungsi yang digunakan untuk menampilkan pesan pop-up di browser adalah...",
    options:  ["console.log()", "prompt()", "alert()", "print()"],
    correctIndex: 2,
    explanation: "alert() digunakan untuk menampilkan kotak dialog berisi pesan."
  },  
  {
    category:  "HTML",
    question:  "Ekstensi file yang umum digunakan untuk halaman web adalah...",
    options: [".css", ".js", ".html", ".php"],
    correctIndex: 2,
    explanation: "File HTML biasanya memiliki ekstensi .html."
  },
  {
    category:  "CSS",
    question:  "Properti CSS yang digunakan untuk mengubah warna latar belakang adalah...",
    options: ["background-color", "color", "border", "font-weight"],
    correctIndex: 0,
    explanation: "background-color digunakan untuk mengubah warna latar belakang."
  },
  {
    category:  "Dasar Web",
    question:  "Urutan yang benar dalam membangun tampilan web adalah...",
    options:  [
      "HTML → CSS → JavaScript",
      "JavaScript → HTML → CSS",
      "CSS → HTML → JavaScript",
      "PHP → CSS → HTML"
    ],
    correctIndex: 0,
    explanation: "HTML membuat struktur, CSS mengatur tampilan, dan JavaScript menambahkan interaktivitas."
  }
];
