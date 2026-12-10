# SERA Backend

> **Status: Belum diimplementasikan.** Folder ini hanya berisi rancangan awal; belum ada API, server wallet, indexer, database, atau layanan backend.

## Tujuan

Menyediakan batas layanan server untuk aplikasi SERA: API domain investor/properti/SPV, orkestrasi operasi yang memerlukan otorisasi, server wallet bila disepakati, dan indexer EVM untuk membaca serta merekonsiliasi event kontrak.

## Batas MVP dari PRD

- Satu Portfolio SPV mengelola empat properti dengan token series individual: KOS001–KOS004.
- Ledger pendapatan, biaya, cadangan, investor pool, dan distribusi dipisahkan per properti; laporan konsolidasi SPV tidak menghapus pemisahan tersebut.
- Primary subscription dan settlement IDR pada MVP bersifat simulasi. Tidak memproses dana sungguhan, payment gateway, escrow, atau kustodi produksi.
- Target blockchain adalah EVM-compatible testnet; jaringan final belum ditentukan.
- MVP tidak menyediakan transfer token antar-investor atau secondary market.
- KYC pada prototype bukan pemeriksaan identitas produksi.

## Domain tanggung jawab yang direncanakan

- Identitas dan profil investor; status autentikasi dan otorisasi.
- Properti, token series, status offering, dan batas supply.
- Subscription dan catatan status pembayaran/alokasi, dengan riwayat perubahan.
- Operasional properti: kamar, tenant references, pendapatan, biaya, maintenance, dan laporan.
- Perhitungan distribusi per token series berdasarkan snapshot dan formula yang dapat direproduksi.
- Indexing event kontrak dan rekonsiliasi state backend dengan receipt/event jaringan.
- Audit trail untuk aksi dan transaksi kritis.

## Alur integrasi konseptual

1. Frontend meminta data atau memulai subscription melalui API setelah autentikasi.
2. Backend memvalidasi hak akses, status KYC/wallet yang relevan, series aktif, jumlah token, dan sisa supply.
3. Dalam MVP, status IDR dicatat sebagai simulasi; tidak boleh ditampilkan sebagai pembayaran nyata.
4. Jika alur testnet dipakai, layanan transaksi hanya menjalankan operasi yang diotorisasi sesuai kebijakan signing yang nanti dipilih.
5. Indexer memproses event/receipt secara idempotent, mencatat status finality/reorg, dan merekonsiliasi alokasi.
6. Portfolio, subscription, laporan properti, dan distribusi mengambil state konsisten dari sumber data yang disepakati.

## Keamanan dan reliabilitas

- Terapkan authentication dan authorization server-side; jangan percaya status/role yang hanya berasal dari browser.
- Batasi setiap query/mutasi pada investor, property, dan SPV yang berhak diakses.
- Gunakan idempotency key dan state transition eksplisit untuk mencegah alokasi ganda saat request/event diulang.
- Validasi supply secara bersama pada semua investor dan cegah kondisi oversell.
- Simpan audit trail append-only untuk aksi penting; lindungi dari perubahan tanpa jejak.
- Rahasia signing tidak boleh dikirim ke frontend, repository, log, atau database tanpa proteksi yang sesuai. Jangan pernah meminta seed phrase/private key pengguna.
- Indexer harus menangani event duplikat, urutan event, reorg/finality, retry, dan rekonsiliasi.
- Minimalkan data pribadi; tentukan retensi, enkripsi, akses, backup, dan prosedur insiden sebelum produksi.
- Server wallet bukan keputusan custody: model custody, tanggung jawab, approval, dan key management perlu tinjauan keamanan/hukum tersendiri.

## Keputusan yang masih terbuka

- Framework/runtime API, struktur layanan, database dan migration strategy.
- Kontrak API, autentikasi, session/token lifecycle, dan kebijakan authorization.
- Sumber data utama untuk saldo, payment state, dan distribution snapshot.
- Chain/RPC provider, indexer strategy, konfirmasi finality, dan penanganan reorg.
- Apakah server wallet dibutuhkan, serta model signing/custody dan approval.
- Idempotency, retry, queue, observability, backup, deployment, dan target operasional.
- Data pribadi yang diperlukan, dasar pemrosesan, retensi, dan kontrol akses.

## Non-goals saat ini

Tidak membuat layanan produksi, menyimpan dana, memproses pembayaran riil, melakukan KYC produksi, menjamin distribusi/return, atau menyediakan perdagangan/transfer token sekunder.

## Referensi

- [`../docs/PRD_SERA_HACKATHON_MVP_v0.7.md`](../docs/PRD_SERA_HACKATHON_MVP_v0.7.md)
- [`../docs/frontend.md`](../docs/frontend.md)
