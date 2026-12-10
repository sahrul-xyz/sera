# SERA

SERA adalah prototype platform investasi properti kos-kosan berbasis **Real-World Assets (RWA)**. Proyek ini mendemonstrasikan alur untuk melihat properti, berlangganan penawaran awal secara simulasi, dan memantau portofolio investor serta operasional properti oleh SPV.

## Cakupan prototype

- Empat properti demo di Jakarta, masing-masing dengan token series tersendiri.
- Simulasi primary subscription dan alokasi token; tidak menerima uang sungguhan.
- Dashboard investor dan halaman operasional SPV untuk data properti, kamar, penyewa, transaksi, dan laporan.
- Secondary market hanya ditampilkan sebagai fitur **Coming Soon**. Jual-beli dan transfer token antar-investor belum tersedia.

## Teknologi

- React 19, TypeScript, dan Vite 8
- Tailwind CSS 4
- React Router, Motion, dan Lenis

## Menjalankan frontend

Prasyarat: Node.js dan pnpm.

```bash
cd frontend
pnpm install
pnpm dev
```

Vite akan menampilkan alamat lokal untuk membuka aplikasi di browser. Perintah lainnya (dijalankan dari folder `frontend/`):

```bash
pnpm build    # build produksi
pnpm preview  # pratinjau build lokal
```

## Dokumentasi

- [PRD SERA Hackathon MVP](docs/PRD_SERA_HACKATHON_MVP_v0.7.md)
- [Spesifikasi frontend](docs/frontend.md)
