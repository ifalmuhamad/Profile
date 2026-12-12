# Profil Frontend Developer (Statis & Terkunci)

Proyek halaman profil pribadi yang dibuat menggunakan **HTML, CSS, dan Vanilla JavaScript**. Halaman ini didesain secara khusus dengan tema **hitam pekat (monokrom)**, **tanpa animasi (statis)**, dan **bersifat read-only (terkunci)**. Orang lain yang membuka halaman ini tidak dapat mengubah data apa pun karena tidak ada form input atau tombol edit.

## ✨ Fitur Utama

- 🔒 **Read-Only & Terkunci**: Tidak ada `input`, `textarea`, atau `localStorage`. Semua data murni dirender dari kode.
- 🖤 **Tema Gelap Seimbang**: Background luar (body) hitam pekat, dipadukan dengan kartu profil yang dapat diberi gambar.
- 🖼️ **Kustomisasi Background & Banner**: Mendukung penggunaan gambar `.jpg`, `.png`, atau gradient CSS langsung dari konfigurasi.
- 🚫 **Tanpa Animasi**: Sesuai permintaan, tidak ada efek transisi, hover yang berlebihan, atau animasi bergerak.
- 📊 **Bar Keahlian (Skills)**: Menampilkan persentase skill frontend secara statis.
- 🔗 **Tautan GitHub**: Link GitHub bisa diklik dan langsung membuka tab baru.
- 📱 **Responsif**: Tampilan menyesuaikan dengan baik di layar HP maupun desktop.

## 📁 Struktur Folder

Pastikan file-file ini berada dalam satu folder:
```text
📁 folder-profil/
├── index.html       # Struktur halaman
├── style.css        # Tampilan (warna, layout, font)
├── script.js        # Data profil & logika render
├── README.md        # Dokumentasi ini
│
├── banner.jpg       # (Opsional) Gambar untuk banner atas
├── card-bg.jpg      # (Opsional) Gambar untuk background dalam kartu
└── avatar.jpg       # (Opsional) Foto profil
