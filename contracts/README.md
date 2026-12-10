# SERA Smart Contracts

> **Status: Belum diimplementasikan.** Dokumen ini adalah orientasi desain awal, bukan spesifikasi audit atau izin untuk menerbitkan token.

## Tujuan

Mendukung pencatatan token series yang merepresentasikan hak ekonomi yang didefinisikan pada dokumen proyek untuk satu properti tertentu. Token tidak otomatis memberikan kepemilikan tanah atau saham SPV.

## Batas MVP dari PRD

- Target jaringan: EVM-compatible testnet; jaringan final belum dipilih.
- Model token: permissioned token sederhana untuk testnet. ERC-3643 hanya kandidat untuk evaluasi produksi, bukan keputusan final.
- Setiap properti mempunyai token series tersendiri: KOS001, KOS002, KOS003, dan KOS004.
- Authorized supply harus dibatasi; alokasi awal harus mengikuti status subscription dan proses settlement yang disepakati.
- MVP tidak menyediakan transfer antar-investor, perdagangan peer-to-peer, listing, order book, matching, atau transaksi secondary market.
- Pembayaran IDR pada MVP hanya simulasi; tidak ada dana sungguhan.
- Jangan menaruh data pribadi, KTP, data tenant, atau dokumen asli di blockchain.

## Cakupan kontrak yang perlu dirancang

1. Identitas series dan kaitan series ke satu `propertyId` serta dokumen proyek yang relevan.
2. Batas supply, kontrol issuance, serta alokasi token awal yang dapat diaudit.
3. Permissioning pemegang dan operator; definisi role dan proses perubahan role.
4. Status series (misalnya aktif/dijeda) dan perilaku ketika ada kesalahan atau keadaan darurat.
5. Event minimum agar backend/indexer dapat merekonsiliasi deployment, perubahan role, issuance, alokasi, dan perubahan status.
6. Hubungan alokasi dengan payment/closing record: transaksi kontrak tidak boleh dianggap sebagai bukti pembayaran IDR off-chain.

## Invarian dan kontrol keamanan

- Total token yang diterbitkan tidak pernah melampaui authorized supply.
- Issuance hanya dapat dilakukan oleh role berwenang dan harus tercatat dengan referensi yang dapat direkonsiliasi.
- Role administratif dibatasi, dipisahkan, dan perubahan sensitif memiliki audit trail.
- Tidak ada fungsi transfer investor-ke-investor pada scope MVP; jangan mengandalkan UI untuk menegakkan larangan ini.
- Uji akses tanpa hak, supply edge cases, replay/idempotency pada operasi yang dipanggil ulang, pause/recovery, dan kegagalan integrasi.
- Simpan hanya identifier/hash yang memang dibutuhkan on-chain; hindari data pribadi dan rahasia.
- Kontrak perlu review keamanan independen sebelum penggunaan dengan aset atau dana nyata.

## Alur konseptual

`proyek/properti disetujui` → `series dan supply dikonfigurasi` → `subscription/settlement dinyatakan valid oleh proses backend` → `alokasi awal diotorisasi` → `receipt dan event diindeks` → `backend merekonsiliasi hasil dengan catatan investor`.

Ini alur rancangan, bukan implementasi yang tersedia. PRD saat ini menetapkan simulasi IDR, jadi alur tersebut tidak memindahkan atau menerima uang.

## Keputusan yang masih terbuka

- Chain/testnet final dan konfigurasi deployment.
- Standar token/implementasi permissioned dan kompatibilitas wallet.
- Apakah satu kontrak mengelola banyak series atau setiap series memakai kontrak terpisah.
- Model upgradeability, admin/multisig, custody, key management, pause, dan recovery.
- ABI, event schema, metadata URI, serta aturan finality/reorg.
- Mekanisme legal yang mendefinisikan hak ekonomi dan proses produksi.

## Sebelum produksi

Validasi hukum dan perizinan, hak investor, dokumen proyek, struktur SPV, pajak, kustodi, settlement, KYC/AML, kebijakan privasi, threat model, audit kontrak, incident response, serta rekonsiliasi dengan penasihat hukum dan pihak berwenang. PRD hackathon bukan prospektus atau penawaran investasi.

## Referensi

- [`../docs/PRD_SERA_HACKATHON_MVP_v0.7.md`](../docs/PRD_SERA_HACKATHON_MVP_v0.7.md)
