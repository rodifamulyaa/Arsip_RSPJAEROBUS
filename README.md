# Arsip RSPJ Aerobus

Aplikasi arsip RSPJ dengan format mengikuti file REALISASI SJ.

## Struktur
- index.html  : halaman utama
- css/style.css : tampilan
- js/app.js   : fitur dan perhitungan

## Cara pakai
1. Buka folder ini di VS Code (File > Open Folder).
2. Klik kanan index.html, pilih Open with Live Server (kalau extension Live Server terpasang), atau buka langsung di Chrome.

## Aturan perhitungan
- Saku pramugara (realisasi): PS <=26 = 175.000; 27-29 = 225.000; 30-40 = 275.000
- Saku driver: PS <=26 = 325.000; 27-29 = 425.000; 30-40 = 525.000
- Selisih = total uang jalan - total realisasi
- Total makan dihitung terpisah dari total utama

Data tersimpan di localStorage browser. Gunakan Ekspor CSV untuk cadangan.
