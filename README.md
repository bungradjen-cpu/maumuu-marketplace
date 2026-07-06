# MauMuu Marketplace Static Site

Deliverable ini adalah static SPA ringan tanpa build step. Buka `index.html` langsung di browser, atau upload seluruh folder ini ke hosting statis.

## Struktur

- `index.html` - shell halaman
- `styles.css` - styling mobile-first
- `scripts/product-data.js` - data kategori, produk, harga, image mapping, dan Drive IDs
- `scripts/app.js` - routing, filter, search, cart drawer, product detail, WhatsApp template
- `assets/images/` - optimized `.webp` untuk website
- `assets/source/` - source `.jpg` dari Drive untuk arsip lokal

## Mengganti Image ke Google Drive Direct Link

Di `scripts/product-data.js`, setiap product image punya format:

```js
{ src: localAsset("gamis/mawar-01.webp"), id: "GOOGLE_DRIVE_FILE_ID", alt: "..." }
```

Jika ingin memakai direct Google Drive image URL, ganti menjadi:

```js
{ src: driveImage("GOOGLE_DRIVE_FILE_ID"), id: "GOOGLE_DRIVE_FILE_ID", alt: "..." }
```

Template yang dipakai:

```txt
https://lh3.googleusercontent.com/d/[FILE_ID]
```

Catatan: direct link Google Drive tetap butuh file/folder yang bisa dilihat publik atau oleh akun yang sedang login.

## Asumsi Data

Drive root berisi `One set 335.000`, `Gamis 275.500`, dan `One set 315.000`. Karena tidak ada folder bernama `Tunik`, kategori `Tunik` dimapping ke folder `One set 315.000` / motif `Semi Rok`.

## WhatsApp

Saat nomor admin tersedia, isi `whatsappPhone` di `scripts/product-data.js` dengan format internasional tanpa tanda plus, misalnya `6281234567890`, agar tombol WhatsApp memakai link template native `wa.me`.

Link checkout kategori sekarang disimpan di `MAUMUU_CONFIG.checkoutLinks`:

- Tunik Rp 315.000: `https://wa.link/xx5p5k`
- Gamis Rp 275.500: `https://wa.link/wj3err`
- One Set Rp 335.000: `https://wa.link/pcxsq6`

Floating WhatsApp popup memakai mapping yang sama, jadi cukup update object tersebut jika link admin berubah.
