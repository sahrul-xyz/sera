# PRODUCT REQUIREMENTS DOCUMENT (PRD)

# SERA — Hackathon MVP

**Versi:** 0.7  
**Tanggal:** 9 Desember 2026  
**Status:** Draft untuk implementasi prototype hackathon  
**Bahasa:** Indonesia  
**Benchmark UX:** Property discovery, property detail, dan referensi secondary market sebagai fitur lanjutan berstatus Coming Soon  
**Target pasar konsep:** Indonesia  
**Platform:** Responsive web application  
**Environment:** EVM testnet dan simulasi IDR  

---

## Riwayat versi

| Versi | Perubahan |
|---|---|
| 0.1 | Riwayat awal: satu Portfolio SPV, dua properti demo, dan fokus pada secondary market; scope ini tidak berlaku lagi setelah v0.6. |
| 0.2 | Diperluas menjadi empat properti di empat wilayah Jakarta; tiga Buy-to-Rent dan satu Buy-to-Convert. Mempertahankan keseluruhan alur bisnis utama ARVESTA dengan implementasi testnet dan simulasi untuk proses dunia nyata. |
| 0.3 | Riwayat model pendapatan sebelumnya: management fee dan marketplace fee; marketplace fee dihapus pada v0.6 seiring penghapusan secondary market. |
| 0.4 | Memperluas simulasi Model B dengan perhitungan distribution pool untuk KOS001–KOS004, contoh entitlement investor 10% pada setiap token series yang beroperasi, konsolidasi hasil kuartalan, serta acceptance criteria distribusi. |
| 0.5 | Menetapkan SERA sebagai brand produk dan memperjelas onboarding wallet: pengguna login/register terlebih dahulu; Connect Wallet tersedia setelah autentikasi dan diwajibkan hanya untuk fitur yang memerlukan transaksi atau verifikasi token on-chain. |
| 0.6 | Menghapus Secondary Market dan seluruh alur listing/pembelian token antar-investor dari MVP; menghapus marketplace fee; membatasi MVP pada primary offering, kepemilikan token, operasional properti, dan simulasi distribusi. Exit investor menjadi keputusan kontraktual di luar fitur MVP. |
| 0.7 | Menetapkan Secondary Market sebagai fitur lanjutan berstatus Coming Soon. MVP tetap tidak mendukung listing, pembelian/penjualan token antar-investor, atau transfer token; UI hanya menampilkan pemberitahuan Coming Soon tanpa transaksi. |

Catatan: keputusan pada versi 0.1 dan 0.3 yang menyebut secondary market sebagai fitur MVP atau marketplace fee bersifat historis. Versi 0.7 mempertahankan penghapusan secondary market dari MVP, tetapi menempatkannya sebagai fitur lanjutan berstatus Coming Soon.

## Keputusan produk yang menjadi baseline

| Komponen | Keputusan |
|---|---|
| Brand | SERA |
| Product | SERA — Real Estate RWA Investment Platform |
| Fokus aset | Kos-kosan |
| Wilayah demo | Jakarta Selatan, Jakarta Utara, Jakarta Pusat, Jakarta Timur |
| Jumlah properti demo | 4 |
| Struktur SPV | 1 Portfolio SPV mengelola 4 properti |
| Strategi akuisisi | 3 Buy-to-Rent dan 1 Buy-to-Convert |
| Token model | Individual Property Token; satu token series per properti |
| Property operations | SPV menjadi asset holder; operasional properti dijalankan melalui staf internal/vendor. PT ARVESTA dapat menyediakan jasa pengelolaan SPV berdasarkan perjanjian jasa. |
| Akuntansi | Property-level accounting dan laporan konsolidasi SPV |
| Hak ekonomi | Didefinisikan per properti/token series dalam dokumen proyek; tidak otomatis saham SPV atau kepemilikan sertifikat tanah |
| Initial issuance | Primary offering dan alokasi token awal; token tidak dapat diperdagangkan atau ditransfer antar-investor pada MVP |
| Investor exit MVP | Tidak tersedia melalui aplikasi pada MVP; mekanisme maturity/penjualan aset dan penyelesaian hak investor harus diatur dalam dokumen proyek sebelum produksi |
| Secondary Market | Fitur lanjutan berstatus Coming Soon; belum aktif, belum memiliki tanggal peluncuran, dan tidak menyediakan transaksi pada MVP |
| Settlement | Simulasi IDR hanya untuk primary subscription; tidak menerima uang nyata |
| Blockchain | EVM-compatible testnet; jaringan final belum dikunci |
| Wallet | MetaMask atau wallet EVM lain yang didukung pada testnet; dihubungkan setelah login/register dan bukan sebagai metode login |
| KYC | Mock KYC untuk demo; bukan verifikasi identitas produksi |
| Token standard | Permissioned token sederhana untuk testnet; ERC-3643 dievaluasi sebagai kandidat produksi |
| Pendapatan PT ARVESTA | Management fee 5% dari kas sewa yang benar-benar diterima sebagai asumsi MVP; tidak ada marketplace fee atau platform service fee terpisah |

> **Batas penggunaan dokumen:** PRD ini adalah spesifikasi prototype hackathon, bukan prospektus, opini hukum, penawaran investasi, atau izin untuk menerbitkan token. Seluruh data properti dan pembayaran adalah simulasi. Tidak ada dana investasi nyata atau akuisisi properti nyata dalam MVP. Token MVP tidak dapat diperdagangkan atau ditransfer antar-investor melalui aplikasi. Sebelum produksi, klasifikasi token, hak investor, struktur SPV, mekanisme maturity/exit, pengalihan hak tanah, primary offering, settlement, kustodian, pajak, serta perizinan wajib divalidasi oleh penasihat hukum dan pihak berwenang.

---

# 1. Ringkasan Produk

## 1.1 Product vision

SERA adalah platform investasi properti kos-kosan berbasis Real-World Asset (RWA). Platform menghubungkan pengajuan dan evaluasi properti, primary offering dan alokasi token awal, pencatatan operasional kos-kosan, tokenisasi hak ekonomi per properti, serta simulasi distribusi pendapatan.

Pada MVP, satu Portfolio SPV mengelola empat properti kos-kosan di Jakarta. Setiap properti mempunyai token series individual, ledger operasional dan finansial tersendiri, investor pool tersendiri, serta snapshot distribusi tersendiri. Investor dapat memilih token series berdasarkan properti yang diminatinya. MVP tidak menyediakan jual-beli atau transfer token antar-investor. Secondary Market ditampilkan hanya sebagai fitur lanjutan berstatus Coming Soon, tanpa kemampuan transaksi.

## 1.2 Problem statement

Investasi properti membutuhkan modal besar dan prosesnya sering terasa sulit diakses investor dengan modal lebih kecil. Informasi tentang aset, pendapatan sewa, biaya operasional, tingkat okupansi, dan hak investor dapat tersebar di banyak dokumen serta sistem.

Di sisi lain, pemilik/pengelola proyek membutuhkan proses yang terstruktur untuk mengajukan properti, menilai kelayakan, memperoleh pendanaan, mengelola operasional, dan melaporkan performa aset.

## 1.3 Proposed solution

SERA menyediakan satu sistem yang menghubungkan:

1. **Property acquisition:** pengajuan, pemeriksaan, dan simulasi persetujuan properti.
2. **Portfolio SPV:** satu SPV demo mengelola beberapa aset.
3. **Individual property token:** setiap properti memiliki token series sendiri.
4. **Primary investment simulation:** investor melakukan simulated subscription dan menerima alokasi token awal.
5. **Property operations:** pengelolaan kamar, penyewa, pendapatan sewa, biaya, dan maintenance.
6. **Rental income distribution simulation:** perhitungan hak distribusi per token series berdasarkan snapshot.
7. **Investor portfolio:** ringkasan kepemilikan token dan distribusi per properti.

## 1.4 Product principles

- **Property-specific rights:** satu token series terkait dengan satu properti tertentu.
- **One SPV, multiple properties:** satu Portfolio SPV dapat mengelola banyak properti.
- **Accounting separation:** pendapatan, biaya, cadangan, investor pool, dan distribusi dicatat per properti.
- **No implied legal ownership:** token tidak otomatis merupakan sertifikat tanah atau saham SPV.
- **Rights before token:** hak ekonomi harus didefinisikan dalam dokumen proyek sebelum token diperlakukan sebagai representasi hak.
- **Transparent operations:** data pendapatan dan biaya dapat ditelusuri ke catatan operasional demo.
- **No peer-to-peer trading in MVP:** investor tidak dapat membuat listing, membeli token dari investor lain, atau mentransfer token antar-investor melalui aplikasi.
- **Secondary Market — Coming Soon:** SERA dapat menampilkan teaser/status fitur untuk fase lanjutan, tetapi tidak menyediakan order, listing, matching, settlement, atau transfer token pada MVP.
- **Wallet after authentication:** Connect Wallet tersedia setelah login/register dan terpisah dari autentikasi akun.
- **No guaranteed return or exit:** simulasi distribusi bukan janji keuntungan; mekanisme exit harus diatur dalam dokumen proyek dan tidak disediakan sebagai fitur jual token pada MVP.
- **Testnet-first:** seluruh aktivitas on-chain MVP menggunakan testnet dan token demo.

## 1.5 Benchmark

Desain SERA menggunakan pola umum platform investasi properti untuk penemuan aset, property detail, dan investor portfolio. Secondary market tidak diimplementasikan pada MVP; fitur tersebut ditampilkan sebagai rencana pengembangan lanjutan berstatus Coming Soon.

# 2. Tujuan, Success Metrics, dan Non-goals

## 2.1 Product goals

1. Menampilkan satu Portfolio SPV yang memiliki/mengelola empat properti demo di Jakarta.
2. Menampilkan tiga properti Buy-to-Rent dan satu properti Buy-to-Convert.
3. Menampilkan hubungan antara SPV, properti, token series, dan hak ekonomi.
4. Mendemonstrasikan primary offering dan initial token allocation pada testnet.
5. Menyediakan pengelolaan kamar, penyewa, pendapatan sewa, pengeluaran, dan maintenance pada tingkat properti.
6. Menghitung simulasi distribusi pendapatan per token series.
7. Menyediakan investor portfolio yang menampilkan kepemilikan token dan distribusi per properti.
8. Menjaga sinkronisasi simulated subscription, payment status, mint/allocation token, database, dan investor portfolio.

## 2.2 Success metrics prototype

| Metrik | Target pengujian |
|---|---:|
| Properti demo dalam satu SPV | 4 |
| Komposisi strategi | 3 Buy-to-Rent, 1 Buy-to-Convert |
| Token series individual | 4 |
| Token allocation sesuai pembayaran/closing simulasi dan receipt testnet | 100% pada test fixtures |
| Token supply melebihi authorized supply | 0 kejadian |
| Transfer token antar-investor yang berhasil | 0 |
| Transaksi dan aksi kritis memiliki audit trail | 100% |
| Laporan distribusi dapat direproduksi dari snapshot dan formula | 100% pada test fixtures |
| Akses tidak sah antarproperti | 0 keberhasilan pada test akses |
| Critical security findings terbuka pada demo final | 0 yang diketahui |

Target ini adalah target prototype, bukan SLA atau jaminan performa produksi.

## 2.3 Non-goals / tidak dibangun pada hackathon

- Perdagangan token menggunakan uang sungguhan.
- Penghimpunan dana investor nyata.
- Akuisisi atau pengalihan properti nyata oleh prototype.
- Integrasi produksi dengan bank/payment gateway.
- KYC produksi dengan provider eksternal.
- Operasi kustodian, escrow, bursa, atau settlement dana sungguhan.
- Implementasi fungsional secondary marketplace, peer-to-peer token sale, transfer token antar-investor, dan order book. Pada MVP hanya boleh ditampilkan teaser/status Coming Soon tanpa fungsi transaksi.
- Automated Market Maker (AMM), liquidity pool, leverage, margin, short selling, derivatif, dan cross-chain trading.
- Buyback execution atau redemption otomatis.
- Multi-SPV production management.
- Mobile native app.
- Akuntansi, pajak, legal due diligence, dan audit produksi lengkap.
- Menyimpan KTP, data pribadi investor/tenant, atau sertifikat asli di blockchain.

---

# 3. Scope dan Portfolio Properti Demo

## 3.1 Struktur Portfolio SPV

MVP menggunakan satu entitas simulasi bernama **PT ARVESTA Portfolio SPV 001**. SPV ini mengelola empat properti demo. Satu token series individual dikaitkan ke setiap properti.

| Property ID | Nama demo | Wilayah Jakarta | Strategi | Token series |
|---|---|---|---|---|
| PROP-001 | Kos Jakarta Selatan | Jakarta Selatan | Buy-to-Rent | KOS001 |
| PROP-002 | Kos Jakarta Utara | Jakarta Utara | Buy-to-Rent | KOS002 |
| PROP-003 | Kos Jakarta Pusat | Jakarta Pusat | Buy-to-Rent | KOS003 |
| PROP-004 | Rumah Konversi Jakarta Timur | Jakarta Timur | Buy-to-Convert | KOS004 |

Nama, alamat rinci, foto, jumlah kamar, harga, okupansi, biaya, valuasi, dan seluruh angka properti yang digunakan dalam demo merupakan **data simulasi**, bukan klaim aset nyata atau data pasar terverifikasi.

## 3.2 Contoh data fixture properti

Data di bawah dapat digunakan sebagai data awal aplikasi. Developer boleh menyesuaikan nilai fixture agar alur demo lebih konsisten, tetapi semua nilai harus diberi label **Simulated / Demo Data**.

| Parameter | KOS001 | KOS002 | KOS003 | KOS004 |
|---|---:|---:|---:|---:|
| Wilayah | Jakarta Selatan | Jakarta Utara | Jakarta Pusat | Jakarta Timur |
| Strategi | Buy-to-Rent | Buy-to-Rent | Buy-to-Rent | Buy-to-Convert |
| Status demo | Operating | Operating | Operating | Conversion planning |
| Jumlah kamar setelah siap | 20 | 18 | 16 | 16 |
| Harga sewa asumsi/kamar/bulan | Rp1.400.000 | Rp1.300.000 | Rp1.500.000 | Rp1.200.000 |
| Okupansi asumsi stabil | 85% | 82% | 88% | 80% |
| Token series | KOS001 | KOS002 | KOS003 | KOS004 |

Catatan: KOS004 belum menghasilkan pendapatan sewa selama tahap konversi. Pendapatan demo KOS004 baru dapat dihitung setelah properti dinyatakan siap beroperasi dan masa stabilisasi dimulai. Prototype harus dapat menampilkan status pra-operasi ini.

## 3.3 Property acquisition strategies

### Buy-to-Rent — KOS001, KOS002, KOS003

- Properti kos telah dibangun dan diasumsikan sudah beroperasi.
- Data historis pendapatan, biaya, dan okupansi disimulasikan untuk demo.
- SPV melakukan simulasi due diligence, approval, acquisition closing, dan transisi operasional.
- Setelah status properti menjadi Operating, transaksi sewa dapat dicatat.

### Buy-to-Convert — KOS004

- Aset awal berupa rumah/kontrakan yang ditawarkan untuk dijual.
- Prototype menampilkan estimasi jumlah kamar setelah konversi.
- Admin/Investment Committee melakukan simulasi evaluasi biaya renovasi dan kelayakan fungsi.
- Status properti melewati Conversion Planning, Renovation, Ready for Operation, lalu Operating.
- Selama belum Operating, tidak ada rental revenue aktual pada ledger demo.
- Kelayakan zoning, perubahan fungsi bangunan, PBG/SLF jika diwajibkan, kondisi teknis, serta biaya renovasi merupakan persyaratan produksi dan tidak dianggap terpenuhi hanya karena admin demo menyetujui data.

## 3.4 Portfolio SPV rules

- Satu SPV dapat dikaitkan ke empat properti pada demo.
- Setiap properti mempunyai `property_id` tersendiri.
- Setiap properti mempunyai satu token series individual.
- Setiap token series hanya terkait dengan satu properti.
- Setiap properti mempunyai ledger, financial report, investor pool, distribution snapshot, dan exit reference tersendiri.
- SPV memiliki ringkasan konsolidasi seluruh portofolio.
- Shared expenses SPV disimpan terpisah dan dialokasikan menggunakan metode yang terdokumentasi.
- Pemisahan ledger dan token tidak menciptakan pemisahan badan hukum atau bankruptcy remoteness antarproperti.

---

# 4. Pengguna dan Hak Akses

| Aktor | Fungsi | Hak utama |
|---|---|---|
| Visitor | Pengunjung | Melihat informasi proyek publik |
| Investor | Pemegang token | Melihat proyek, melakukan simulated subscription, melihat portfolio dan distribusi |
| Property Owner / Applicant | Pemilik aset demo | Mengajukan data properti untuk dievaluasi |
| SPV Director | Pengelola SPV | Melihat seluruh properti SPV dan menyetujui data sesuai role |
| SPV Property Manager | Operasional | Mengelola kamar, tenant, sewa, dan maintenance pada properti yang ditugaskan |
| SPV Finance | Keuangan | Mencatat pendapatan/biaya dan menyiapkan laporan properti |
| Platform Admin | Admin produk | Mengelola user, properti, proyek, konfigurasi, dan audit |
| Compliance Officer | Compliance demo | Memeriksa mock KYC dan wallet eligibility |
| Finance Approver | Approval transaksi | Menyetujui simulasi settlement dan distribusi dengan maker-checker |

## 4.1 Access control

- Gunakan Role-Based Access Control (RBAC).
- Terapkan pembatasan akses pada tingkat SPV dan properti.
- Staf yang ditugaskan ke PROP-001 tidak dapat mengubah PROP-002 tanpa penugasan yang sesuai.
- Investor hanya melihat portfolio dan data investor miliknya.
- Investor hanya melihat data operasional agregat yang disetujui; data pribadi tenant tidak ditampilkan.
- Admin tidak dapat secara sepihak memindahkan token investor.
- Perubahan status KYC, wallet eligibility, property approval, token allocation, settlement subscription, dan distribution approval wajib tercatat.

---

# 5. User Journey Utama

## 5.1 Property submission dan approval

1. Property Owner/Applicant membuat pengajuan properti demo.
2. Sistem menyimpan lokasi wilayah Jakarta, strategi akuisisi, data bangunan, harga, dokumen, dan estimasi finansial.
3. Admin memeriksa mandatory fields.
4. Admin mengisi hasil legal/technical/financial screening simulasi.
5. Investment Committee demo menetapkan Approved, Rejected, atau On Hold.
6. Properti yang Approved dikaitkan ke Portfolio SPV.
7. Sistem membuat atau menghubungkan token series individual yang masih berstatus Draft.

## 5.2 Initial offering dan alokasi token simulasi

1. Admin mengisi funding target, authorized supply, initial price, minimum/maximum offering, dan masa penawaran demo.
2. Investor melakukan register atau login menggunakan akun SERA, kemudian menjalani mock KYC.
3. Setelah berhasil login, investor menghubungkan wallet testnet melalui Investor Dashboard atau Profile & Wallet. Wallet tidak digunakan sebagai metode login.
4. Investor membuka property detail dan membaca risk disclosure serta hak token.
5. Investor melakukan simulated subscription dalam IDR setelah status KYC dan wallet memenuhi eligibility.
6. Backend mencatat payment simulation dan alokasi sementara.
7. Setelah demo closing condition terpenuhi, sistem menjalankan mint/allocation pada testnet.
8. Backend merekonsiliasi transaction receipt dan memperbarui investor portfolio.

**Catatan:** initial offering adalah satu-satunya mekanisme subscription token pada MVP. Simulasi pembayaran tidak melibatkan uang sungguhan dan tidak membuktikan akuisisi properti nyata.

## 5.3 Investor portfolio journey

1. Investor login dan menghubungkan wallet testnet dari Investor Dashboard atau Profile & Wallet.
2. Investor membuka portfolio untuk melihat token series yang dimiliki.
3. Sistem menampilkan jumlah token per properti, status alokasi, dan riwayat subscription.
4. Investor membuka detail token series untuk melihat hak ekonomi, informasi properti, risiko, dan disclosure.
5. Sistem menampilkan kepemilikan berdasarkan alokasi awal; fitur jual, beli dari investor lain, dan transfer antar-investor tidak tersedia pada MVP.

## 5.4 Property operations journey

1. SPV staff memilih salah satu dari empat properti.
2. Staf menambahkan/mengubah status kamar.
3. Staf menambahkan tenant dan rental contract demo.
4. Staf mencatat tagihan dan pembayaran sewa.
5. Staf mencatat biaya operasional, maintenance, dan bukti pendukung simulasi.
6. SPV Finance memeriksa ledger properti.
7. SPV Director menyetujui laporan properti dan laporan konsolidasi.
8. Sistem memperbarui dashboard investor menggunakan data agregat yang disetujui.

## 5.5 Quarterly distribution simulation

1. SPV Finance menutup periode per properti.
2. Sistem menghitung gross rental cash collected, biaya langsung, alokasi shared expenses, kewajiban, dan maintenance reserve.
3. Finance mengusulkan available distribution pool untuk token series terkait.
4. Approver menyetujui investor pool simulasi.
5. Sistem mengambil snapshot saldo token pada record date dan block reference.
6. Sistem menghitung entitlement untuk setiap pemegang token pada token series tersebut.
7. Investor melihat simulasi distribusi pada portfolio.
8. Tidak ada uang sungguhan yang dibayarkan.

---

# 6. Functional Requirements

Prioritas: **P0** = wajib untuk demo; **P1** = penting jika waktu cukup; **P2** = fase berikutnya.

## 6.1 Authentication, Investor, dan Wallet

| ID | Requirement | Priority |
|---|---|---|
| FR-AUTH-001 | Sistem menyediakan register, login, logout, dan reset password menggunakan akun SERA. | P0 |
| FR-AUTH-002 | Sistem menerapkan RBAC di backend. | P0 |
| FR-AUTH-003 | Investor memiliki profil dan status mock KYC. | P0 |
| FR-AUTH-004 | Status mock KYC: Not Started, Pending, Approved, Rejected. | P0 |
| FR-AUTH-005 | Investor hanya dapat menghubungkan wallet testnet setelah berhasil register/login dan memiliki sesi akun yang aktif. | P0 |
| FR-AUTH-006 | Connect Wallet merupakan proses terpisah dari autentikasi akun; wallet bukan metode login dan tidak ditampilkan sebagai CTA pada navigasi publik sebelum login. | P0 |
| FR-AUTH-007 | Satu wallet tidak dapat dikaitkan ke beberapa investor aktif tanpa aturan eksplisit. | P0 |
| FR-AUTH-008 | Investor yang belum memenuhi status KYC Approved dan wallet eligibility tidak dapat melakukan simulated subscription atau menerima alokasi token. | P0 |
| FR-AUTH-009 | Sistem menyediakan Connect Wallet pada Investor Dashboard atau Profile & Wallet setelah login, serta menampilkan status wallet (Not Connected, Connected, atau Ineligible). | P0 |
| FR-AUTH-010 | Pengunjung dapat melihat halaman publik dan detail properti tanpa login maupun wallet; wallet diwajibkan setelah login untuk simulated subscription/alokasi token dan melihat saldo token on-chain. | P0 |
| FR-AUTH-011 | Role internal SPV Operations dan Platform Admin tidak diwajibkan menghubungkan wallet untuk menjalankan tugas operasionalnya. | P0 |
| FR-AUTH-012 | Sistem menyediakan logout dan revoke session. | P1 |
| FR-AUTH-013 | Sistem menyediakan satu akun demo khusus SPV Operations dengan email `admin@gmail.com`, role `SPV Operations`, dan status Active. Kredensial demo: password `admin123`; hanya untuk lingkungan hackathon/demo. | P0 |
| FR-AUTH-014 | Setelah login berhasil, sistem membaca role dari backend dan mengarahkan akun SPV Operations ke SPV Dashboard; pengguna tidak memilih role secara manual pada halaman login. | P0 |
| FR-AUTH-015 | Akun demo SPV Operations tidak memiliki akses Platform Admin atau Investor kecuali role tersebut diberikan secara eksplisit melalui backend. | P0 |

## 6.2 Property submission, SPV, dan primary offering

| ID | Requirement | Priority |
|---|---|---|
| FR-PROP-001 | Admin dapat membuat satu Portfolio SPV demo. | P0 |
| FR-PROP-002 | Satu SPV dapat mengelola empat properti demo. | P0 |
| FR-PROP-003 | Properti mempunyai property ID unik. | P0 |
| FR-PROP-004 | Properti menyimpan wilayah: Jakarta Selatan, Jakarta Utara, Jakarta Pusat, atau Jakarta Timur. | P0 |
| FR-PROP-005 | Properti menyimpan strategi Buy-to-Rent atau Buy-to-Convert. | P0 |
| FR-PROP-006 | Sistem menyediakan property submission form. | P0 |
| FR-PROP-007 | Sistem menyimpan harga akuisisi/estimasi, luas, jumlah kamar, status, foto, deskripsi, dan data finansial demo. | P0 |
| FR-PROP-008 | Sistem menyimpan metadata legalitas dan status verifikasi demo. | P0 |
| FR-PROP-009 | Admin dapat menyetujui/menolak/menahan properti dengan alasan. | P0 |
| FR-PROP-010 | Halaman Property Offerings hanya menampilkan properti yang status publikasinya Approved. | P0 |
| FR-PROP-011 | Property detail menampilkan strategi, wilayah, jumlah kamar, okupansi, informasi finansial, token series, dan disclosure. | P0 |
| FR-PROP-012 | Sistem menampilkan status Buy-to-Convert termasuk tahap renovasi dan kesiapan operasi. | P0 |
| FR-PROP-013 | Sistem menampilkan portfolio summary SPV dan detail per properti. | P0 |
| FR-PROP-014 | Seluruh data properti demo diberi label simulated/demo. | P0 |

## 6.3 Initial investment dan tokenization

| ID | Requirement | Priority |
|---|---|---|
| FR-TOK-001 | Sistem membuat satu token series untuk setiap properti. | P0 |
| FR-TOK-002 | Token series wajib memiliki `spv_id` dan `property_id`. | P0 |
| FR-TOK-003 | Sistem menyimpan contract address, chain ID, authorized supply, minted supply, dan status. | P0 |
| FR-TOK-004 | Sistem menampilkan initial offering price dan hak ekonomi per token series. | P0 |
| FR-TOK-005 | Sistem menyediakan simulated subscription dalam IDR. | P0 |
| FR-TOK-006 | Sistem menyediakan simulated offering close condition. | P0 |
| FR-TOK-007 | Setelah demo closing terpenuhi, token dapat dialokasikan/mint ke wallet eligible di testnet. | P0 |
| FR-TOK-008 | Minted supply tidak boleh melampaui authorized supply. | P0 |
| FR-TOK-009 | Token yang belum dialokasikan tidak masuk eligible supply untuk distribusi. | P0 |
| FR-TOK-010 | Sistem merekonsiliasi balance backend dengan on-chain state. | P0 |
| FR-TOK-011 | KOS001 hanya terkait PROP-001; KOS002 hanya PROP-002; KOS003 hanya PROP-003; KOS004 hanya PROP-004. | P0 |
| FR-TOK-012 | UI tidak boleh menyebut token sebagai sertifikat tanah atau saham SPV. | P0 |

## 6.4 Investor portfolio

| ID | Requirement | Priority |
|---|---|---|
| FR-PORT-001 | Investor dapat melihat ringkasan portfolio miliknya setelah login. | P0 |
| FR-PORT-002 | Portfolio menampilkan kepemilikan token secara terpisah untuk setiap token series/properti. | P0 |
| FR-PORT-003 | Sistem menampilkan jumlah token yang dialokasikan, status alokasi, dan wallet terkait. | P0 |
| FR-PORT-004 | Investor dapat melihat riwayat simulated subscription dan alokasi token awal. | P0 |
| FR-PORT-005 | Investor dapat membuka detail hak ekonomi, risiko, biaya, dan disclosure dari token series yang dimiliki. | P0 |
| FR-PORT-006 | MVP tidak menyediakan sell listing, pembelian token dari investor lain, atau transfer token antar-investor; fungsi transfer ditolak pada smart contract. | P0 |
| FR-PORT-007 | Saldo token yang ditampilkan direkonsiliasi dengan on-chain state. | P0 |

## 6.5 Property operations

| ID | Requirement | Priority |
|---|---|---|
| FR-OPS-001 | SPV staff dapat memilih salah satu dari empat properti sesuai assignment. | P0 |
| FR-OPS-002 | Sistem menyediakan room management per properti. | P0 |
| FR-OPS-003 | Status kamar: Available, Occupied, Reserved, Maintenance, Unavailable. | P0 |
| FR-OPS-004 | Sistem menyediakan tenant dan rental contract demo per kamar. | P0 |
| FR-OPS-005 | Sistem mencatat rental invoice dan rental payment. | P0 |
| FR-OPS-006 | Sistem mencatat operating expenses per properti. | P0 |
| FR-OPS-007 | Sistem mencatat maintenance ticket dan status. | P1 |
| FR-OPS-008 | Sistem menghitung occupancy rate per properti. | P0 |
| FR-OPS-009 | Sistem menghitung gross rental revenue dan operating expenses per properti. | P0 |
| FR-OPS-010 | Sistem menghitung NOI per properti dengan definisi biaya yang jelas. | P0 |
| FR-OPS-011 | KOS004 dapat berada pada status Conversion Planning/Renovation dan belum menghasilkan rental revenue. | P0 |
| FR-OPS-012 | Investor hanya melihat data operasional agregat, bukan identitas tenant. | P0 |
| FR-OPS-013 | Setiap transaksi operasional wajib memiliki `property_id`. | P0 |
| FR-OPS-014 | Sistem menampilkan property-level report dan consolidated SPV report. | P0 |

## 6.6 Property-level accounting dan shared expenses

| ID | Requirement | Priority |
|---|---|---|
| FR-ACC-001 | Setiap pendapatan dan biaya langsung wajib dikaitkan ke satu `property_id`. | P0 |
| FR-ACC-002 | Shared expense dicatat pada tingkat SPV. | P0 |
| FR-ACC-003 | Shared expense dialokasikan menggunakan metode yang terdokumentasi. | P0 |
| FR-ACC-004 | Sistem menyimpan nilai, metode, basis, periode, dan approval alokasi. | P0 |
| FR-ACC-005 | Laporan per properti tidak boleh memasukkan ledger properti lain. | P0 |
| FR-ACC-006 | Sistem menyediakan consolidated report pada tingkat SPV. | P0 |
| FR-ACC-007 | Transfer kas antarproperti memerlukan alasan dan approval simulasi. | P1 |
| FR-ACC-008 | UI menyatakan bahwa property-level accounting bukan pemisahan hukum aset. | P0 |

## 6.7 Quarterly distribution simulation

| ID | Requirement | Priority |
|---|---|---|
| FR-DST-001 | Sistem membuat distribution period per token series. | P0 |
| FR-DST-002 | Sistem menyimpan record date dan block reference. | P0 |
| FR-DST-003 | Sistem membaca eligible token balance dari token series terkait. | P0 |
| FR-DST-004 | SPV Finance memasukkan available distribution pool simulasi yang telah direkonsiliasi. | P0 |
| FR-DST-005 | Sistem menghitung investor entitlement secara proporsional. | P0 |
| FR-DST-006 | Eligible supply hanya berasal dari token series yang dihitung. | P0 |
| FR-DST-007 | Sistem menangani rounding residual secara deterministik. | P0 |
| FR-DST-008 | Sistem menampilkan distribution breakdown per investor. | P0 |
| FR-DST-009 | Distribusi tidak melakukan transfer uang sungguhan pada MVP. | P0 |
| FR-DST-010 | Sistem menampilkan histori dan status simulasi distribusi. | P0 |

## 6.8 Admin, compliance, audit

| ID | Requirement | Priority |
|---|---|---|
| FR-ADM-001 | Admin mengelola user, role, Portfolio SPV, dan properti. | P0 |
| FR-ADM-002 | Compliance mengelola mock KYC status dan wallet eligibility. | P0 |
| FR-ADM-003 | Admin dapat mengubah property/project status dengan alasan. | P0 |
| FR-ADM-004 | Tindakan kritis memerlukan maker-checker atau approval. | P0 |
| FR-ADM-005 | Sistem mencatat audit log untuk perubahan status, transaksi, konfigurasi, dan approval. | P0 |
| FR-ADM-006 | Sistem menyediakan blockchain reconciliation view. | P0 |
| FR-ADM-007 | Admin dapat mengekspor laporan demo. | P1 |

## 6.9 Revenue dan fee management

| ID | Requirement | Priority |
|---|---|---|
| FR-FEE-001 | Sistem menghitung management fee PT ARVESTA sebesar 5% dari kas sewa yang benar-benar diterima, per properti dan per periode distribusi. | P0 |
| FR-FEE-002 | Sistem menyimpan dasar perhitungan, tarif, periode, nominal fee, properti terkait, dan status approval management fee. | P0 |
| FR-FEE-003 | Management fee dicatat sebagai biaya SPV/properti terkait dan dikurangkan sebelum investor distribution pool dihitung. | P0 |
| FR-FEE-004 | Sistem tidak mengenakan marketplace fee atau platform service fee terpisah dalam model MVP. | P0 |

# 7. Business Rules

## 7.1 Portfolio SPV dan properti

- BR-SPV-001: satu Portfolio SPV mengelola empat properti demo pada MVP.
- BR-SPV-002: setiap properti mempunyai property ID dan satu token series individual.
- BR-SPV-003: tiga properti demo menggunakan Buy-to-Rent dan satu properti menggunakan Buy-to-Convert.
- BR-SPV-004: seluruh properti demo berada di Jakarta, masing-masing di Jakarta Selatan, Jakarta Utara, Jakarta Pusat, dan Jakarta Timur.
- BR-SPV-005: SPV menjadi pemegang aset/hak atas aset dan operator langsung dalam model bisnis yang dirancang.
- BR-SPV-006: setiap operasi dan ledger wajib menyertakan property ID.
- BR-SPV-007: properti Buy-to-Convert tidak boleh menampilkan pendapatan sewa sebagai aktual sebelum status Ready for Operation/Operating.
- BR-SPV-008: property-level accounting tidak menciptakan pemisahan badan hukum atau bankruptcy remoteness.

## 7.2 Token dan hak ekonomi

- BR-TOK-001: satu token series mewakili hak ekonomi kontraktual atas satu properti sesuai dokumen seri.
- BR-TOK-002: token bukan sertifikat tanah dan tidak otomatis merupakan saham SPV.
- BR-TOK-003: setiap token series memiliki authorized, minted, dan eligible supply sendiri.
- BR-TOK-004: token yang belum dialokasikan tidak menerima distribusi.
- BR-TOK-005: token tidak dapat diperdagangkan atau ditransfer antar-investor pada MVP.
- BR-TOK-006: saldo token yang berasal dari mint/allocation harus memenuhi wallet eligibility.
- BR-TOK-007: backend balance adalah indeks dan harus direkonsiliasi dengan on-chain state.

## 7.3 Initial offering

- BR-PRI-001: primary issuance/allocation adalah satu-satunya mekanisme penerbitan dan perolehan token pada MVP.
- BR-PRI-002: MVP hanya mensimulasikan subscription dan pembayaran IDR.
- BR-PRI-003: token hanya dialokasikan/mint ke wallet eligible pada testnet setelah demo closing condition dan payment simulation terpenuhi.
- BR-PRI-004: jika simulasi funding gagal atau closing condition tidak terpenuhi, tidak ada token final yang dialokasikan.
- BR-PRI-005: semua angka penawaran diberi label simulated.
- BR-PRI-006: investor tidak dapat menjual, membeli dari investor lain, atau mentransfer token kepada investor lain melalui aplikasi atau kontrak MVP.

## 7.4 Settlement

- BR-SET-001: pembayaran subscription IDR hanya simulasi.
- BR-SET-002: browser tidak menjadi sumber kebenaran status pembayaran.
- BR-SET-003: token hanya di-mint/dialokasikan setelah payment simulator mengonfirmasi sukses dan offering memenuhi demo closing condition.
- BR-SET-004: jika payment confirmed tetapi mint/allocation testnet gagal, subscription masuk `RECONCILIATION_REQUIRED` dan tidak boleh ditampilkan sebagai selesai.
- BR-SET-005: setiap subscription harus idempotent dan memiliki audit trail.
- BR-SET-006: pembayaran simulasi dan alokasi token tidak boleh diproses dua kali.
- BR-SET-007: kontrak MVP menolak transfer token antar-wallet investor; perpindahan saldo hanya melalui mint/allocation awal yang terotorisasi.

## 7.5 Property-level accounting

- BR-ACC-001: setiap penerimaan sewa dan biaya langsung dibukukan pada properti asal.
- BR-ACC-002: shared expenses dicatat terpisah dan dialokasikan secara konsisten serta dapat dijelaskan.
- BR-ACC-003: investor pool dan distribusi dihitung per token series/properti.
- BR-ACC-004: pendapatan KOS001 tidak otomatis menjadi sumber distribusi KOS002.
- BR-ACC-005: pergerakan kas antarproperti memerlukan alasan, approval, dan disclosure demo.
- BR-ACC-006: laporan properti dan laporan konsolidasi SPV sama-sama tersedia.

## 7.6 Distribution

- BR-DST-001: distribusi disimulasikan setiap kuartal.
- BR-DST-002: entitlement mengikuti saldo token pada record-date snapshot per token series.
- BR-DST-005: investor pool berasal dari kas tersedia properti terkait setelah biaya, kewajiban, cadangan, dan alokasi shared expenses.
- BR-DST-006: eligible supply hanya menghitung token yang memenuhi syarat pada series terkait.
- BR-DST-007: jika available distribution pool nol atau negatif, distribusi simulasi adalah nol.

## 7.7 Pendapatan PT ARVESTA dan fee

- BR-FEE-001: pendapatan PT ARVESTA yang dimodelkan dalam MVP hanya management fee dari jasa pengelolaan SPV.
- BR-FEE-002: management fee untuk MVP ditetapkan sebagai asumsi demo sebesar 5% dari gross rental cash collected (kas sewa yang benar-benar diterima), dihitung per properti dan per periode distribusi.
- BR-FEE-003: management fee dibayarkan kepada PT ARVESTA atas jasa pengelolaan SPV yang benar-benar diberikan dan harus memiliki ruang lingkup, dasar perhitungan, persetujuan, serta perjanjian jasa yang terdokumentasi. Tarif 5% merupakan asumsi MVP dan wajib divalidasi sebelum kegiatan produksi.
- BR-FEE-004: management fee dicatat sebagai biaya pada pembukuan SPV/properti terkait dan menjadi pengurang sebelum available distribution pool ditetapkan. Jika tidak ada kas sewa yang diterima, management fee berbasis persentase untuk periode tersebut adalah nol.
- BR-FEE-005: pekerjaan yang sudah tercakup dalam management fee tidak boleh dibebankan kembali sebagai biaya operasional dengan ruang lingkup yang sama (double charging).
- BR-FEE-006: tidak ada marketplace fee maupun platform service fee terpisah dalam MVP.

## 7.8 Exit dan maturity

- BR-EXIT-001: MVP tidak menyediakan mekanisme exit melalui jual-beli atau transfer token antar-investor.
- BR-EXIT-002: investor memegang token sesuai hak ekonomi kontraktual pada dokumen token series; token tidak dapat ditransfer antar-wallet investor pada MVP.
- BR-EXIT-003: dokumen proyek komersial wajib menentukan maturity, perpanjangan, penjualan aset/properti, waterfall hasil penjualan, dan penyelesaian hak investor.
- BR-EXIT-004: penjualan properti dan distribusi hasil bersih kepada investor dapat menjadi mekanisme penyelesaian proyek hanya jika ditetapkan dalam dokumen hukum dan disetujui sesuai proses yang berlaku; mekanisme ini bukan fitur eksekusi pada MVP.
- BR-EXIT-005: buyback oleh sponsor/pemilik bukan fitur MVP dan tidak boleh dijanjikan atau diasumsikan tersedia tanpa komitmen kontraktual serta sumber dana yang jelas.
- BR-EXIT-006: karena Secondary Market belum aktif pada MVP, investor harus diberi disclosure bahwa tidak tersedia fasilitas penjualan token lebih awal melalui aplikasi; maturity dan exit belum final hingga dokumen proyek menetapkannya.
- BR-EXIT-007: Secondary Market ditetapkan sebagai fitur lanjutan berstatus Coming Soon. Status ini bukan jaminan likuiditas, kepastian tanggal peluncuran, atau janji bahwa investor dapat menjual token pada waktu/harga tertentu.
- BR-EXIT-008: sebelum Secondary Market diaktifkan, SERA wajib menyelesaikan kajian legal, mekanisme transfer dan eligibility investor, model perdagangan/penyelesaian, sumber likuiditas, kontrol risiko, biaya, serta perubahan smart contract dan sistem.

# 8. State Machines

## 8.1 Property lifecycle

```text
DRAFT
  -> SUBMITTED
  -> UNDER_REVIEW
  -> APPROVED | REJECTED | ON_HOLD
  -> ACQUISITION_SIMULATION
  -> RENOVATION (Buy-to-Convert only, if applicable)
  -> READY_FOR_OPERATION
  -> OPERATING
  -> SUSPENDED | EXIT_PROCESS
  -> CLOSED
```

KOS001–KOS003 pada demo dapat berstatus Operating. KOS004 menggunakan alur Conversion Planning/Renovation sebelum Ready for Operation.

## 8.2 Primary subscription lifecycle

```text
DRAFT -> OPEN -> SUBSCRIPTION_PENDING
SUBSCRIPTION_PENDING -> PAYMENT_CONFIRMED | PAYMENT_FAILED | EXPIRED
PAYMENT_CONFIRMED -> ALLOCATION_PENDING
ALLOCATION_PENDING -> ALLOCATED | RECONCILIATION_REQUIRED
OPEN -> CLOSED (when demo closing condition is met)
```

Token allocation hanya dianggap selesai setelah payment simulation sukses, offering memenuhi closing condition, dan mint/allocation testnet terkonfirmasi. Transfer antar-investor tidak tersedia pada MVP.

## 8.3 Distribution lifecycle

```text
DRAFT -> PERIOD_CLOSED -> RECONCILED -> SNAPSHOT_CREATED
-> CALCULATED -> APPROVED -> SIMULATED_PAID
```

Perubahan setelah approval harus membuat versi/revision baru dan audit entry; data distribusi yang telah disahkan tidak boleh ditimpa tanpa jejak.

---

# 9. Tokenomics dan Financial Rules untuk Demo

## 9.1 Token series

Setiap properti mempunyai parameter sendiri. Angka berikut adalah fixture awal yang dapat disesuaikan oleh tim untuk demo.

| Parameter | KOS001 | KOS002 | KOS003 | KOS004 |
|---|---:|---:|---:|---:|
| Property ID | PROP-001 | PROP-002 | PROP-003 | PROP-004 |
| Authorized supply | 10.000 | 8.000 | 9.000 | 8.000 |
| Initial price | Rp120.000 | Rp110.000 | Rp125.000 | Rp100.000 |
| Simulated funding target | Rp1.200.000.000 | Rp880.000.000 | Rp1.125.000.000 | Rp800.000.000 |
| Strategy | Buy-to-Rent | Buy-to-Rent | Buy-to-Rent | Buy-to-Convert |

Harga dan target pendanaan adalah data dummy untuk demonstrasi. Nilai tidak dimaksudkan sebagai valuasi properti atau rekomendasi investasi.

## 9.2 Token ownership

`Investor Share = Investor Eligible Tokens / Total Eligible Supply of the Same Token Series`

Contoh: jika investor memiliki 1.000 KOS001 dari total eligible supply 10.000 KOS001, investor mempunyai 10% bagian dari investor pool KOS001, sesuai dokumen seri. Persentase tersebut bukan 10% sertifikat tanah, bukan 10% saham SPV, dan bukan bagian dari KOS002–KOS004.

## 9.3 Rental revenue dan NOI

Formula demo:

`Gross Rental Revenue = Rentable Rooms × Monthly Rent × Occupancy Rate`

`NOI = Gross Rental Revenue − Defined Operating Expenses`

NOI tidak sama dengan kas yang dapat didistribusikan. Kewajiban, pajak, pembiayaan, capex, cadangan, dan shared expenses harus diperhitungkan sebelum available distribution pool.

## 9.4 Quarterly distribution simulation

Distribusi menggunakan **Model B — Available Cash Distribution**. Seluruh perhitungan dilakukan per properti/token series, walaupun properti dikelola oleh satu Portfolio SPV. Pendapatan satu properti tidak otomatis menjadi sumber distribusi properti lain.

`Available Distribution Pool = Gross Rental Cash Collected − Direct Operating Expenses − Allocated Shared Expenses − Taxes/Financing/Other Obligations − Approved Reserves − Management Fee`

`Investor Entitlement = Property Investor Pool × Investor Eligible Tokens / Total Eligible Tokens of the Same Series`

Ketentuan perhitungan:
- Gunakan kas sewa yang benar-benar diterima, bukan hanya invoice, tagihan, atau proyeksi okupansi.
- Management fee 5% untuk PT ARVESTA dihitung dari kas sewa yang benar-benar diterima dan dikurangkan sebelum distribution pool dihitung.
- Shared expenses dialokasikan menggunakan metode yang terdokumentasi, konsisten, dan disetujui.
- Pajak, pembiayaan, kewajiban lain, serta cadangan yang disetujui harus diperhitungkan sebelum menetapkan available distribution pool. Setiap komponen hanya boleh dicatat satu kali.
- Biaya operasional tidak boleh memasukkan ulang jasa yang sudah tercakup dalam management fee.
- Jika available distribution pool nol atau negatif, distribusi untuk token series tersebut adalah nol.
- Eligible token ditentukan dari record-date snapshot token series terkait; authorized supply yang belum eligible tidak menerima distribusi.

**Contoh ilustratif KOS001 untuk satu kuartal:**

| Komponen | Nominal |
|---|---:|
| Kas sewa masuk (diasumsikan seluruh estimasi sewa tertagih dan diterima) | Rp71.400.000 |
| Biaya operasional (asumsi demo 30%) | -Rp21.420.000 |
| Maintenance reserve (asumsi demo 5%) | -Rp3.570.000 |
| Management fee PT ARVESTA (5% dari kas sewa masuk) | -Rp3.570.000 |
| Pajak, pembiayaan, kewajiban lain, dan alokasi shared expenses | Rp0 (disederhanakan untuk contoh) |
| **Available Distribution Pool** | **Rp42.840.000** |

Jika seorang investor memiliki 10% eligible token KOS001 pada record date, entitlement ilustratifnya adalah `10% × Rp42.840.000 = Rp4.284.000`. Angka biaya 30%, reserve 5%, dan pendapatan properti di atas merupakan asumsi/fixture demo, bukan data aktual atau jaminan hasil.

### Simulasi distribusi seluruh properti dalam satu kuartal

Simulasi berikut memperluas contoh KOS001 ke seluruh portofolio. Perhitungan tetap dilakukan secara terpisah untuk setiap properti/token series. Data kas sewa menggunakan estimasi fixture PRD dan **diasumsikan seluruhnya berhasil ditagih serta diterima**. KOS004 masih dalam tahap konversi sehingga belum menghasilkan kas sewa.

Asumsi ilustratif yang digunakan:
- Biaya operasional langsung: 30% dari kas sewa yang diterima.
- Maintenance reserve: 5% dari kas sewa yang diterima.
- Management fee PT ARVESTA: 5% dari kas sewa yang diterima.
- Pajak, pembiayaan, kewajiban lain, dan shared expense tambahan: Rp0 dalam contoh sederhana ini. Dalam operasi sebenarnya, seluruh komponen tersebut harus dimasukkan jika ada.

| Komponen per kuartal | KOS001 | KOS002 | KOS003 | KOS004 |
|---|---:|---:|---:|---:|
| Kas sewa masuk (asumsi) | Rp71.400.000 | Rp57.564.000 | Rp63.360.000 | Rp0 |
| Biaya operasional (30%) | -Rp21.420.000 | -Rp17.269.200 | -Rp19.008.000 | Rp0 |
| Maintenance reserve (5%) | -Rp3.570.000 | -Rp2.878.200 | -Rp3.168.000 | Rp0 |
| Management fee (5%) | -Rp3.570.000 | -Rp2.878.200 | -Rp3.168.000 | Rp0 |
| Pajak/kewajiban/shared expense tambahan | Rp0 | Rp0 | Rp0 | Rp0 |
| **Available Distribution Pool** | **Rp42.840.000** | **Rp34.538.400** | **Rp38.016.000** | **Rp0** |

**Rekonsiliasi portofolio untuk contoh ini:**

| Komponen | Total kuartalan |
|---|---:|
| Total kas sewa masuk | Rp192.324.000 |
| Total biaya operasional (30%) | -Rp57.697.200 |
| Total maintenance reserve (5%) | -Rp9.616.200 |
| Total management fee PT ARVESTA (5%) | -Rp9.616.200 |
| **Total available distribution pool** | **Rp115.394.400** |

Total di atas hanya merupakan penjumlahan laporan properti untuk tujuan konsolidasi SPV. Angka tersebut tidak menggabungkan hak investor atau membuat satu investor pool lintas properti.

### Contoh perhitungan entitlement seorang investor

Misalkan pada record date seorang investor memiliki 10% dari eligible supply masing-masing token series yang telah beroperasi. Untuk contoh ini, diasumsikan eligible supply sama dengan angka supply pada tabel token series, yaitu 10.000 KOS001, 8.000 KOS002, dan 9.000 KOS003.

| Token series | Eligible token investor | Total eligible supply (asumsi) | Persentase investor | Distribution pool | Hak distribusi investor |
|---|---:|---:|---:|---:|---:|
| KOS001 | 1.000 | 10.000 | 10% | Rp42.840.000 | Rp4.284.000 |
| KOS002 | 800 | 8.000 | 10% | Rp34.538.400 | Rp3.453.840 |
| KOS003 | 900 | 9.000 | 10% | Rp38.016.000 | Rp3.801.600 |
| KOS004 | — (tidak diasumsikan memiliki token pada contoh) | — | — | Rp0 | Rp0 |
| **Total hak investor pada tiga series aktif** | — | — | — | **Rp115.394.400** | **Rp11.539.440** |

`Investor Entitlement per Series = Property Distribution Pool × Investor Eligible Tokens / Total Eligible Tokens pada Series yang Sama`

Dengan demikian, investor pada contoh ini menerima simulasi total **Rp11.539.440 per kuartal** dari tiga token series aktif. Angka itu bukan persentase dari seluruh SPV: investor hanya memperoleh bagian dari setiap pool sesuai proporsi token yang dimiliki pada series masing-masing. Jika investor hanya memiliki KOS001 sebesar 10%, haknya hanya Rp4.284.000. KOS004 tetap dapat memiliki pemegang token selama tahap konversi; contoh ini hanya tidak mengasumsikan investor memiliki token KOS004. Selama belum ada kas sewa yang dapat dibagikan, distribution pool KOS004 adalah Rp0 sehingga entitlement sewa KOS004 juga Rp0.

**Catatan denominator:** sistem wajib menggunakan eligible token hasil record-date snapshot, bukan otomatis authorized supply. Angka eligible supply di atas disamakan dengan supply fixture hanya untuk memudahkan demonstrasi. Token yang belum dialokasikan atau tidak eligible tidak masuk denominator maupun menerima distribusi. Jika eligible supply aktual berbeda, persentase dan nominal entitlement harus dihitung ulang.

**Catatan Model B:** jika kas sewa yang benar-benar diterima lebih rendah dari estimasi, distribution pool turun. Jika biaya, kewajiban, pajak, shared expenses, atau cadangan bertambah, distribution pool juga turun. Jika hasil akhir nol atau negatif, distribusi series tersebut adalah Rp0. Tidak ada minimum payout atau hasil tetap yang dijanjikan.

## 9.5 Pendapatan PT ARVESTA dan fee

Dalam model MVP, pendapatan PT ARVESTA yang dimodelkan hanya **management fee** untuk jasa pengelolaan SPV. Tidak ada marketplace fee maupun platform service fee terpisah.

### 9.5.1 Management fee

- Penerima: PT ARVESTA, sebagai penyedia jasa pengelolaan SPV berdasarkan ruang lingkup dan perjanjian jasa yang terdokumentasi.
- Tarif asumsi MVP: **5% dari gross rental cash collected** (kas sewa yang benar-benar diterima SPV).
- Perhitungan dilakukan per properti dan diakumulasi untuk periode distribusi kuartalan.
- Jika properti belum beroperasi atau tidak ada kas sewa yang diterima, management fee berbasis pendapatan untuk periode tersebut adalah Rp0.
- Management fee dibukukan sebagai biaya sebelum investor distribution pool dihitung.
- Tarif 5% adalah asumsi untuk simulasi MVP; tarif dan ruang lingkup jasa untuk produksi harus divalidasi dan disepakati dalam perjanjian jasa.

`Management Fee = 5% × Gross Rental Cash Collected`

| Properti | Kas sewa estimasi/bulan | Kas sewa estimasi/kuartal | Management fee 5%/kuartal |
|---|---:|---:|---:|
| KOS001 | Rp23.800.000 | Rp71.400.000 | Rp3.570.000 |
| KOS002 | Rp19.188.000 | Rp57.564.000 | Rp2.878.200 |
| KOS003 | Rp21.120.000 | Rp63.360.000 | Rp3.168.000 |
| KOS004 | Rp0 selama konversi | Rp0 | Rp0 |
| **Total** | **Rp64.108.000** | **Rp192.324.000** | **Rp9.616.200** |

Tabel menggunakan fixture okupansi dan sewa pada PRD serta mengasumsikan seluruh estimasi sewa berhasil ditagih dan diterima. Nilainya bukan kas aktual.

# 10. System Architecture

## 10.1 Architecture style

Gunakan **Hybrid Web2 + Web3** dengan **Modular Monolith** untuk backend prototype.

- Web2/backend menjadi sumber utama data bisnis, operasional, subscription, simulated payment, dokumen, dan reporting.
- Blockchain menjadi sumber verifikasi token supply, wallet balance, mint/allocation, dan event on-chain.
- Backend menyimpan indeks/copy data on-chain yang harus direkonsiliasi dengan blockchain.
- Jangan menyimpan informasi pribadi atau dokumen properti mentah di blockchain.

## 10.2 High-level components

1. Investor Web App.
2. Property Owner Submission Flow.
3. SPV Operations Dashboard.
4. Platform Admin & Compliance Dashboard.
5. NestJS API Modular Monolith.
6. PostgreSQL.
7. Redis (opsional untuk queue/locking jika dibutuhkan).
8. Private Object Storage.
9. Smart Contracts di EVM testnet.
10. Blockchain Event Listener/Indexer.
11. Mock KYC dan IDR Payment Simulator.

## 10.3 Recommended technology stack

| Layer | Teknologi | Catatan |
|---|---|---|
| Frontend | React 19 + TypeScript + Vite 8 + React Router 8 | Satu responsive web app dengan role-based areas; routing berjalan di browser |
| UI | Tailwind CSS 4 + komponen UI yang dikelola di repo | Design tokens dan styling utility-first |
| Animasi & scroll | Motion + Lenis | Animasi antarmuka, dengan dukungan reduced motion |
| Backend | NestJS + TypeScript | Modular monolith |
| ORM | Prisma | Schema dan migration |
| Database | PostgreSQL | Data bisnis dan ledger |
| Cache/Queue | Redis | Opsional, gunakan jika diperlukan |
| Smart contract | Solidity | Testnet |
| Contract library | OpenZeppelin | Gunakan audited primitives, tetap test |
| Token pattern | Permissioned ERC-20 prototype / ERC-3643 candidate | Pilihan sederhana untuk demo; bukan legal approval |
| Contract tooling | Foundry atau Hardhat | Pilih satu sesuai skill tim |
| Wallet | MetaMask / WalletConnect | EVM testnet |
| Blockchain | Satu EVM testnet | Chain final dipilih berdasarkan akses RPC dan tooling hackathon |
| Storage | Private S3-compatible storage | Dokumen dan gambar demo |
| CI | GitHub Actions | Test dan build |

**Rekomendasi implementasi hackathon:** jangan memaksakan implementasi ERC-3643 penuh apabila waktu/keahlian tim terbatas. Gunakan token contract berbasis OpenZeppelin untuk testnet dengan fungsi transfer/transferFrom antar-investor dinonaktifkan pada level smart contract; mint hanya dilakukan melalui proses allocation yang terotorisasi. Dokumentasikan bahwa ini adalah pembatasan prototype, bukan bukti kepatuhan produksi.

## 10.4 Smart contract components

| Contract | Tanggung jawab |
|---|---|
| PropertyTokenFactory | Membuat token contract per properti |
| PropertyToken | Token KOS001, KOS002, KOS003, atau KOS004 |
| Identity/Wallet Registry | Allowlist wallet demo |
| Distribution Reference (optional) | Mencatat hash/reference snapshot atau distribusi simulasi |

Untuk hackathon, tim boleh menggunakan satu factory dan empat instance token contract. Jika keterbatasan waktu, factory dapat disederhanakan menjadi deployment empat kontrak dari template yang sama. Setiap token tetap memiliki contract address dan supply terpisah.

## 10.5 Transaction architecture

- Primary subscription: backend membuat payment intent simulasi setelah memvalidasi investor, KYC mock, wallet eligibility, token series, dan batas offering.
- Payment simulation: status sukses hanya dibuat oleh backend simulator yang terautentikasi.
- Token allocation: setelah payment confirmed dan demo closing condition terpenuhi, backend/relayer menjalankan mint/allocation ke wallet investor yang eligible.
- Completion: subscription ditandai Allocated hanya setelah receipt mint/allocation sukses dan direkonsiliasi.
- Reconciliation: jika payment confirmed tetapi mint/allocation gagal, subscription masuk `RECONCILIATION_REQUIRED`.
- Transfer antar-investor ditolak oleh smart contract pada MVP.

Proses IDR dan blockchain tidak atomic secara native. Prototype harus memperlihatkan pending/failure/reconciliation states, bukan menyembunyikannya.

---

# 11. Data Model — High-Level

## 11.1 Core entities

| Domain | Entitas | Atribut utama |
|---|---|---|
| Identity | User | id, email, password_hash, role, status |
| Investor | InvestorProfile | user_id, name_demo, kyc_status |
| Wallet | Wallet | investor_id, address, chain_id, eligibility_status |
| Company | Company | id, name, company_type |
| SPV | PortfolioSPV | company_id, spv_name, status |
| Property | Property | property_id, spv_id, name, area, strategy, status |
| Property Documents | PropertyDocument | property_id, document_type, storage_key, verification_status |
| Valuation | PropertyValuation | property_id, valuation_amount, valuation_date, basis |
| Room | Room | property_id, room_code, status, rent_amount |
| Tenant | Tenant | property_id, room_id, tenant_reference, status |
| Rental | RentalContract, RentalPayment | property_id, room_id, tenant_id, amount, payment_status |
| Operations | Expense, MaintenanceTicket | property_id, category, amount, status |
| Accounting | PropertyLedgerEntry | property_id, entry_type, amount, source_reference |
| Shared Cost | SharedExpense, ExpenseAllocation | spv_id, allocation_method, property_id, allocated_amount |
| Token | TokenSeries | spv_id, property_id, series_code, contract_address, authorized_supply |
| Blockchain | BlockchainTransaction, ChainEvent | chain_id, tx_hash, block_number, event_type |
| Primary Subscription | Subscription, SubscriptionEvent | token_series_id, investor_id, quantity, amount, status |
| Payment | PaymentIntent, PaymentRecord | subscription_id, payment_reference, status |
| Allocation | TokenAllocation, AllocationEvent | subscription_id, token_series_id, investor_id, wallet_id, amount, tx_hash |
| Distribution | DistributionPeriod, Snapshot, Entitlement | token_series_id, record_date, balance, amount |
| Security | AuditLog, Approval, ComplianceEvent | actor_id, action, target_id, timestamp |

## 11.2 Critical relationships

- One PortfolioSPV has many Properties.
- One Property belongs to one PortfolioSPV in MVP.
- One Property has one TokenSeries in MVP.
- One TokenSeries belongs to exactly one Property and one PortfolioSPV.
- One TokenSeries has many Subscriptions, Allocations, and Distribution Snapshots.
- Every property financial transaction must include `property_id`.
- Shared expenses belong to SPV and have one or more property allocations.
- Every subscription/allocation must carry `token_series_id` yang sesuai dengan properti yang ditawarkan.
- Investor token balance pada MVP berasal dari primary allocation; P2P transfer tidak tersedia.
- Portfolio summaries may aggregate balances/value as a display convenience, but may not merge investor rights or distribution pools.

## 11.3 ERD reference

```mermaid
erDiagram
    COMPANY ||--o{ PORTFOLIO_SPV : operates
    PORTFOLIO_SPV ||--o{ PROPERTY : manages
    PROPERTY ||--|| TOKEN_SERIES : has
    PROPERTY ||--o{ ROOM : contains
    PROPERTY ||--o{ PROPERTY_LEDGER_ENTRY : records
    PORTFOLIO_SPV ||--o{ SHARED_EXPENSE : incurs
    SHARED_EXPENSE ||--o{ EXPENSE_ALLOCATION : allocates
    PROPERTY ||--o{ EXPENSE_ALLOCATION : receives
    TOKEN_SERIES ||--o{ TOKEN_BALANCE : records
    TOKEN_SERIES ||--o{ SUBSCRIPTION : offers
    SUBSCRIPTION ||--o| PAYMENT_INTENT : has
    SUBSCRIPTION ||--o| TOKEN_ALLOCATION : creates
    TOKEN_SERIES ||--o{ DISTRIBUTION_SNAPSHOT : creates
    DISTRIBUTION_SNAPSHOT ||--o{ ENTITLEMENT : calculates
    INVESTOR ||--o{ TOKEN_BALANCE : owns
    INVESTOR ||--o{ ENTITLEMENT : receives
```

---

# 12. API Requirements — High-Level

Base path: `/api/v1`.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/auth/register` | Registrasi |
| POST | `/auth/login` | Login |
| GET | `/investors/me` | Profil investor |
| GET | `/properties` | Daftar properti publik dengan filter area/strategy |
| GET | `/properties/:propertyId` | Detail properti |
| POST | `/property-submissions` | Pengajuan properti demo |
| POST | `/admin/spvs` | Membuat Portfolio SPV |
| GET | `/spvs/:spvId` | Detail SPV |
| GET | `/spvs/:spvId/properties` | Empat/daftar properti dalam SPV |
| POST | `/spvs/:spvId/properties` | Menambahkan properti setelah approval |
| GET | `/spvs/:spvId/portfolio-summary` | Ringkasan portofolio |
| GET | `/properties/:propertyId/financial-report` | Laporan keuangan properti |
| GET | `/token-series` | Daftar token series |
| GET | `/token-series/:id` | Detail token series |
| POST | `/token-series/:id/subscribe-simulation` | Simulasi subscription awal |
| GET | `/subscriptions` | Riwayat subscription investor |
| GET | `/subscriptions/:id` | Detail subscription dan status pembayaran/alokasi |
| POST | `/payments/simulate` | Simulasi pembayaran primary subscription |
| GET | `/subscriptions/:id/allocation` | Status alokasi token testnet |
| GET | `/portfolio` | Portfolio investor per token series |
| GET | `/spvs/:spvId/properties/:propertyId/rooms` | Daftar kamar |
| POST | `/spvs/:spvId/properties/:propertyId/rental-payments` | Mencatat pembayaran sewa |
| POST | `/spvs/:spvId/properties/:propertyId/expenses` | Mencatat pengeluaran |
| GET | `/spvs/:spvId/properties/:propertyId/reports/financial` | Laporan finansial per properti |
| GET | `/spvs/:spvId/reports/consolidated` | Laporan SPV konsolidasi |
| POST | `/token-series/:id/distributions/calculate-simulation` | Menghitung distribusi simulasi |
| GET | `/token-series/:id/distributions` | Riwayat distribusi |
| GET | `/admin/audit-logs` | Audit log |

Endpoint produksi dan provider integration harus ditinjau kembali setelah legal route, partner settlement, dan model custody diputuskan. Payment simulator tidak boleh menerima status sukses dari input browser tanpa validasi backend.

---

# 13. User Interface / Product Navigation

## 13.1 Public navigation (sebelum login)

- Home
- Invest / Property Offerings
- Property Detail
- About
- Login
- Register

Connect Wallet tidak ditampilkan sebagai tombol navigasi publik. Pengunjung dapat menjelajahi Home, Invest/Property Offerings, dan Property Detail tanpa login maupun wallet.

## 13.2 Investor navigation (setelah login)

- Home / Overview
- Invest / Property Offerings (primary offerings only)
- Property Detail
- Investor Portfolio
- My Subscriptions / Allocation History
- Distribution History
- Profile & Wallet
- Secondary Market — **Coming Soon** (tautan non-transaksional/teaser; tidak membuka fungsi listing, order, pembelian, penjualan, atau transfer token).

Pada MVP tidak tersedia halaman transaksi Secondary Market, Listing Detail, My Listings, maupun fitur P2P buy/sell token. Connect Wallet tidak ditampilkan sebagai tombol navigasi publik; wallet dihubungkan setelah login/register pada Investor Dashboard atau Profile & Wallet.

## 13.3 SPV dashboard navigation

Sidebar SPV Operations disederhanakan menjadi enam menu:

- Dashboard — ringkasan seluruh properti dalam SPV.
- Properties — daftar properti; Property Detail dibuka dengan memilih properti, bukan menu sidebar terpisah.
- Rooms & Tenants — pengelolaan kamar, status kamar, tenant demo, dan kontrak.
- Transactions — tagihan/pembayaran sewa, pengeluaran operasional, dan maintenance.
- Financial Reports — laporan finansial per properti, laporan konsolidasi, serta shared expenses dan alokasinya.
- Distribution — persiapan dan perhitungan distribusi investor.

My Profile ditempatkan di kiri bawah sidebar dan memuat informasi akun serta fungsi Logout. Header tidak menampilkan label “SPV Staff” atau tombol Profile di kanan atas.

### 13.4 Akun demo SPV Operations dan alur login

Untuk kebutuhan prototype hackathon, tersedia satu akun demo khusus SPV Operations:

| Field | Nilai |
|---|---|
| Email | `admin@gmail.com` |
| Password demo | `admin123` |
| Role | `SPV Operations` |
| Status | Active |
| Redirect setelah login | SPV Dashboard |

Ketentuan:
- Akun tersebut hanya untuk lingkungan demo/hackathon dan bukan kredensial produksi.
- Role ditetapkan di backend; pengguna tidak memilih role sendiri pada halaman login.
- Setelah autentikasi berhasil, backend mengembalikan role dan frontend mengarahkan pengguna ke workspace yang sesuai.
- Akun SPV Operations hanya dapat mengakses fungsi SPV sesuai permission; tidak otomatis memiliki akses Platform Admin atau Investor.
- Password disimpan menggunakan password hashing yang kuat. Nilai password demo di atas hanya seed credential untuk lingkungan demo dan tidak boleh digunakan pada produksi.
- Untuk produksi, setiap staf menggunakan akun individual agar actor dan aktivitas dapat ditelusuri melalui audit log.

## 13.5 Admin navigation

- Dashboard
- Property Submissions
- Property Verification
- Portfolio SPV Management
- Token Series Management
- Investor & KYC Mock
- Primary Offering Monitoring
- Subscription & Allocation Monitoring
- Distribution Approval
- Audit Logs

## 13.6 UI content rules

- Seluruh data simulasi diberi label yang dapat dilihat pengguna.
- Initial offering price, subscription amount, dan reference value harus dilabeli secara berbeda.
- UI menampilkan initial offering price, subscription amount, dan status alokasi; tidak ada asking price atau last traded price pada MVP.
- Property detail wajib memuat risiko, biaya, status dokumen demo, strategi akuisisi, dan hak token.
- Data investor lain dan data tenant pribadi tidak ditampilkan.
- KOS004 harus jelas menunjukkan bahwa properti masih dalam proses konversi dan belum menghasilkan rental income aktual.

---

# 14. Non-Functional Requirements

## 14.1 Security

- Password disimpan menggunakan password hashing yang kuat.
- Admin menggunakan MFA bila tersedia pada prototype.
- Permission diperiksa di backend.
- Tindakan sensitif memakai maker-checker atau approval simulation.
- Private key tidak disimpan sebagai plaintext di database/source code.
- Secret/API key dikelola melalui environment/secret management.
- Smart contract memakai kontrol akses yang jelas dan menjalani test suite.
- Transfer token antar-investor dinonaktifkan pada level smart contract MVP; jangan hanya menyembunyikan fungsi transfer di frontend.
- Emergency pause/freeze harus mencatat actor, waktu, alasan, dan approval.
- API menerapkan rate limiting dan validasi input.

## 14.2 Privacy

- KYC investor dan data tenant tetap off-chain.
- Tidak ada KTP, nomor identitas, alamat pribadi, atau sertifikat asli di blockchain.
- Dokumen disimpan pada private storage dengan akses minimum.
- Demo data tidak boleh menggunakan data pribadi orang nyata tanpa izin.
- Data tenant yang ditampilkan kepada investor hanya agregat.

## 14.3 Reliability dan consistency

- Subscription menggunakan unique ID dan idempotency key.
- Proses payment simulator harus tervalidasi di backend dan tidak dapat diubah langsung dari browser.
- Event blockchain harus diproses secara idempotent.
- Backend balance harus direkonsiliasi terhadap chain.
- Subscription yang pending/failed tidak boleh ditampilkan sebagai Allocated.
- Sediakan `RECONCILIATION_REQUIRED` untuk keadaan payment/mint mismatch.

## 14.4 Performance target prototype

| Area | Target awal |
|---|---|
| API read umum | P95 < 500 ms pada test environment, tidak termasuk provider eksternal |
| API write umum | P95 < 800 ms pada test environment, tidak termasuk chain/provider |
| Property offering list | P95 < 1 detik untuk dataset demo |
| Duplicate subscription processing | Tidak boleh menghasilkan payment atau token allocation ganda |
| Audit coverage | 100% aksi kritis |

Target perlu diukur melalui test environment; bukan SLA produksi.

## 14.5 Usability

- Responsive web untuk desktop dan mobile browser.
- Status tidak hanya dibedakan dengan warna.
- Total subscription dan informasi biaya yang berlaku terlihat sebelum konfirmasi.
- Pending, failed, expired, dan reconciliation state dijelaskan dengan jelas.
- Empty state dan error state memiliki pesan yang dapat ditindaklanjuti.

---

# 15. Acceptance Criteria dan Test Scenarios

| ID | Skenario | Expected result |
|---|---|---|
| AC-001 | Admin membuat satu Portfolio SPV | SPV berhasil dibuat |
| AC-002 | Admin menambahkan empat properti demo | Empat properti terhubung ke SPV yang sama |
| AC-003 | Komposisi strategi diperiksa | KOS001–KOS003 Buy-to-Rent; KOS004 Buy-to-Convert |
| AC-004 | Lokasi properti diperiksa | Selatan, Utara, Pusat, dan Timur Jakarta masing-masing satu |
| AC-005 | Setiap properti dibuat token series | Empat series unik dengan property_id masing-masing |
| AC-006 | Investor login kemudian menghubungkan wallet | Wallet terhubung setelah autentikasi; wallet bukan metode login |
| AC-007 | Investor belum KYC mock Approved atau wallet ineligible mencoba subscription | Subscription/alokasi token ditolak |
| AC-008 | Investor melakukan simulated subscription dengan pembayaran berhasil dan offering memenuhi closing condition | Token dialokasikan/mint ke wallet investor setelah receipt valid |
| AC-009 | Simulated payment gagal atau timeout | Tidak ada token yang dialokasikan |
| AC-010 | Payment confirmed tetapi mint/allocation gagal | Subscription masuk Reconciliation Required; tidak ditandai selesai |
| AC-011 | Minted supply akan melebihi authorized supply | Transaksi ditolak |
| AC-012 | Investor membuka portfolio | Kepemilikan token ditampilkan terpisah per token series |
| AC-013 | Investor mencoba transfer token ke wallet investor lain | Transaksi ditolak oleh smart contract MVP |
| AC-014 | Investor membuka data personal tenant | Data tidak ditampilkan |
| AC-015 | Staf PROP-001 mengubah PROP-002 tanpa akses | Ditolak dan dicatat |
| AC-016 | Pembayaran sewa PROP-001 dicatat | Ledger KOS001 berubah, KOS002–KOS004 tidak berubah |
| AC-017 | Shared expense SPV dicatat | Metode dan alokasi ke properti tersimpan |
| AC-018 | Distribution KOS001 dihitung | Hanya eligible balance KOS001 digunakan |
| AC-019 | KOS004 masih Renovation | Tidak ada actual rental income untuk periode tersebut |
| AC-020 | Blockchain event diterima dua kali | Tidak terjadi penghitungan saldo ganda |
| AC-021 | Laporan konsolidasi SPV dibuat | Total dan rincian empat properti terlihat tanpa mencampur investor pool |
| AC-022 | Available Distribution Pool dihitung untuk satu properti | Kas sewa diterima dikurangi biaya langsung, shared expenses, pajak/kewajiban, reserve, dan management fee yang relevan; seluruh komponen memiliki jejak audit |
| AC-023 | Entitlement investor dihitung | Sistem menggunakan eligible balance pada record-date snapshot dan eligible supply dari token series yang sama |
| AC-024 | Investor memiliki token pada beberapa properti | Hak distribusi dihitung per series dan ditampilkan terpisah serta sebagai total portofolio investor |
| AC-025 | KOS004 masih dalam status konversi | Distribution pool dan entitlement sewa KOS004 adalah Rp0 sebelum Operating dan kas sewa diterima |
| AC-026 | Available Distribution Pool nol atau negatif | Sistem menetapkan distribusi series menjadi Rp0 dan tidak membuat entitlement negatif |
| AC-027 | Investor membuka menu Secondary Market berstatus Coming Soon | UI hanya menampilkan informasi bahwa fitur merupakan pengembangan lanjutan; tidak ada listing, order, harga transaksi, atau tombol jual/beli yang dapat dieksekusi |
| AC-028 | Investor mencoba memanggil endpoint transaksi secondary market atau transfer token | Tidak ada endpoint transaksi aktif; permintaan ditolak/tidak tersedia dan tidak ada perubahan saldo token |

# 16. Demo Script untuk Hackathon

Tujuan demo adalah membuktikan seluruh alur utama SERA, bukan sekadar menampilkan UI.

## Demo scenario

1. **Property sourcing:** tampilkan empat properti Jakarta yang diajukan/terdaftar di satu Portfolio SPV.
2. **Property assessment:** tunjukkan tiga Buy-to-Rent dan satu Buy-to-Convert, lengkap dengan status evaluasi simulasi.
3. **Portfolio SPV:** tampilkan satu SPV dengan empat properti.
4. **Property tokens:** tampilkan KOS001, KOS002, KOS003, dan KOS004 dengan supply dan detail individual.
5. **Investor onboarding:** investor demo register/login, lalu menghubungkan wallet testnet dari Investor Dashboard.
6. **Initial subscription:** investor melakukan simulated subscription pada salah satu token series.
7. **On-chain allocation:** setelah pembayaran simulasi dan closing condition terpenuhi, tunjukkan mint/allocation token ke wallet investor.
8. **Property operations:** SPV staff mencatat okupansi dan penerimaan sewa KOS001; tunjukkan bahwa ledger KOS002–KOS004 tidak ikut berubah.
9. **Distribution simulation:** hitung investor pool dan entitlement KOS001 berdasarkan snapshot.
10. **Investor portfolio:** tunjukkan token balance dan simulasi distribusi per properti.
11. **Transfer restriction:** tunjukkan bahwa transfer token antar-investor ditolak pada MVP.

## Demo acceptance

- Demo dapat selesai end-to-end tanpa intervensi database manual.
- Status transaksi terlihat di UI.
- Transaction hash dapat dibuka pada testnet explorer jika jaringan menyediakan explorer.
- Semua data properti dan IDR diberi label simulasi.
- Presenter menjelaskan bahwa testnet membuktikan mekanisme teknis, bukan validitas hak investasi dunia nyata.

---

# 17. Implementation Plan

## Phase 1 — Foundation

- Setup repository dan code conventions.
- React + TypeScript + Vite frontend.
- NestJS backend.
- PostgreSQL + Prisma.
- Auth, session, RBAC, dan audit log.
- Seed data untuk empat properti dan satu Portfolio SPV.

## Phase 2 — Property & SPV Operations

- Portfolio SPV CRUD.
- Property submission dan approval.
- Empat property detail pages.
- Room, tenant, rental payment, expense, dan maintenance sederhana.
- Property-level ledger dan shared expense allocation sederhana.
- Property dan consolidated reports.

## Phase 3 — Tokenization

- Investor login/register sebelum wallet connection.
- Wallet connection ditempatkan di Investor Dashboard/Profile & Wallet setelah autentikasi.
- Token factory/template dan empat token series.
- Mock identity/allowlist.
- Simulated initial subscription.
- Testnet mint/allocation.
- Blockchain event listener dan reconciliation.

## Phase 4 — Investor Portfolio & Subscription Reporting

- Investor portfolio per token series.
- Riwayat subscription dan payment simulation.
- Status mint/allocation dan blockchain reconciliation.
- Disclosure bahwa token tidak dapat dijual atau ditransfer antar-investor pada MVP.

## Phase 5 — Distribution & Reporting

- Quarterly period setup.
- Record-date snapshot per token series.
- Investor pool calculation.
- Investor entitlement calculation.
- Distribution report.
- Portfolio SPV consolidated reporting.

## Phase 6 — QA dan Demo Hardening

- Unit/integration/E2E tests.
- Duplicate subscription/idempotency tests.
- Payment/mint failure and reconciliation tests.
- Transfer restriction tests.
- Access control tests untuk empat properti.
- Smart contract tests.
- Seed/reset demo data.
- End-to-end demo rehearsal.

### Build prioritization

| Prioritas | Fitur |
|---|---|
| P0 | Satu SPV, empat properti, empat token series, property detail, primary subscription, testnet mint/allocation, investor portfolio |
| P0 | Property operations sederhana, property-level ledger, distribution calculation simulation |
| P1 | Property submission workflow lengkap, shared expense allocation UI, maintenance ticket, admin export |
| P2 | Secondary Market (Coming Soon pada UI; implementasi transaksi pada fase lanjutan), token transfer antar-investor, mekanisme OTC/marketplace, AMM/liquidity pools, multi-chain, real KYC/payment, production custody, automated live payouts |

---

# 18. Risks dan Mitigations

| Risiko | Dampak | Mitigasi prototype / production |
|---|---|---|
| Token/hak ekonomi belum diklasifikasikan secara hukum | Tidak dapat ditawarkan/diperdagangkan secara sah | Prototype testnet saja; legal opinion sebelum produksi |
| Primary offering memerlukan dasar hukum dan jalur perizinan yang tepat | Risiko penghentian atau sanksi | Tentukan regulatory route dan pihak berizin sebelum live |
| Portfolio SPV menampung beberapa properti | Risiko lintas properti pada aset SPV yang sama | Disclosure dan legal design; property ledger tidak dianggap ring-fencing |
| SHM/HGB tidak sesuai dengan struktur pembeli | Akuisisi tidak dapat diselesaikan | Legal due diligence per sertifikat dan PPAT |
| KOS004 tidak dapat dikonversi secara legal/teknis | Investasi konversi gagal | Zoning, building, technical, dan permit review sebelum transaksi nyata |
| Tidak ada fasilitas exit awal melalui aplikasi | Investor tidak dapat menjual token sebelum maturity melalui SERA | Disclosure jelas; definisikan maturity, asset sale, dan penyelesaian hak investor secara kontraktual sebelum produksi |
| Payment/mint mismatch | Pembayaran simulasi dan alokasi token tidak sinkron | Idempotency, reconciliation, dan incident workflow |
| Salah pencatatan pendapatan | Distribusi keliru | Reconciliation, bukti pembayaran, maker-checker, audit trail |
| Shared expense allocation tidak adil | Investor pool terdistorsi | Metode alokasi terdokumentasi dan approval |
| Kebocoran data pribadi | Risiko hukum dan reputasi | Data minimization, private storage, encryption, access controls |

---

# 19. Open Decisions — Belum Dikunci

| No. | Keputusan | Status |
|---|---|---|
| 1 | Pemeriksaan ketersediaan merek SERA dan domain | Belum dilakukan |
| 2 | Alamat rinci properti demo | Data simulasi; belum ditentukan |
| 3 | Valuasi dan harga akuisisi properti nyata | Belum ada aset nyata |
| 4 | Klasifikasi hukum token hak ekonomi | Perlu legal review |
| 5 | Entitas issuer dan struktur kontraktual hak investor | Belum final |
| 6 | Regulatory route untuk primary offering | Belum final |
| 7 | Mekanisme exit investor dan aktivasi Secondary Market | Secondary Market direncanakan sebagai fitur lanjutan berstatus Coming Soon, bukan bagian MVP. Model transaksi, eligibility, likuiditas, maturity, penjualan aset, waterfall hasil, dan hak investor belum final serta wajib ditetapkan sebelum produksi |
| 8 | Kewenangan pihak settlement/kustodian | Simulasi pada MVP; produksi belum dipilih |
| 9 | Blockchain testnet | Dipilih berdasarkan tooling dan RPC tim |
| 10 | Token standard produksi | ERC-3643 kandidat; bukan keputusan final |
| 11 | Marketplace fee | Dihapus karena Secondary Market tidak termasuk dalam MVP |
| 12 | Listing expiry | Belum berlaku pada MVP karena tidak ada sell listing; perlu ditentukan sebelum Secondary Market diaktifkan |
| 13 | Payment timeout primary subscription | Ditentukan saat implementasi |
| 14 | Minimum subscription | Belum ditetapkan |
| 15 | Investment maturity dan penyelesaian akhir per properti | Belum final; wajib ada sebelum produksi |
| 16 | Metode ring-fencing/insolvency protection Portfolio SPV | Perlu kajian legal dan akuntansi |
| 17 | Sponsor allocation dan capital structure SPV | Belum final |
| 18 | Shared expense allocation policy | Metode demo ditentukan; kebijakan produksi perlu akuntan |
| 19 | Management fee PT ARVESTA | 5% dari gross rental cash collected sebagai asumsi MVP; tarif dan ruang lingkup jasa produksi perlu divalidasi dalam perjanjian |
| 20 | Platform service fee terpisah | Tidak digunakan pada model MVP; pendapatan yang dimodelkan hanya management fee |
| 21 | Asumsi biaya operasional 30% dan maintenance reserve 5% pada contoh distribusi | Hanya asumsi simulasi untuk demo; nilai aktual harus berasal dari pencatatan biaya, kebutuhan reserve, dan persetujuan per periode/properti |

---

# 20. Glossary

| Istilah | Definisi |
|---|---|
| RWA | Real World Asset; aset dunia nyata yang direpresentasikan secara digital |
| Portfolio SPV | Satu badan hukum yang mengelola beberapa properti dalam satu portofolio |
| Property ID | Identitas unik satu properti |
| Token Series | Token individual yang terkait dengan satu properti |
| Buy-to-Rent | Mengakuisisi kos yang sudah beroperasi untuk melanjutkan penyewaan |
| Buy-to-Convert | Mengakuisisi rumah/kontrakan untuk dikonversi menjadi kos |
| Property-level accounting | Pembukuan manajerial pendapatan dan biaya per properti dalam satu SPV |
| Shared Expense | Biaya bersama yang perlu dialokasikan ke properti |
| Economic Rights | Hak ekonomi yang didefinisikan dalam dokumen kontraktual |
| Primary Offering | Penawaran token awal kepada investor melalui subscription simulasi |
| Subscription | Permintaan investor untuk memperoleh alokasi token awal |
| Token Allocation | Alokasi/mint token ke wallet investor setelah syarat simulasi terpenuhi |
| Settlement | Penyelesaian pembayaran simulasi primary subscription dan konfirmasi alokasi token |
| Eligible Supply | Token yang memenuhi syarat untuk distribusi |
| Record Date | Tanggal/waktu penentuan pemegang token yang berhak atas distribusi |
| NOI | Net Operating Income; pendapatan operasional setelah biaya operasional yang didefinisikan |
| Liquidity | Kemampuan mengubah aset/token menjadi kas. SERA MVP tidak menyediakan fasilitas ini; Secondary Market baru direncanakan sebagai fitur lanjutan berstatus Coming Soon dan tidak menjamin tersedianya pembeli atau likuiditas |

---

# 21. Referensi Produk dan Teknologi

Referensi berikut digunakan sebagai titik awal desain produk/teknologi. Pemilihan final mengikuti kemampuan tim hackathon dan kajian produksi.

1. ERC-3643 documentation — https://docs.erc3643.org/
2. OpenZeppelin Contracts — https://docs.openzeppelin.com/contracts/
3. Arbitrum documentation — https://docs.arbitrum.io/
4. Foundry documentation — https://book.getfoundry.sh/
5. Vite documentation — https://vite.dev/guide/
6. NestJS documentation — https://docs.nestjs.com/
7. PostgreSQL documentation — https://www.postgresql.org/docs/
8. Prisma documentation — https://www.prisma.io/docs

**Catatan:** referensi teknologi bukan rekomendasi hukum atau konfirmasi bahwa token dapat diterbitkan/diperdagangkan secara komersial.

---

# Appendix A — Seed Data Properti Demo

| Field | KOS001 | KOS002 | KOS003 | KOS004 |
|---|---|---|---|---|
| `spv_id` | ARV-SPV-001 | ARV-SPV-001 | ARV-SPV-001 | ARV-SPV-001 |
| `property_id` | PROP-001 | PROP-002 | PROP-003 | PROP-004 |
| `token_series_id` | TS-KOS001 | TS-KOS002 | TS-KOS003 | TS-KOS004 |
| Area | Jakarta Selatan | Jakarta Utara | Jakarta Pusat | Jakarta Timur |
| Strategy | Buy-to-Rent | Buy-to-Rent | Buy-to-Rent | Buy-to-Convert |
| Demo status | Operating | Operating | Operating | Renovation |
| Rooms when operating | 20 | 18 | 16 | 16 |
| Occupancy fixture | 85% | 82% | 88% | N/A before operation |
| Rent fixture/room/month | Rp1.400.000 | Rp1.300.000 | Rp1.500.000 | Rp1.200.000 after opening |

Semua data pada appendix merupakan data demo sintetis dan harus diberi penanda `is_demo=true` atau metadata sejenis pada database.

# Appendix B — Example Primary Subscription

| Field | Example |
|---|---|
| Subscription ID | SUB-KOS001-0001 |
| Investor | Investor A (demo) |
| Property ID | PROP-001 |
| Token Series | KOS001 |
| Initial price/token | Rp120.000 |
| Quantity requested | 10 |
| Simulated subscription amount | Rp1.200.000 |
| Payment status | Pending / Confirmed / Failed |
| Allocation status | Pending / Allocated / Reconciliation Required |
| Token transfer to another investor | Not available in MVP |

Semua angka dan pembayaran pada contoh ini adalah simulasi testnet; tidak ada dana investasi nyata.

# Appendix C — Prinsip Implementasi Wajib

1. Jangan menandai subscription Allocated sebelum payment simulation confirmed, demo closing condition terpenuhi, dan mint/allocation testnet sukses.
2. Jangan memperlakukan database balance sebagai sumber kebenaran tunggal tanpa rekonsiliasi blockchain.
3. Jangan memasukkan data KYC, tenant, atau dokumen legal mentah ke blockchain.
4. Jangan menjanjikan likuiditas, exit sebelum maturity, yield, atau buyback.
5. Jangan menyamakan token dengan saham SPV atau sertifikat properti.
6. Jangan mengizinkan transfer token antar-investor pada MVP.
7. Jangan mengklaim property-level accounting menghasilkan ring-fencing legal.
8. Jangan gunakan data properti demo seolah-olah aset nyata yang telah diverifikasi.
9. Jangan menjalankan primary offering, penjualan aset, atau settlement dengan dana sungguhan sebelum legal, licensing/partner, asset rights, custody, dan security review selesai.
10. Jangan menghapus transaksi finansial yang sudah terjadi; gunakan reversal/correction dengan audit trail.

---

**Akhir dokumen — PRD SERA Hackathon MVP v0.6**
