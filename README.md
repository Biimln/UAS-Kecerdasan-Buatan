# PC Doctor — Sistem Pakar Diagnosis Kerusakan Komputer dan Laptop

UAS Kecerdasan Buatan, Universitas Pamulang. Kategori A: Sistem Pakar Cerdas.

Metode: **Forward Chaining** (pencocokan gejala dengan aturan) + **Certainty Factor** (tingkat keyakinan diagnosis).

## Cara menjalankan
Tanpa instalasi dan tanpa dependensi. Buka `index.html` di browser modern (Chrome/Edge/Firefox).

Pengujian otomatis (opsional, butuh Node.js):
```
node tests/test.js
```

## Struktur berkas
| Berkas | Fungsi |
|---|---|
| `index.html` | Halaman beranda, konsultasi, dan hasil |
| `style.css` | Tampilan |
| `data.js` | Basis pengetahuan: 15 gejala, 8 kerusakan, 16 aturan |
| `forward-chaining.js` | Mesin inferensi forward chaining + jejak pemeriksaan aturan |
| `certainty-factor.js` | Kombinasi CF: `CF = CFlama + CFaturan × (1 − CFlama)` |
| `script.js` | Alur konsultasi dan tampilan hasil |
| `tests/test.js` | 8 skenario uji + pemeriksaan integritas basis pengetahuan |

## Alur proses
Jawaban pengguna (Ya/Tidak) → fakta gejala → forward chaining memeriksa 16 aturan → aturan aktif → CF digabung per kerusakan → diurutkan dari keyakinan tertinggi.

## Catatan
Prototipe akademik. Hasil berupa dugaan awal, bukan pengganti pemeriksaan teknisi.
