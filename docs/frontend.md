# SERA — Frontend Design Specification

**Dokumen:** Frontend Design Inventory  
**Versi:** 1.1  
**Produk:** SERA — Real Estate RWA Investment Platform  
**Basis produk:** PRD SERA Hackathon MVP v0.7  
**Referensi visual:** Screenshot website properti modern yang diberikan pengguna (9 Desember 2026)  
**Platform:** Responsive web application  
**Status:** Design specification untuk acuan pembuatan UI frontend

---

## 1. Tujuan Dokumen

Dokumen ini menjelaskan area, halaman, navigasi, dan komponen desain yang perlu disiapkan untuk frontend SERA.

Dokumen ini menjadi acuan desain UI/UX dan implementasi frontend. Dokumen ini bukan spesifikasi backend, bukan kontrak API final, dan bukan dokumen legal penawaran investasi.

### 1.1 Referensi visual

Screenshot website properti modern yang diberikan pengguna menjadi acuan visual utama untuk warna dan karakter antarmuka SERA. Elemen yang dijadikan referensi:

- Latar halaman abu-abu sangat muda/off-white.
- Permukaan utama dan kartu berwarna putih.
- Teks dan tombol utama berwarna hitam atau hampir hitam.
- Border abu-abu tipis dan pemisahan antarkomponen yang halus.
- Sudut kartu membulat dengan shadow yang ringan.
- Foto properti menjadi elemen visual yang dominan.
- Navbar horizontal yang ringkas dan layout dengan ruang kosong yang cukup.
- Komponen pencarian/filter dapat dibuat menonjol melalui panel putih yang bersih.

Referensi digunakan untuk arah visual, bukan untuk menyalin brand, logo, foto, teks, atau konten website tersebut. Gunakan aset dan identitas SERA sendiri.

### 1.2 Arah desain SERA

- Light monochrome, modern, minimal, dan profesional.
- Nuansa visual bersih seperti marketplace properti premium, bukan dashboard fintech gelap.
- Fokus pada informasi properti, transparansi hak ekonomi, dan keterbacaan angka.
- Warna aksen brand tidak mendominasi UI; gunakan palet netral sebagai dasar.
- Warna status finansial/operasional hanya digunakan untuk menyampaikan makna status, bukan sebagai dekorasi.
- Pertahankan identitas logo SERA yang sudah ditetapkan; jangan otomatis mengubah warna aset logo hanya karena palet UI menjadi monokrom.

---

## 2. Struktur Besar Frontend

Frontend SERA dibagi menjadi empat area utama:

1. **Public Website** — halaman yang dapat diakses tanpa login.
2. **Investor Account** — area akun investor setelah login, menggunakan sidebar.
3. **SPV Operations** — workspace internal untuk pengelolaan operasional properti.
4. **Platform Admin** — workspace internal untuk pengelolaan platform dan persetujuan.

Setiap area menggunakan design system yang sama, tetapi memiliki navigasi dan kebutuhan informasi yang berbeda.

---

## 3. Design System

### 3.1 Warna

Gunakan light monochrome sebagai palet dasar seluruh area frontend. Hex berikut merupakan token awal yang diturunkan dari referensi visual dan dapat disesuaikan setelah uji kontras serta implementasi.

| Token | Hex | Penggunaan |
|---|---|---|
| Page Background | `#F1F1F1` | Latar utama halaman |
| Section Background | `#F7F7F7` | Section sekunder dan area pemisah |
| Surface / Card | `#FFFFFF` | Kartu, panel, modal, dan form container |
| Surface Subtle | `#F5F5F5` | Input, hover netral, dan area sekunder di dalam card |
| Border | `#D9D9D9` | Border, divider, dan garis tabel |
| Primary Text | `#111111` | Judul, isi utama, dan angka penting |
| Secondary Text | `#555555` | Deskripsi dan label sekunder |
| Muted Text | `#777777` | Metadata dan keterangan tambahan |
| Primary Action | `#111111` | Tombol utama dan navigasi aktif |
| Primary Action Text | `#FFFFFF` | Teks/icon pada tombol utama |
| Hover Surface | `#EAEAEA` | Hover pada item atau tombol sekunder |
| Success | `#23845B` | Status berhasil/operating |
| Warning | `#A66A13` | Status pending/conversion |
| Danger | `#C23B42` | Status gagal/rejected |

Catatan warna:
- Warna status adalah warna semantik dan tidak menggantikan label teks.
- Jangan menambahkan aksen ungu/lavender sebagai warna utama; palet tersebut berasal dari arah visual sebelumnya dan tidak lagi menjadi acuan.
- Foto properti boleh membawa warna alami sebagai kontras visual. Itu bukan alasan untuk menambahkan banyak warna aksen pada komponen UI.
- Pertahankan keterbacaan dan kontras sesuai WCAG 2.2 AA.

### 3.2 Penggunaan warna dan efek

- Tidak menggunakan gradient ungu/lavender pada hero atau tombol.
- Tombol primary menggunakan latar `#111111` dan teks `#FFFFFF`.
- Tombol secondary menggunakan surface putih dengan border `#D9D9D9` dan teks `#111111`.
- Card menggunakan surface putih di atas page background abu-abu muda.
- Shadow dibuat tipis dan natural; hindari glow berwarna atau shadow gelap yang berat.
- Active navigation menggunakan teks hitam dengan background abu-abu sangat muda atau indikator garis/border. Jangan memakai highlight ungu.
- Untuk area yang padat data seperti tabel dan laporan, utamakan border dan whitespace daripada blok warna.

### 3.3 Typography

Gunakan salah satu font sans-serif modern:

- Inter
- Manrope
- Plus Jakarta Sans

Hierarki awal:

| Jenis | Ukuran desktop |
|---|---:|
| Display / Hero | 56–64 px |
| H1 | 40–48 px |
| H2 | 28–32 px |
| H3 | 20–24 px |
| Body | 14–16 px |
| Caption | 12–13 px |

Gunakan tabular numerals untuk nominal dan angka finansial.

### 3.4 Bentuk komponen

- Card radius: 14–18 px.
- Button radius: 9–12 px.
- Input menggunakan surface putih atau `#F5F5F5` dengan border tipis.
- Icon menggunakan gaya line icon yang konsisten.
- Gunakan jarak berbasis kelipatan 8 px.
- Shadow dibuat tipis dan netral; hindari glow.
- Status wajib memiliki teks, bukan warna saja.

### 3.5 Layout

- Public content max-width: sekitar 1200–1320 px.
- Public navbar: sekitar 76–84 px.
- Account sidebar desktop: sekitar 260–280 px, mengikuti proporsi referensi.
- Dashboard content padding: sekitar 28–36 px desktop.
- Sidebar dapat menjadi drawer pada layar mobile.

---

## 4. Public Website

Public Website dapat dibuka tanpa login dan tanpa menghubungkan wallet.

### 4.1 Public Navbar

Struktur navigasi awal yang disepakati:

| Elemen | Fungsi |
|---|---|
| SERA Logo | Kembali ke Home |
| Home | Halaman utama |
| Invest | Katalog properti yang ditawarkan |
| About | Penjelasan produk dan platform |
| Login | Masuk ke akun |
| Register | Membuat akun |

Ketentuan:
- Connect Wallet tidak ditampilkan sebagai CTA sebelum login.
- Property Detail dibuka dari kartu properti di halaman Invest, bukan sebagai item navbar terpisah.
- Navbar dibuat ringkas, terang, dan memiliki ruang kosong yang cukup sesuai referensi visual.

### 4.2 Home / Landing Page

Bagian desain:

1. **Hero Section**
   - Headline utama SERA.
   - Deskripsi singkat produk.
   - CTA utama untuk membuka katalog properti.
   - CTA sekunder untuk mempelajari cara kerja SERA.
   - Gunakan foto properti kos atau visual properti Indonesia sebagai fokus visual. Pastikan area teks memiliki kontras yang cukup; overlay hanya digunakan seperlunya dan tidak boleh membuat keseluruhan halaman terlihat gelap.

2. **Product Overview**
   - Penjelasan singkat tentang investasi properti melalui hak ekonomi token.
   - Fokus pada transparansi informasi aset dan operasional.

3. **How SERA Works**
   - Memilih properti.
   - Mempelajari informasi, hak token, dan risiko.
   - Melakukan subscription awal.
   - Memantau portfolio dan distribusi.

4. **Featured Properties**
   - Menampilkan kartu properti pilihan dari katalog.
   - Setiap kartu menuju halaman Property Detail.

5. **Platform Principles**
   - Informasi properti yang terstruktur.
   - Pencatatan operasional per properti.
   - Informasi hak ekonomi dan risiko.
   - Pelaporan distribusi.

6. **Risk / Simulation Disclosure**
   - Menjelaskan bahwa informasi properti dan angka demo adalah simulasi.
   - Tidak menjanjikan return atau likuiditas.

7. **Footer**
   - Tautan Home, Invest, About, dan informasi/disclosure yang tersedia.
   - Jangan membuat alamat kantor, kontak, atau dokumen legal fiktif.

### 4.3 Invest / Property Offerings

Halaman ini menjadi katalog properti untuk **Primary Offering**.

Komponen desain:

- Page title dan deskripsi singkat.
- Search bar.
- Filter wilayah.
- Filter strategi.
- Filter status properti.
- Grid kartu properti.
- Penanda `Demo / Simulated`.
- Tombol `View Details` atau `Lihat Detail`.

Data properti demo yang digunakan:

| Property ID | Wilayah | Strategi | Status Demo | Kamar |
|---|---|---|---|---:|
| KOS001 | Jakarta Selatan | Buy-to-Rent | Operating | 20 |
| KOS002 | Jakarta Utara | Buy-to-Rent | Operating | 18 |
| KOS003 | Jakarta Pusat | Buy-to-Rent | Operating | 16 |
| KOS004 | Jakarta Timur | Buy-to-Convert | Conversion Planning / Renovation | 16 kamar rencana |

Kartu properti dapat menampilkan:
- Foto properti.
- Property ID atau nama properti.
- Wilayah.
- Strategi.
- Status operasional.
- Jumlah kamar.
- Ringkasan asumsi okupansi/sewa jika tersedia dan diberi label demo.
- Tombol menuju Property Detail.

Jangan menampilkan IRR, yield, atau return yang tidak disediakan oleh dataset resmi demo.

### 4.4 Property Detail

Halaman detail dibuka setelah pengguna memilih kartu properti.

Bagian desain:

1. **Property Header**
   - Galeri foto.
   - Nama/ID properti.
   - Wilayah.
   - Strategi investasi.
   - Status operasional.
   - Label `Demo / Simulated`.

2. **Property Overview**
   - Deskripsi.
   - Jumlah kamar.
   - Informasi bangunan yang tersedia.
   - Status operasional.

3. **Operational Performance**
   - Okupansi asumsi.
   - Asumsi harga sewa per kamar.
   - Informasi pendapatan dan biaya demo jika tersedia.
   - Semua angka harus diberi label asumsi/simulasi.

4. **Token Series**
   - Kode token series.
   - Initial offering price jika tersedia.
   - Authorized supply.
   - Minted/available supply jika datanya tersedia.
   - Ringkasan hak ekonomi kontraktual.

5. **Primary Offering**
   - Informasi penawaran awal.
   - Estimasi subscription.
   - Tombol Invest Now untuk investor yang telah login dan memenuhi syarat.
   - Pengunjung yang belum login diarahkan untuk login/register sebelum subscription.

6. **Documents & Verification**
   - Jenis dokumen.
   - Status verifikasi demo.
   - Tidak menampilkan dokumen pribadi atau data sensitif secara publik.

7. **Fees & Risk Disclosure**
   - Informasi biaya.
   - Risiko investasi.
   - Penjelasan hak token dan batasannya.

KOS004 memiliki state khusus:
- Tampilkan `Conversion Planning` atau `Renovation`.
- Berikan penjelasan bahwa properti belum beroperasi.
- Jangan menampilkan pendapatan sewa aktual sebelum status Operating.

### 4.5 About

Bagian desain:

- Purpose / tujuan SERA.
- Penjelasan cara kerja platform.
- Penjelasan struktur properti dan token series.
- Penjelasan transparansi operasional dan distribusi.
- Risiko dan disclosure.
- FAQ jika kontennya telah disiapkan.

Hindari klaim korporasi, legalitas, partnership, atau pencapaian yang belum diverifikasi.

### 4.6 Login dan Register

**Login:**
- Email.
- Password.
- Tombol Login.
- Link Register.
- Link Forgot Password jika alur reset password diimplementasikan.

**Register:**
- Nama.
- Email.
- Password.
- Konfirmasi password.
- Tombol Register.
- Link Login.

Ketentuan:
- Login menggunakan akun SERA, bukan wallet.
- Jangan menampilkan Connect Wallet di halaman Login/Register.
- Setelah login, sistem menentukan workspace berdasarkan role yang diberikan backend.
- Jangan menyediakan pilihan role internal secara bebas pada halaman registrasi publik.

---

## 5. Investor Account

Area ini dibuka setelah investor login. Struktur visual menggunakan top header, sidebar kiri, dan content area di sebelah kanan, dengan palet light monochrome yang sama seperti Public Website.

### 5.1 Account Layout

Struktur desktop:

- Top header tetap menggunakan identitas SERA.
- Sidebar vertikal di sisi kiri.
- Main content di sisi kanan.
- Menu aktif menggunakan teks hitam dengan background netral `#F5F5F5`, border, atau indikator sederhana.
- Setiap menu menggunakan ikon di sebelah kiri label.
- Untuk fitur Coming Soon, tampilkan label kecil dan italic di bawah nama menu.

Pada mobile:
- Sidebar berubah menjadi drawer atau menu navigasi yang dapat dibuka.
- Konten utama menggunakan lebar layar.

### 5.2 Sidebar Investor — Keputusan Disepakati

Susunan berikut telah disepakati:

| Urutan | Menu | Keterangan |
|---:|---|---|
| 1 | KYC | Verifikasi identitas investor |
| 2 | My Profile | Informasi dan pengaturan akun |
| 3 | My Portfolio | Kepemilikan token per properti |
| 4 | My Subscriptions | Riwayat subscription dan alokasi awal |
| 5 | Distribution History | Riwayat distribusi pendapatan |
| 6 | Secondary Market | `Coming Soon` |

**Catatan:** Secondary Market hanya teaser fitur lanjutan. Tidak ada listing, order book, transaksi jual/beli, maupun transfer token pada MVP.

### 5.3 KYC

Halaman KYC menampilkan:
- Status verifikasi.
- Informasi tahapan atau instruksi KYC.
- Form atau placeholder proses verifikasi sesuai implementasi demo.
- Pesan ketika verifikasi belum dimulai, sedang diproses, disetujui, atau ditolak.

Status:
- Not Started
- Pending
- Approved
- Rejected

KYC pada MVP adalah mock KYC, bukan verifikasi identitas produksi.

### 5.4 My Profile

Halaman My Profile berisi:
- Nama investor.
- Email akun.
- Informasi profil yang dapat diedit sesuai hak akses.
- Pengaturan password atau keamanan akun jika diimplementasikan.
- Informasi sesi akun dan logout bila diperlukan.

Wallet dapat ditampilkan sebagai bagian pengaturan akun atau melalui kontrol wallet setelah login. Wallet bukan pengganti autentikasi akun.

### 5.5 My Portfolio

Halaman My Portfolio menampilkan token yang dimiliki investor berdasarkan properti/token series.

Komponen:
- Ringkasan portfolio.
- Daftar holdings.
- Property ID/nama properti.
- Token series.
- Jumlah token yang dialokasikan.
- Status alokasi.
- Wallet yang menerima alokasi.
- Link ke detail properti dan hak ekonomi.

Aturan:
- Setiap properti ditampilkan secara terpisah.
- Jangan menggabungkan hak ekonomi dari token series yang berbeda.
- Jangan menyediakan tombol Sell atau Transfer pada MVP.
- Nilai portfolio harus diberi label yang tepat jika hanya berupa nilai referensi/simulasi.

### 5.6 My Subscriptions

Halaman ini menampilkan riwayat subscription awal investor.

Komponen tabel:
- Subscription ID.
- Properti/token series.
- Tanggal subscription.
- Jumlah token yang diminta.
- Nominal subscription (IDR, simulasi).
- Payment status.
- Allocation status.
- Transaction reference jika tersedia.

State yang perlu didesain:
- Pending.
- Payment Confirmed / Simulated.
- Allocation Pending.
- Allocated.
- Failed.
- Reconciliation Required.

Jangan menandai subscription sebagai Allocated sebelum syarat pembayaran simulasi, closing condition, dan alokasi token terpenuhi.

### 5.7 Distribution History

Halaman ini menampilkan riwayat distribusi per token series/properti.

Komponen:
- Ringkasan distribusi simulasi.
- Filter properti/token series.
- Filter periode.
- Riwayat periode distribusi.
- Nominal entitlement investor.
- Status distribusi.
- Detail perhitungan atau informasi snapshot jika tersedia.

Ketentuan:
- Distribusi MVP adalah simulasi.
- Tidak ada uang sungguhan yang dibayarkan.
- Informasi tenant hanya boleh berupa data agregat, bukan identitas pribadi.

### 5.8 Secondary Market — Coming Soon

Tampilan halaman hanya berupa teaser fitur lanjutan.

Isi:
- Judul `Secondary Market`.
- Badge `Coming Soon`.
- Penjelasan singkat bahwa fitur ini direncanakan untuk fase berikutnya.
- Penjelasan bahwa transaksi akan tunduk pada persyaratan legal, teknis, dan likuiditas.
- Tidak ada tanggal peluncuran yang dijanjikan.

Jangan tampilkan:
- Sell Token.
- Buy Token from Investor.
- Create Listing.
- Order Book.
- Listing Detail.
- Transfer Token.
- Simulasi transaksi antar-investor.

---

## 6. Wallet Connection

Wallet adalah fungsi yang terpisah dari login akun.

Desain wallet dapat ditempatkan pada area investor setelah login, misalnya sebagai tombol di header akun dan/atau bagian My Profile.

State:
- Not Connected.
- Connected.
- Ineligible.

Informasi yang dapat ditampilkan:
- Wallet address.
- Network/chain.
- Eligibility status.

Ketentuan:
- Jangan meminta wallet sebelum login.
- Investor memerlukan wallet eligible untuk fitur yang memerlukan alokasi atau pembacaan saldo token on-chain.
- SPV Operations dan Platform Admin tidak diwajibkan menghubungkan wallet untuk pekerjaan internal.
- Jangan meminta atau menyimpan private key/seed phrase pengguna.

---

## 7. SPV Operations Workspace

SPV Operations adalah dashboard internal, bukan bagian dari navbar publik. Pengguna login menggunakan akun khusus SPV Operations. Setelah autentikasi, sistem memeriksa role akun dan mengarahkan pengguna ke SPV Dashboard. Akun ini hanya untuk demo MVP.

### 7.1 Sidebar SPV Operations

Sidebar dibuat ringkas dengan enam menu:

| Menu | Isi desain |
|---|---|
| Dashboard | Ringkasan seluruh properti dalam SPV. |
| Properties | Daftar properti SPV; Property Detail dibuka dengan memilih properti. |
| Rooms & Tenants | Data kamar, status kamar, tenant demo, dan kontrak sewa. |
| Transactions | Tagihan/pembayaran sewa, pengeluaran operasional, dan maintenance. |
| Financial Reports | Laporan finansial per properti, laporan konsolidasi, serta shared expenses dan alokasinya. |
| Distribution | Persiapan dan perhitungan distribusi investor. |

My Profile ditempatkan di bagian kiri bawah sidebar. Halaman ini menampilkan informasi akun dan menyediakan fungsi Logout. Tidak ada label akun seperti “SPV Staff” atau tombol Profile di kanan atas header.

### 7.1.1 Akun demo SPV Operations

| Field | Nilai |
|---|---|
| Email | `admin@gmail.com` |
| Password demo | `admin123` |
| Role | `SPV Operations` |
| Status | Active |
| Halaman setelah login | SPV Dashboard |

Kredensial tersebut hanya untuk akun demo/hackathon, bukan produksi. Password wajib disimpan dalam bentuk hash di database, bukan plaintext. Untuk produksi, setiap staf harus menggunakan akun individual agar aktivitas dapat ditelusuri melalui audit log.

### 7.2 Komponen utama SPV

**Dashboard**
- Jumlah properti.
- Jumlah properti Operating dan Conversion.
- Ringkasan okupansi demo.
- Ringkasan kas sewa dan biaya simulasi.
- Tabel/daftar properti.

**Properties**
- Property ID.
- Nama properti.
- Wilayah.
- Strategi.
- Status.
- Jumlah kamar.
- Tombol detail.

**Rooms & Tenants**
- Kode kamar.
- Tipe kamar.
- Harga sewa.
- Status kamar.

Status kamar:
- Available
- Occupied
- Reserved
- Maintenance
- Unavailable

**Transactions — Rental Payments**
- Periode tagihan.
- Nominal.
- Tanggal jatuh tempo.
- Tanggal pembayaran.
- Status pembayaran.
- Bukti pembayaran simulasi bila tersedia.

**Transactions — Expenses & Maintenance**
- Kategori biaya.
- Properti.
- Nominal.
- Tanggal.
- Status.
- Catatan/bukti pendukung demo.

**Financial Reports**
- Gross rental cash collected.
- Biaya langsung.
- Shared expenses yang dialokasikan.
- Kewajiban dan pajak jika dimodelkan.
- Maintenance reserve.
- Management fee.
- Available distribution pool.

**Financial Reports — Shared Expenses & Allocation**
- Daftar biaya bersama SPV.
- Metode alokasi.
- Nilai yang dialokasikan ke tiap properti.
- Riwayat perubahan dan approval.

**Distribution**
- Periode distribusi.
- Token series/properti.
- Snapshot saldo.
- Record date.
- Perhitungan entitlement.
- Status review dan approval.

### 7.3 Pembatasan role SPV

- SPV Director dapat melihat seluruh properti SPV.
- SPV Property Manager hanya dapat mengakses properti yang ditugaskan.
- SPV Finance mengelola pencatatan keuangan dan menyiapkan distribusi.
- Finance Approver menjalankan approval sesuai kewenangan.
- Akses role harus diperiksa backend, bukan hanya dengan menyembunyikan menu frontend.

---

## 8. Platform Admin Workspace

Platform Admin adalah workspace internal untuk pengelolaan platform dan proses verifikasi/approval.

### 8.1 Sidebar Admin

| Menu | Isi desain |
|---|---|
| Dashboard | Ringkasan operasional platform |
| Property Submissions | Daftar pengajuan properti |
| Property Verification | Pemeriksaan dan status verifikasi |
| Portfolio SPV Management | Pengelolaan Portfolio SPV |
| Token Series Management | Pengaturan token series |
| Investor & KYC Mock | Data akun investor dan status KYC demo |
| Primary Offering Monitoring | Pemantauan penawaran awal |
| Subscription & Allocation Monitoring | Pemantauan subscription dan alokasi |
| Distribution Approval | Persetujuan distribusi |
| Audit Logs | Riwayat aktivitas kritis |

### 8.2 Komponen utama Admin

- KPI/status summary yang berasal dari data sistem.
- Queue pengajuan dan proses yang menunggu tindakan.
- Tabel data dengan filter dan pencarian.
- Detail drawer atau halaman detail.
- Form persetujuan/penolakan dengan alasan.
- Confirmation dialog untuk tindakan penting.
- Audit trail: actor, action, waktu, target, dan hasil.

Jangan menambahkan angka performa atau volume bisnis fiktif pada dashboard.

---

## 9. Komponen UI Bersama

Komponen berikut digunakan lintas area:

- Public navbar.
- Authenticated top header.
- Investor account sidebar.
- SPV sidebar.
- Admin sidebar.
- Property card.
- KPI/stat card.
- Status badge.
- Search input.
- Filter dropdown.
- Data table.
- Tabs.
- Pagination.
- Form field.
- Primary/secondary/destructive button.
- Confirmation modal.
- Detail drawer.
- Empty state.
- Loading skeleton.
- Error state.
- Toast/notification.
- Disclosure panel.
- Chart untuk data operasional/finansial yang tersedia.

Komponen harus memiliki konsistensi ukuran, warna, radius, jarak, dan state interaksi. Gunakan palet light monochrome pada seluruh area, termasuk Public Website, Investor Account, dan SPV Operations. Perbedaan area ditunjukkan melalui struktur navigasi dan konten, bukan melalui tema warna yang berbeda.

---

## 10. Status dan State yang Harus Dirancang

Jangan hanya membuat tampilan kondisi normal. Siapkan juga:

- Loading.
- Empty data.
- Error.
- Form validation.
- Disabled action dengan alasan yang jelas.
- Success.
- Pending.
- Failed.
- Rejected.
- Unauthorized / access denied.
- KYC Not Started/Pending/Approved/Rejected.
- Wallet Not Connected/Connected/Ineligible.
- Property Operating.
- Property Conversion Planning/Renovation.
- Subscription Pending/Failed/Allocated/Reconciliation Required.
- Secondary Market Coming Soon.

Status tidak boleh dibedakan menggunakan warna saja; selalu sertakan label teks.

---

## 11. Data dan Copywriting Rules

- Gunakan bahasa Indonesia sebagai bahasa utama UI, dengan istilah produk yang telah disepakati seperti `My Portfolio`, `My Subscriptions`, dan `Distribution History` untuk sidebar investor.
- Gunakan format Rupiah (`Rp`) untuk nominal IDR.
- Gunakan timezone Asia/Jakarta untuk tanggal/waktu.
- Semua nilai demo harus diberi label `Demo`, `Simulated`, atau `Asumsi`.
- Pisahkan `Initial Offering Price`, `Subscription Amount`, dan `Reference Value`.
- Jangan menampilkan `Asking Price` atau `Last Traded Price` pada MVP.
- Jangan menyebut token sebagai sertifikat tanah atau saham SPV.
- Jangan menjanjikan yield, return, likuiditas, buyback, atau exit.
- Jangan menampilkan data personal tenant kepada investor.
- Jangan mengklaim status legal/dokumen sebagai verified jika datanya belum tersedia.

### 11.1 Data properti demo

| Token Series | Wilayah | Strategi | Status | Jumlah kamar | Asumsi sewa/kamar/bulan | Okupansi stabil asumsi |
|---|---|---|---|---:|---:|---:|
| KOS001 | Jakarta Selatan | Buy-to-Rent | Operating | 20 | Rp1.400.000 | 85% |
| KOS002 | Jakarta Utara | Buy-to-Rent | Operating | 18 | Rp1.300.000 | 82% |
| KOS003 | Jakarta Pusat | Buy-to-Rent | Operating | 16 | Rp1.500.000 | 88% |
| KOS004 | Jakarta Timur | Buy-to-Convert | Conversion Planning / Renovation | 16 rencana | Rp1.200.000 setelah beroperasi | 80% setelah stabilisasi |

Seluruh nilai di atas adalah fixture/asumsi demo. KOS004 tidak menghasilkan pendapatan sewa sebelum berstatus Operating.

---

## 12. Responsive Design

### Desktop
- Navbar horizontal untuk public website.
- Account/dashboard sidebar permanen.
- Grid properti tiga atau empat kolom sesuai lebar.
- Dashboard menggunakan card dan tabel.

### Tablet
- Sidebar dashboard dapat diciutkan.
- Grid properti dua kolom.
- Tabel memiliki horizontal scroll bila diperlukan.

### Mobile
- Navbar publik menjadi compact menu.
- Sidebar menjadi drawer.
- Kartu properti satu kolom.
- Tabel berubah menjadi daftar/card atau horizontal scroll.
- CTA penting tetap mudah dijangkau.
- Informasi risiko dan status tidak disembunyikan.

---

## 13. Accessibility dan Quality Requirements

- Target kontras WCAG 2.2 AA.
- Focus state terlihat saat navigasi keyboard.
- Input memiliki label permanen.
- Icon-only button memiliki accessible name.
- Status memakai teks dan warna.
- Chart memiliki label, satuan, periode, dan ringkasan teks.
- Hindari animasi berlebihan.
- Hormati preferensi reduced motion.
- Pastikan navigasi dan tabel tetap dapat digunakan di mobile.

---

## 14. Batas Scope MVP

### Termasuk dalam desain MVP
- Public website.
- Property Offerings dan Property Detail.
- Login/Register.
- Investor Account dengan enam menu sidebar yang telah disepakati.
- Primary Offering simulation.
- Investor portfolio.
- Subscription/allocation history.
- Simulated distribution history.
- KYC mock.
- Wallet connection setelah login.
- SPV Operations.
- Platform Admin.
- Secondary Market teaser `Coming Soon`.

### Tidak termasuk dalam desain transaksi MVP
- Secondary Market aktif.
- Sell listing.
- Buy from investor.
- Order book.
- P2P token transfer.
- Token redemption/buyback melalui aplikasi.
- Deposit atau withdraw dana sungguhan.
- Pembayaran investasi sungguhan.
- Distribusi uang sungguhan.

---

## 15. Urutan Pembuatan Desain

Urutan yang disarankan agar desain mudah direview dan konsisten:

1. Public Navbar.
2. Landing Page.
3. Invest / Property Offerings.
4. Property Detail.
5. Login dan Register.
6. Authenticated Top Header dan Investor Account Sidebar.
7. KYC.
8. My Profile.
9. My Portfolio.
10. My Subscriptions.
11. Distribution History.
12. Secondary Market — Coming Soon.
13. SPV Operations.
14. Platform Admin.
15. Responsive states dan komponen bersama.

Desain setiap halaman sebaiknya disetujui bertahap. Jangan membuat semua halaman sekaligus sebelum struktur dan visual halaman awal disepakati.

---

## 16. Keputusan Navigasi Investor yang Sudah Disepakati

Sidebar Investor Account:

1. KYC
2. My Profile
3. My Portfolio
4. My Subscriptions
5. Distribution History
6. Secondary Market — Coming Soon

Susunan ini menjadi baseline desain frontend investor selanjutnya.

---

**Akhir dokumen — SERA Frontend Design Specification v1.1**
