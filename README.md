# Baraflow

[Demo langsung](https://baraflow.vercel.app)

Profil perusahaan fiktif dengan katalog empat pompa tambang. Gulir untuk memisahkan komponen, lalu pilih komponen untuk melihat detailnya.

## Menjalankan di komputer

Jalankan `python3 -m http.server 8080 --directory dist` dari folder proyek dan buka http://localhost:8080.

Semua berkas situs siap pakai berada di `dist/`. Logika model dan interaksi ada di `dist/pump.js`. Sumber perender tersedia di `renderer.c` dan skrip gambar katalog di `render-catalog.mjs`. Vercel menyajikan folder `dist` tanpa langkah build tambahan.

Data produk dan perusahaan hanya untuk demonstrasi portofolio.
