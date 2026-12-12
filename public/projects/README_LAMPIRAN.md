# Cara Menambahkan Lampiran Gambar Proyek Nyata (BuiltByL)

Folder ini (`public/projects/`) disiapkan untuk menyimpan screenshot, ERD, flowchart, atau hasil desain proyek nyata Anda.

## Langkah Cepat (30 Detik)
1. **Salin file gambar** (`.png`, `.jpg`, atau `.webp`) ke folder `public/projects/` ini.
   Contoh nama file yang sudah disiapkan:
   - `pos-restoran-ui.png` & `pos-restoran-rbac.png`
   - `ruteku-dashboard.png` & `ruteku-ticket.png`
   - `builtbyl-hero.png` & `builtbyl-arch.png`
   - `simatu-flowchart.png` & `simatu-matrix.png`
   - `ontask-erd-3nf.png` & `ontask-mysql.png`
   - `naive-bayes-colab.png` & `naive-bayes-chart.png`
   - `kebaya-carousel.png` & `kebaya-infografis.png`

2. **Buka `src/content.js`**, cari proyek terkait pada bagian `deliverables.gallery`, lalu isi properti `image`:
   ```js
   image: '/projects/ruteku-dashboard.png',
   ```
   *(Opsional)* Anda juga dapat mengisi `liveUrl` (tautan demo / Colab / Canva / Figma) dan `repoUrl` (tautan GitHub) di bagian `deliverables` proyek yang sama.

3. **Simpan file** — gambar asli Anda akan langsung muncul otomatis di tab **Lampiran** lengkap dengan fitur klik untuk perbesar (*Lightbox Zoom*), menggantikan pratinjau blueprint bawaan!
