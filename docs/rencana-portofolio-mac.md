# Rencana portofolio bergaya macOS dan iOS di `/mac`

Di `/mac`, pengunjung bisa menjelajahi seluruh isi portofolio lewat desktop bergaya Mac di komputer dan layar utama bergaya iPhone di ponsel. Halaman utama di `/` tetap tersedia seperti sekarang.

**Keputusan utama** mencakup layar kunci, beberapa jendela sekaligus di komputer, dan aplikasi layar penuh di ponsel. Sketsa, pilihan teknis, dan tahapan pengerjaan di bawah masih berupa usulan.

## Ruang lingkup

- Tampilkan layar kunci sesuai perangkat saat pengunjung pertama kali membuka `/mac`. Foto profil, jam besar, dan tombol masuk mengantar pengunjung ke portofolio dalam satu klik atau ketukan tanpa kata sandi.
- Sediakan semua bagian, media, tautan, dan tindakan yang tersedia di `/` melalui aplikasi atau folder di `/mac`.
- Di komputer, buat desktop yang rapi dan sedekat mungkin dengan macOS. Setiap ikon aplikasi dan folder bisa diklik untuk membuka isinya.
- Pengunjung bisa membuka beberapa jendela sekaligus, menggeser dan mengubah ukurannya, menyembunyikan jendela ke Dock, memperbesar, memulihkan, serta menutupnya.
- Di ponsel, susun ikon aplikasi dalam baris dan kolom dengan Dock di bawah seperti pada iPhone. Ketukan pada ikon membuka satu aplikasi dalam layar penuh. Semua konten tetap tersedia di `/mac`.
- Tampilkan jam yang terus diperbarui dan wallpaper yang berganti secara otomatis.

## Perilaku jendela di komputer

Pengunjung dapat membuka **About** dan **Projects** berdampingan. Klik salah satu jendela untuk membawanya ke depan. Seret bilah judul untuk memindahkannya, atau tarik tepi dan sudut untuk mengubah ukurannya.

| Kontrol | Hasil yang diharapkan |
| --- | --- |
| Merah · Tutup | Tutup jendela terpilih. Jendela lain tetap terbuka. |
| Kuning · Kecilkan | Sembunyikan jendela ke Dock. Klik ikon aplikasi untuk memulihkan ukuran, posisi, dan bagian yang sedang dibaca. |
| Hijau · Perbesar | Perluas jendela sampai memenuhi area kerja. Klik lagi untuk mengembalikan ukuran dan posisi sebelumnya. |

## Contoh alur pengunjung

Setelah melewati layar kunci, pengunjung bisa mengikuti alur yang sama di kedua perangkat. Berikut usulan navigasinya.

| Tindakan | Komputer · macOS | Ponsel · iOS |
| --- | --- | --- |
| Buka **About** | Klik folder untuk membaca profil di jendela Notes. | Ketuk ikon untuk membaca profil di Notes layar penuh. |
| Pilih **View projects** | Finder muncul di depan. Notes tetap terbuka di belakangnya. | Daftar proyek memenuhi layar. |
| Pilih **Distribution Partner** | Baca empat langkah proyek di panel detail. | Baca detail di layar tersendiri. Ketuk **‹ Projects** untuk melanjutkan dari posisi semula di daftar. |
| Kembali ke layar utama | Kecilkan kedua jendela ke Dock untuk melihat desktop. | Ketuk tombol **Home** untuk kembali ke deretan ikon dan Dock tanpa keluar dari `/mac`. |

**Usulan navigasi ponsel.** Tombol kembali di aplikasi dan peramban mengikuti urutan layar yang dikunjungi. Dari detail proyek, pengunjung kembali ke daftar lalu ke About jika berangkat dari sana. Pertahankan posisi baca dan fokus pada proyek yang tadi dipilih. Usapan vertikal di atas potret tetap menggulir halaman profil.

## Usulan pemetaan isi halaman utama

Rencana ini mengacu pada kode proyek Astro `my-portofolio` untuk Moch Sultan Majid. Daftar berikut berasal dari `src/pages/index.astro` dan komponen di `src/components/`. Pemetaan di kolom kanan masih berupa usulan. Tampilan di peramban belum diuji.

| Isi di `/` | Tujuan di `/mac` |
| --- | --- |
| Profil, jabatan, lokasi, potret interaktif, dua tautan utama, dan lima pintasan tahun | **About** membuka Notes. Pilihan tahun langsung membuka bab terkait di Timeline. |
| Sembilan bab pendidikan dan karier dari 2016 hingga 2026 | **Read my story** membuka **Timeline**. Daftar bab berada di samping cerita di komputer dan terbuka sebagai daftar tersendiri di ponsel. Setiap peran tetap terhubung ke proyek yang dikerjakan saat itu. |
| Sepuluh proyek beserta periode dan deskripsinya | **Projects** membuka Finder dengan empat kelompok peran. Pilih proyek untuk membaca detail, termasuk empat langkah Distribution Partner. |
| Empat kelompok keahlian, daftar kursus, dan kemampuan bahasa | **Skills** memakai tampilan seperti System Settings dengan kategori yang bisa dipilih. |
| Alamat email dan tautan untuk menulis pesan | **Contact** membuka kartu kontak. Klik alamat untuk menulis email di aplikasi email pengunjung. |
| Nama, navigasi utama, dan tautan kembali ke atas | Tampilkan nama di bilah menu komputer dan layar kunci ponsel. Sediakan pintasan di Dock dan tombol kembali ke atas pada bagian panjang. |

### Daftar proyek yang harus terbawa

Tautan `#projects` di `JourneySection.astro` hanya mengarah ke kelompok pertama. Gunakan keempat kelompok berikut saat memeriksa isi Finder. Pertahankan judul, rentang waktu, deskripsi, serta urutan asli tiap proyek.

| Peran dan periode | Judul proyek dari sumber | Jumlah |
| --- | --- | ---: |
| Full Stack · Sep 2019–Jan 2022 | The Paninti storefront · A workspace for merchants · Support after checkout · An article platform for parents · The Paninti careers site | 5 |
| Backend · Jan 2022–Mei 2024 | Affiliate workflows · Order fulfillment | 2 |
| Frontend dan DevOps · Mei 2024–Nov 2025 | A point-of-sale platform · A learning portal for partners | 2 |
| Lead Backend · sejak Nov 2025 | Distribution Partner, termasuk alur pembelian, stok, transaksi, dan faktur | 1 |

Timeline tetap memuat sembilan bab, dari mulai sekolah pada 2016 sampai kembali ke peran Full Stack pada 2026. Kelima pintasan tahun di About menuju bab sekolah (2016), Paninti (2019), universitas (2021), kelulusan (2025), dan Full Stack (2026).

## Arah visual yang diusulkan

Gunakan potret Moch Sultan Majid yang sudah ada sebagai identitas di layar kunci. Pertahankan bahasa Inggris pada isi dan label aplikasi agar selaras dengan portofolio. Contoh di bawah memperlihatkan susunan layar. Ukuran, warna, dan posisi awal masih bisa disesuaikan saat diuji.

### Komputer

Setelah pengunjung memilih **Enter**, tampilkan desktop dengan ruang kosong yang cukup untuk menikmati wallpaper. Tempatkan folder **About** dan **Projects** di kanan sebagai dua titik masuk utama. Kelima aplikasi bisa dibuka dari Dock. Sketsa ini memperlihatkan Notes dan Finder setelah keduanya dibuka.

```text
┌───────────────────────────────────────────────────────────────────┐
│ Moch Sultan Majid     Projects                     Mon  09:41     │
├───────────────────────────────────────────────────────────────────┤
│                                                         [About]   │
│   ┌────────────────────────┐                                      │
│   │ ● ● ●       About      │                         [Projects]   │
│   ├────────────────────────┤  ┌──────────────────────────────┐    │
│   │ Moch Sultan Majid      │  │ ● ● ●         Projects       │    │
│   │ Full Stack Developer   │  ├────────────┬─────────────────┤    │
│   │ Bandung, West Java     │  │ Paninti    │ Distribution    │    │
│   │                        │  │ Backend    │ Partner         │    │
│   │ View projects          │  │ Frontend   │                 │    │
│   │ Read my story          │  │ Lead       │ Nov 2025 onward │    │
│   └────────────────────────┘  └────────────┴─────────────────┘    │
│                                                                   │
│          [ About · Timeline · Projects · Skills · Contact ]       │
└───────────────────────────────────────────────────────────────────┘
```

- **Bilah menu.** Tampilkan nama pemilik, aplikasi aktif, hari, dan jam lokal pengunjung. Nama pemilik membuka About. Hindari ikon status atau menu yang tidak punya fungsi.
- **Dock.** Gunakan ikon orisinal bersudut melengkung dengan siluet yang mudah dibedakan. Titik kecil menandai aplikasi yang terbuka. Tampilkan nama saat penunjuk atau fokus papan ketik berada di atas ikon.
- **Jendela.** Beri jendela aktif bayangan yang lebih tegas. Gunakan efek kaca terbatas pada bilah menu, Dock, dan panel samping. Pakai latar solid untuk teks panjang, aksen kuning untuk Notes, serta biru untuk pilihan aktif di Finder.

### Ponsel

Layar kunci menempatkan tanggal dan jam di atas, kemudian potret, nama, dan tombol masuk. Pada layar utama, gunakan ikon berlabel dengan area sentuh minimal 44 × 44 piksel CSS. Sisakan ruang untuk bagian atas layar dan indikator beranda. Berikut contoh perpindahan dari layar utama ke detail proyek.

```text
┌────────────────────────┐     ┌────────────────────────┐
│ 09:41                  │     │ ‹ Projects        Home │
│                        │     │                        │
│  Timeline     Skills   │     │ Distribution Partner   │
│                        │     │ Nov 2025 onward        │
│                        │     │                        │
│                        │     │ 1. Purchase products   │
│                        │     │ 2. Manage stock        │
│                        │     │ 3. Track transactions  │
│ About Projects Contact │     │ 4. Generate invoices   │
└────────────────────────┘     └────────────────────────┘
```

Tiga ikon di bagian bawah layar utama membentuk Dock. Gunakan sisa ruang untuk wallpaper. Di dalam aplikasi, sediakan tombol kembali yang menyebut tujuan dan tombol **Home** yang selalu terlihat. Semua fungsi utama bisa dijalankan dengan ketukan tanpa mewajibkan gestur khusus.

### Wallpaper, jam, dan gerakan

Proyek berisi potret WebP, tetapi belum memiliki koleksi wallpaper. Usulan awal adalah tiga gambar lanskap orisinal dengan suasana pagi, senja, dan malam. Siapkan potongan lebar dan tegak dengan area tenang di belakang jam. Gunakan gambar lokal yang dibuat sendiri atau memiliki izin penggunaan.

| Peristiwa | Usulan perilaku |
| --- | --- |
| Layar kunci muncul | Pilih wallpaper awal sesuai waktu perangkat. Perbarui jam saat menit berganti dan ketika tab aktif kembali. |
| Masuk | Pudar perlahan dari layar kunci ke wallpaper yang sama selama 300 ms. Pengunjung juga bisa menekan Enter pada papan ketik. |
| Buka atau tutup aplikasi | Gunakan perpindahan ringan dari arah ikon selama 180–240 ms. Jangan menunda respons klik. |
| Seret atau ubah ukuran | Ikuti penunjuk secara langsung. Saat berhenti, pastikan bilah judul tetap terjangkau. |
| Kecilkan atau pulihkan | Arahkan jendela menuju ikon Dock atau sebaliknya dalam 240 ms. |
| Ganti wallpaper | Setiap lima menit selama tab aktif, tampilkan gambar berikutnya dengan transisi 800 ms setelah gambar siap. Jika gagal dimuat, pertahankan gambar sebelumnya. |

Sediakan tombol jeda dan lanjutkan pergantian wallpaper di layar kunci dan di menu jam pada kedua tampilan. Saat perangkat meminta gerakan dikurangi, mulai dengan wallpaper diam dan hilangkan gerakan pembesaran, perpindahan, serta efek miring potret.

## Usulan rancangan teknis

### Perilaku dan sumber data

**Satu sumber konten.** Buat halaman Astro di `src/pages/mac.astro`. Ambil teks, gambar, urutan bab, dan rincian proyek dari sumber yang sama dengan `/` agar pembaruan cukup dilakukan sekali. Pertahankan alamat lama seperti `/#distribution`. Di `/mac`, pilihan Distribution Partner dari Timeline membuka detailnya di Finder sehingga kedua jendela bisa terbuka tanpa menggandakan isi proyek.

**Satu jendela per aplikasi.** Klik ulang ikon aplikasi untuk menampilkan jendela yang sudah terbuka. Simpan posisi, ukuran, dan urutan jendela selama halaman terbuka. Setiap jendela memiliki area gulir sendiri. Biarkan `reading-position.js` khusus untuk `/` karena menghitung posisi baca dari guliran seluruh halaman.

**Saat jendela menyempit.** Sesuaikan susunan isi dengan lebar masing-masing jendela. Contohnya, Finder beralih dari dua panel ke satu panel saat ruangnya sempit, sekalipun layar komputer masih lebar. Tombol **‹ Projects** membawa pengunjung dari detail ke daftar proyek.

**Saat layar menyempit.** Pertahankan bilah judul dan tombol jendela dalam jangkauan. Jika tampilan beralih ke mode ponsel, tampilkan aplikasi terdepan beserta bab atau proyek yang sedang dibaca. Saat layar melebar kembali, sesuaikan posisi jendela dengan ruang yang tersedia.

### Pilihan library dan struktur komponen

Gunakan Astro dan Tailwind CSS yang sudah terpasang. Pertahankan Three.js untuk potret interaktif. Untuk versi awal, gunakan JavaScript dan CSS bawaan peramban untuk interaksi jendela dan animasi. Dengan begitu, pengunjung tidak perlu mengunduh library tambahan. Perilaku seret, fokus, dan perubahan ukuran perlu diuji secara khusus.

| Lokasi yang diusulkan | Tanggung jawab |
| --- | --- |
| `src/pages/mac.astro` | Menyusun halaman, judul, dan gaya khusus `/mac`. Sediakan tautan ke `/` bila interaksi gagal dimuat. |
| `src/data/portfolio.ts` | Menyimpan data profil, bab, proyek, keahlian, kursus, bahasa, dan kontak yang dipakai kedua halaman. Gunakan penanda proyek yang lama. |
| `src/components/mac/LockScreen.astro` | Menampilkan jam, potret statis, nama, dan tombol masuk. Layar ini hanya pembuka untuk portofolio publik. |
| `src/components/mac/Desktop.astro` | Menyusun wallpaper, bilah menu, ikon, dan Dock dari satu daftar aplikasi untuk kedua tampilan. |
| `src/components/mac/AppWindow.astro` | Menyediakan bingkai jendela, kontrol, dan area baca. Di ponsel, bingkai berubah menjadi layar penuh dengan navigasi kembali. |
| `src/components/mac/apps/` | Menyajikan About, Timeline, Projects, Skills, dan Contact dari data yang sama. |
| `src/scripts/mac.js` | Mengatur aplikasi aktif, urutan jendela, fokus, riwayat ponsel, jam, dan wallpaper. |
| `src/styles/mac.css` | Mengatur warna, ukuran, tata letak, gerakan, dan penyesuaian setiap jendela. Muat hanya di `/mac`. |

**Contoh teknis.** Saat pengunjung memilih Distribution Partner dari Timeline, kirim penanda `distribution` ke Projects. Jika Finder sudah terbuka, tampilkan jendela itu di depan. Jika disembunyikan, pulihkan. Jika belum ada, buka sekali. Sorot proyek yang dipilih dan pindahkan fokus ke judulnya. Di ponsel, tambahkan layar detail ke riwayat agar tombol kembali mengantar pengunjung ke layar asal.

**Batas interaksi.** Gunakan Pointer Events untuk menggeser melalui bilah judul dan mengubah ukuran melalui tepi jendela. Pisahkan area ini dari isi yang bisa digulir, tautan, dan potret interaktif. Sediakan pilihan memindahkan dan mengubah ukuran lewat papan ketik. Kembalikan fokus ke jendela berikutnya atau ikon pembuka saat jendela ditutup.

**Pergantian tata letak.** Pertahankan gaya iPhone pada ponsel saat diputar. Untuk layar lain, uji ambang awal lebar 768 piksel CSS dan gunakan gaya iPhone di bawahnya. Pada tablet, pilih tampilan berdasarkan ruang yang tersedia dan pertahankan ukuran tombol sentuh. Gunakan ukuran wadah tiap jendela untuk menentukan kapan panel samping perlu dilipat.

### Performa dan kondisi gagal

- Prioritaskan wallpaper pertama sesuai ukuran layar dan potret WebP. Unduh gambar berikutnya setelah layar awal siap. Gunakan latar warna solid jika gambar pertama gagal dimuat.
- Gunakan kembali mekanisme pemuatan bertahap di `portrait-preview.js`. Aktifkan Three.js hanya ketika potret About terlihat. Jika efek 3D gagal, tetap tampilkan gambar biasa.
- Perbarui gerakan seret paling banyak sekali per bingkai layar. Hentikan pekerjaan animasi saat tab tersembunyi. Hindari efek buram yang menutupi seluruh layar selama jendela bergerak.
- Bandingkan muatan awal `/` sebelum dan sesudah perubahan. Halaman lama tidak boleh mengunduh wallpaper atau skrip desktop. Di `/mac`, cek bahwa layar kunci bisa digunakan tanpa menunggu semua wallpaper atau efek 3D.
- Bila JavaScript tidak berjalan, pengunjung tetap bisa memilih tautan biasa ke portofolio di `/`. Jika aplikasi email tidak tersedia, alamat kontak tetap dapat disalin.

## Tahapan pengerjaan

Urutan ini menguji alur utama sedini mungkin. Lanjutkan ke tahap berikut setelah hasil pada kolom terakhir terpenuhi.

| Tahap | Pekerjaan | Bukti keberhasilan |
| --- | --- | --- |
| 1. Catat kondisi awal | Jalankan versi saat ini. Catat konten, tampilan komputer dan ponsel, tujuan tautan, serta ukuran unduhan awal. | Ada pembanding untuk `/`, sembilan bab, sepuluh proyek, dan tautan langsung seperti `/#distribution`. |
| 2. Uji alur pertama | Pisahkan data profil bersama. Buat `/mac` dengan satu wallpaper, jam, layar kunci, dan About. | Pengunjung masuk, membuka Notes, membaca profil dan kembali ke layar utama di kedua perangkat. Tampilan lama tetap sama. |
| 3. Uji dua aplikasi | Tambahkan Projects beserta seluruh data proyek. Hubungkan **View projects** dari About. Buat kontrol jendela di komputer serta riwayat navigasi di ponsel. | Notes dan Finder dapat berdampingan. Distribution Partner bisa dipulihkan dari Dock. Pada HP, tombol kembali memulihkan posisi daftar. |
| 4. Lengkapi konten | Hubungkan sembilan bab Timeline, lima pintasan, Skills beserta kursus dan bahasa, serta Contact. | Seluruh baris pemetaan bisa ditelusuri. Proyek yang dibuka dari Timeline menggunakan Finder yang sama. |
| 5. Sempurnakan tampilan | Tambahkan wallpaper lain, transisi, ikon, indikator Dock, ukuran responsif, dan pengaturan pengurangan gerakan. | Label terbaca di setiap wallpaper. Tampilan tetap bisa digunakan saat gambar gagal atau layar berubah ukuran. |
| 6. Periksa kedua halaman | Jalankan `npm run build` lalu `npm run preview`. Jalankan daftar uji di bawah pada hasil produksi. | Kedua alamat dapat dibuka langsung dan dimuat ulang. Catat perangkat yang benar-benar diuji serta masalah yang tersisa. |

## Checklist pengujian

Ukuran di bawah adalah sasaran pengujian. Kotak baru dicentang setelah pelaksanaan.

### Isi dan halaman utama

- [ ] Bandingkan `/` dengan tangkapan awal. Uji navigasi atas, gulir, indikator kemajuan, tombol kembali ke atas, dan tautan `/#distribution`.
- [ ] Cocokkan teks, potret, jabatan, lokasi, lima pintasan, sembilan bab, sepuluh proyek, dan empat langkah Distribution Partner.
- [ ] Periksa empat kelompok keahlian, kursus, bahasa Indonesia dan Inggris, serta alamat dan tujuan tautan email.
- [ ] Pastikan setiap ikon punya tujuan, tiap penanda halaman unik, dan tautan di `/mac` tidak membawa pengguna keluar secara tidak sengaja.

### Komputer dan papan ketik

- [ ] Uji Safari dan Chrome pada 1280 × 800 dan 1440 × 900. Masuk lewat klik dan tombol Enter. Pastikan jendela di belakang layar kunci tidak menerima fokus.
- [ ] Geser Notes dan Finder, ubah ukuran dari tepi dan sudut, lalu pindahkan fokus bergantian. Pastikan bilah judul tetap bisa dijangkau.
- [ ] Kecilkan Finder saat membaca detail, pulihkan dari Dock, perbesar, kembalikan ukurannya, lalu tutup. Notes tetap terbuka dan tidak muncul jendela ganda.
- [ ] Uji Tab, Shift+Tab, Enter, dan kontrol jendela tanpa tetikus. Fokus selalu terlihat dan melewati jendela tersembunyi.

### Ponsel dan perubahan ukuran

- [ ] Uji Safari di iPhone dan Chrome di Android bila perangkat tersedia. Cek lebar 320, 390, dan 430 piksel CSS, posisi tegak dan mendatar, serta tablet di sekitar ambang 768 piksel.
- [ ] Ikuti **About → View projects → Distribution Partner → ‹ Projects → Home**. Ulangi dengan tombol kembali peramban. Pastikan daftar kembali ke posisi sebelumnya.
- [ ] Usap vertikal di area potret. Pastikan profil masih bisa digulir. Periksa tombol atas dan Dock tidak tertutup bagian layar atau bilah peramban.
- [ ] Persempit Finder lalu ubah lebar layar melewati ambang tata letak. Bab atau proyek aktif tetap tersedia dan teks tidak memerlukan gulir horizontal.

### Kecepatan dan ketahanan

- [ ] Uji pergantian menit, pergantian wallpaper, jeda, kembali dari tab tersembunyi, dan pengurangan gerakan. Pastikan tidak ada kedipan atau pergeseran teks.
- [ ] Simulasikan koneksi lambat, wallpaper gagal, efek 3D tidak tersedia, dan JavaScript nonaktif. Periksa jalur cadangan masing-masing.
- [ ] Periksa hasil build, pesan kesalahan peramban, dan daftar unduhan kedua halaman. Bedakan pengujian pada perangkat asli dari simulasi ukuran layar.

## Catatan implementasi

Halaman `/mac` tersedia di `src/pages/mac.astro`. Halaman ini berbagi komponen profil, perjalanan, keahlian, dan kontak dengan `/`. Detail proyek dipindahkan dari tampilan Timeline ke Finder saat `/mac` dibuka. Pendekatan ini menjaga satu sumber isi tanpa memindahkan data ke berkas baru atau mengubah komponen yang sudah dipakai `/`.

Bilah menu, Dock, layar kunci, dan bingkai jendela memakai satu halaman Astro agar markup yang sama bisa tampil sebagai desktop atau layar HP. Perilakunya ada di `src/scripts/mac.js` dan tampilannya di `src/styles/mac.css`. Library proyek tetap sama.

Wallpaper di `public/wallpapers/` dibuat dengan ImageGen bawaan. Arah visualnya menggunakan punggung gunung vulkanik Jawa Barat dari titik pandang tinggi, hutan berkabut berlapis, serta langit lapang untuk jam. Tiga variasinya adalah pagi dengan cahaya pucat, senja berwarna jingga dan ungu, dan malam dengan langit biru tua. Masing-masing tersedia sebagai WebP lebar dan tegak.

Build produksi menghasilkan `/` dan `/mac`. HTML dan semua aset halaman `/` dibandingkan byte demi byte dengan build sebelum perubahan dan hasilnya sama. Pengujian peramban menggunakan Chrome dan WebKit, dengan ukuran ponsel disimulasikan. Jam, rotasi dan jeda wallpaper, wallpaper gagal, pergantian tata letak, pengaturan ukuran lewat papan ketik, serta jalur cadangan tanpa JavaScript juga diperiksa. Pengujian pada iPhone atau Android fisik masih terbuka.
