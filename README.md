# Frontend Assessment – Filter Wilayah Indonesia

Aplikasi ini dibuat untuk memenuhi kebutuhan technical test Frontend menggunakan:

- React + Vite
- React Router (Data Mode)
- Tailwind CSS
- Tanpa library tambahan

## ✨ Fitur Utama

- Filter wilayah bertingkat:
  - Provinsi
  - Kota/Kabupaten
  - Kecamatan
- Data combobox dinamis berdasarkan pilihan sebelumnya
- State filter tersimpan di URL (tidak hilang saat refresh)
- Breadcrumb menampilkan wilayah aktif
- Tombol reset untuk kembali ke kondisi awal
- Menggunakan React Router **Data Loader**

---

## 🧪 Cara Menjalankan Project

### 1️⃣ Install dependency

```bash
npm install
2️⃣ Jalankan aplikasi
npm run dev

Aplikasi akan berjalan di:

http://localhost:5173
🧪 Cara Pengujian Sesuai Soal
✅ Kondisi awal

Saat pertama dibuka:

Hanya combobox Provinsi yang aktif

Kota/Kabupaten & Kecamatan masih kosong / disabled

✅ Pilih Provinsi

Kota/Kabupaten akan terisi sesuai provinsi yang dipilih

✅ Pilih Kota/Kabupaten

Kecamatan akan terisi sesuai kota/kabupaten yang dipilih

✅ Refresh browser

Setelah memilih wilayah:

Contoh:

Provinsi → Jawa Barat  
Kota → Kota Bandung  
Kecamatan → Coblong

Lalu refresh browser.

➡️ Data tidak hilang karena state disimpan di URL.

✅ Breadcrumb

Breadcrumb akan menampilkan:

Indonesia › Provinsi › Kota/Kabupaten › Kecamatan

Sesuai filter aktif.

✅ Tombol Reset

Tombol reset akan:

Menghapus semua filter

Kembali ke kondisi awal

🗂 Struktur Folder
src/
├── components/
│   ├── Breadcrumb.tsx
│   └── Combobox.tsx
├── data/
│   └── regions.ts
├── loaders/
│   └── regionLoader.ts
├── routes/
│   └── FilterPage.tsx
├── router.tsx
└── main.tsx
⚙️ Pendekatan Teknis
React Router Data Mode

Data wilayah di-load menggunakan loader berdasarkan query params:

/?province=xx&regency=xx&district=xx

Sehingga:

Tidak perlu global state

State tetap ada saat refresh

URL dapat dibagikan

Styling

Menggunakan Tailwind CSS tanpa UI library tambahan.

📌 Catatan

Data wilayah menggunakan data dummy lokal

Tidak ada API eksternal

Fokus pada arsitektur React Router & state berbasis URL

🚀 Build Production
npm run build