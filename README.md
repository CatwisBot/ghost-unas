# Tema Ghost — Universitas Nasional

Tema Ghost custom untuk **Universitas Nasional (UNAS)** yang dibangun menggunakan Tailwind CSS dan Vite.

- **Kompatibilitas:** Ghost `>= 5.0.0` (diuji di Ghost `6.23.0`)
- **Aset:** `assets/css/tailwind.css` dan `assets/js/main.js` sudah di-build, sehingga tema bisa langsung digunakan tanpa wajib menjalankan `npm run build` terlebih dahulu.

---

## Prasyarat

- **Node.js** (disarankan v18 / v20 / v22 LTS)
- **Ghost CLI** (untuk menjalankan Ghost secara lokal):
  ```bash
  npm install -g ghost-cli
  ```

---

## Cara Menjalankan di Lokal

### 1. Siapkan Ghost lokal (jika belum ada)

Buat folder baru untuk proyek Ghost lokal lalu install:

```bash
mkdir ghost-unas
cd ghost-unas
ghost install local
```

Setelah selesai, Ghost biasanya berjalan di `http://localhost:2368/` dan halaman admin di `http://localhost:2368/ghost/`.

### 2. Clone tema ke folder `content/themes/`

```bash
cd content/themes
git clone https://github.com/CatwisBot/ghost-unas.git universitas-nasional
```

### 3. Pasang `routes.yaml` (wajib agar halaman custom tidak 404)

Kembali ke root folder Ghost (`ghost-unas`), lalu salin file `routes.yaml` dari tema ke `content/settings/`:

```bash
cd ../..
cp content/themes/universitas-nasional/routes.yaml content/settings/routes.yaml
```

*(Di PowerShell Windows bisa juga pakai: `Copy-Item content/themes/universitas-nasional/routes.yaml content/settings/routes.yaml`)*

> **Alternatif lewat Ghost Admin:** Upload file `routes.yaml` melalui **Settings → Labs → Routes → Upload routes file**.

### 4. Restart Ghost & aktifkan tema

```bash
ghost restart
```

Kemudian:
1. Buka **Ghost Admin**: `http://localhost:2368/ghost/`
2. Masuk ke **Settings → Design & branding → Change theme**
3. Pilih **Installed** → aktifkan **`universitas-nasional`**

> **Tips alternatif (tanpa Git):** Download repository ini sebagai ZIP dari GitHub, pastikan isi folder tema berada di root ZIP (berisi `package.json`, `index.hbs`, dll.), lalu upload lewat **Settings → Design & branding → Change theme → Upload theme**.

---

## Development (Jika Ingin Edit CSS / JS)

Masuk ke folder tema lalu install devDependencies:

```bash
cd content/themes/universitas-nasional
npm install
```

Perintah yang tersedia:

| Perintah | Fungsi |
| :--- | :--- |
| `npm run dev:css` | Watch & compile ulang Tailwind CSS saat file `.hbs` / `.js` berubah |
| `npm run dev:js` | Watch & bundle ulang JS (`src/js/main.js` → `assets/js/main.js`) dengan Vite |
| `npm run build:css` | Build CSS minify untuk produksi |
| `npm run build:js` | Build JS untuk produksi |
| `npm run build` | Build keduanya (CSS + JS) sekaligus |

> **Catatan Windows PowerShell:** Jika muncul error *execution policy* saat menjalankan `npm` atau `ghost`, gunakan `npm.cmd` dan `ghost.cmd`.

---

## Struktur Utama

```text
universitas-nasional/
├── assets/
│   ├── css/
│   │   ├── tailwind.input.css   # Sumber CSS Tailwind
│   │   └── tailwind.css         # Hasil build CSS
│   ├── images/                  # Gambar & ikon tema
│   └── js/
│       └── main.js              # Hasil bundle JS (Vite)
├── partials/
│   ├── akademik/                # Komponen halaman akademik
│   ├── home/                    # Section halaman beranda
│   ├── kemahasiswaan/           # Komponen halaman kemahasiswaan
│   ├── tentang/                 # Komponen halaman tentang UNAS
│   ├── ui/                      # Komponen UI umum (hero, shell)
│   ├── footer.hbs
│   ├── navigation.hbs
│   └── post-card.hbs
├── src/js/                      # Sumber JavaScript modular
│   ├── main.js
│   └── modules/
├── custom-*.hbs                 # Template halaman custom
├── author.hbs
├── default.hbs
├── error.hbs
├── error-404.hbs
├── index.hbs
├── page.hbs
├── post.hbs
├── tag.hbs
├── package.json
├── routes.yaml                  # Mapping route halaman custom (copy ke content/settings/)
├── tailwind.config.js
└── vite.config.js
```
