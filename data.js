// 1. DATA GEJALA
const symptoms = [
    {
        code: "G01",
        name: "Komputer atau laptop tidak bisa menyala",
        question: "Apakah komputer atau laptop tidak bisa menyala?",
        hint: "Perhatikan kondisi perangkat ketika tombol power ditekan."
    },
    {
        code: "G02",
        name: "Komputer menyala tetapi layar tidak menampilkan gambar",
        question: "Apakah komputer menyala tetapi layar tidak menampilkan gambar?",
        hint: "Perhatikan apakah layar tetap gelap meskipun perangkat menyala."
    },
    {
        code: "G03",
        name: "Komputer sering mengalami restart sendiri",
        question: "Apakah komputer sering mengalami restart sendiri?",
        hint: "Apakah perangkat mati kemudian menyala kembali tanpa perintah?"
    },
    {
        code: "G04",
        name: "Komputer berjalan sangat lambat",
        question: "Apakah komputer berjalan sangat lambat?",
        hint: "Misalnya membutuhkan waktu lama untuk membuka aplikasi."
    },
    {
        code: "G05",
        name: "Terdengar suara tidak normal dari perangkat",
        question: "Apakah terdengar suara tidak normal dari perangkat?",
        hint: "Perhatikan suara kipas atau komponen lainnya."
    },
    {
        code: "G06",
        name: "Perangkat mengalami panas berlebihan",
        question: "Apakah perangkat mengalami panas berlebihan?",
        hint: "Perhatikan apakah suhu perangkat terasa jauh lebih panas dari biasanya."
    },
    {
        code: "G07",
        name: "Komputer mengalami Blue Screen",
        question: "Apakah komputer pernah mengalami Blue Screen?",
        hint: "Perhatikan apakah muncul layar kesalahan sistem Windows."
    },
    {
        code: "G08",
        name: "Sistem operasi gagal melakukan booting",
        question: "Apakah sistem operasi gagal melakukan booting?",
        hint: "Misalnya perangkat berhenti pada logo saat dinyalakan."
    },
    {
        code: "G09",
        name: "Keyboard tidak merespons",
        question: "Apakah keyboard tidak merespons?",
        hint: "Coba perhatikan apakah tombol keyboard tidak dapat digunakan."
    },
    {
        code: "G10",
        name: "Touchpad atau mouse tidak berfungsi",
        question: "Apakah touchpad atau mouse tidak berfungsi?",
        hint: "Periksa apakah kursor tidak dapat digerakkan."
    },
    {
        code: "G11",
        name: "Koneksi WiFi tidak dapat digunakan",
        question: "Apakah koneksi WiFi tidak dapat digunakan?",
        hint: "Perhatikan apakah perangkat tidak dapat terhubung ke jaringan."
    },
    {
        code: "G12",
        name: "Baterai laptop cepat habis",
        question: "Apakah baterai laptop cepat habis?",
        hint: "Perhatikan apakah daya baterai berkurang lebih cepat dari biasanya."
    },
    {
        code: "G13",
        name: "Laptop tidak mengisi daya",
        question: "Apakah laptop tidak mengisi daya?",
        hint: "Perhatikan apakah persentase baterai tidak bertambah saat diisi."
    },
    {
        code: "G14",
        name: "Aplikasi sering mengalami Not Responding",
        question: "Apakah aplikasi sering mengalami Not Responding?",
        hint: "Perhatikan apakah aplikasi sering berhenti merespons."
    },
    {
        code: "G15",
        name: "Komputer sering mengalami Hang atau Freeze",
        question: "Apakah komputer sering mengalami Hang atau Freeze?",
        hint: "Perhatikan apakah komputer tiba-tiba tidak dapat digunakan sementara."
    }
];


// 2. DATA KERUSAKAN
const damages = [
    {
        code: "K01",
        name: "Gangguan RAM",
        description: "Terdapat indikasi gangguan pada memori RAM.",
        solution: "Periksa pemasangan RAM dan lakukan pemeriksaan memori. Jika tidak yakin, mintalah bantuan teknisi."
    },
    {
        code: "K02",
        name: "Gangguan HDD/SSD",
        description: "Terdapat indikasi gangguan pada media penyimpanan.",
        solution: "Periksa kondisi penyimpanan dan lakukan pencadangan data penting. Hindari pemeriksaan yang berisiko menghilangkan data."
    },
    {
        code: "K03",
        name: "Gangguan Sistem Operasi",
        description: "Terdapat indikasi kesalahan pada sistem operasi.",
        solution: "Coba gunakan fitur Startup Repair atau System Restore jika tersedia."
    },
    {
        code: "K04",
        name: "Gangguan Sistem Pendinginan",
        description: "Terdapat indikasi masalah pada sistem pendinginan perangkat.",
        solution: "Pastikan ventilasi tidak tertutup dan bawa perangkat ke teknisi untuk pemeriksaan kipas serta sistem pendingin."
    },
    {
        code: "K05",
        name: "Gangguan Power Supply/Adapter",
        description: "Terdapat indikasi masalah pada sumber daya perangkat.",
        solution: "Periksa kabel dan adaptor dari bagian luar. Gunakan adaptor yang sesuai spesifikasi dan mintalah bantuan teknisi jika masalah berlanjut."
    },
    {
        code: "K06",
        name: "Gangguan Motherboard",
        description: "Terdapat indikasi gangguan pada komponen utama perangkat.",
        solution: "Lakukan pemeriksaan lebih lanjut oleh teknisi karena motherboard membutuhkan pemeriksaan khusus."
    },
    {
        code: "K07",
        name: "Gangguan Keyboard/Mouse",
        description: "Terdapat indikasi masalah pada perangkat input.",
        solution: "Periksa koneksi perangkat, coba port USB lain, dan periksa pengaturan driver."
    },
    {
        code: "K08",
        name: "Gangguan Jaringan WiFi",
        description: "Terdapat indikasi masalah pada koneksi atau konfigurasi jaringan.",
        solution: "Periksa koneksi WiFi, coba sambungkan ulang jaringan, dan periksa pengaturan jaringan perangkat."
    }
];


// 3. DATA ATURAN (RULE BASE)
const rules = [
    {
        code: "R01",
        symptoms: ["G02", "G03"],
        damage: "K01",
        cf: 0.80
    },
    {
        code: "R02",
        symptoms: ["G07", "G15"],
        damage: "K01",
        cf: 0.75
    },
    {
        code: "R03",
        symptoms: ["G04", "G14"],
        damage: "K02",
        cf: 0.80
    },
    {
        code: "R04",
        symptoms: ["G08", "G04"],
        damage: "K02",
        cf: 0.85
    },
    {
        code: "R05",
        symptoms: ["G07", "G08"],
        damage: "K03",
        cf: 0.85
    },
    {
        code: "R06",
        symptoms: ["G03", "G07"],
        damage: "K03",
        cf: 0.75
    },
    {
        code: "R07",
        symptoms: ["G05", "G06"],
        damage: "K04",
        cf: 0.85
    },
    {
        code: "R08",
        symptoms: ["G06", "G15"],
        damage: "K04",
        cf: 0.75
    },
    {
        code: "R09",
        symptoms: ["G01", "G13"],
        damage: "K05",
        cf: 0.80
    },
    {
        code: "R10",
        symptoms: ["G03", "G01"],
        damage: "K05",
        cf: 0.75
    },
    {
        code: "R11",
        symptoms: ["G01", "G02"],
        damage: "K06",
        cf: 0.80
    },
    {
        code: "R12",
        symptoms: ["G02", "G05"],
        damage: "K06",
        cf: 0.70
    },
    {
        code: "R13",
        symptoms: ["G09", "G10"],
        damage: "K07",
        cf: 0.95
    },
    {
        code: "R14",
        symptoms: ["G11", "G04"],
        damage: "K08",
        cf: 0.75
    },
    {
        code: "R15",
        symptoms: ["G11", "G15"],
        damage: "K08",
        cf: 0.70
    },
    {
        code: "R16",
        symptoms: ["G12", "G13"],
        damage: "K05",
        cf: 0.80
    }
];


// 4. FUNGSI MENGAMBIL NAMA GEJALA
function getSymptomName(code) {

    const symptom = symptoms.find(item =>
        item.code === code
    );

    return symptom ? symptom.name : "Gejala tidak ditemukan";
}


// 5. FUNGSI MENGAMBIL NAMA KERUSAKAN
function getDamageName(code) {

    const damage = damages.find(item =>
        item.code === code
    );

    return damage ? damage.name : "Kerusakan tidak ditemukan";
}


// 6. FUNGSI MENGAMBIL INFORMASI KERUSAKAN
function getDamageInfo(code) {

    return damages.find(item =>
        item.code === code
    );
}
