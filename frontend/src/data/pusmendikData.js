/**
 * Data Materi Belajar MyAkademika
 * 
 * Terdiri dari:
 * a. Matematika (12 Materi):
 *    1. Operasi Hitung
 *    2. Pengukuran
 *    3. Perbandingan dan Skala
 *    4. KPK dan FPB
 *    5. Bilangan Pangkat
 *    6. Jarak, Waktu, dan kecepatan
 *    7. Bangun datar
 *    8. Bangun ruang
 *    9. Memahami Kartesius
 *    10. Pengelolaan Data
 *    11. Besar Sudut
 *    12. Penaksiran Ukuran
 * 
 * b. Bahasa Indonesia (21 Materi):
 *    1. Penulisan Huruf Kapital
 *    2. Penulisan Kata Depan: dari, di, ke
 *    3. Pemakaian Tanda Baca
 *    4. Kata Berimbuhan
 *    5. Frasa (Kelompok Kata)
 *    6. Makna Kata
 *    7. Ungkapan
 *    8. Sinonim dan Antonim
 *    9. Kata dalam Bahasa Indonesia
 *    10. Kalimat
 *    11. Menyimak
 *    12. Menulis
 *    13. Puisi
 *    14. Prosa
 *    15. Kosakata
 *    16. Menyusun Kembali Informasi dari Teks
 *    17. Informasi Tersurat
 *    18. Menarik Kesimpulan
 *    19. Relevansi Peristiwa dalam teks
 *    20. Kesesuaian Antarunsur dalam teks
 *    21. Respons Emosional Terhadap Unsur Teks Fiksi
 */

export const PUSMENDIK_MATERI = {
  matematika: {
    title: 'Matematika',
    icon: 'Calculator',
    deskripsi: '12 topik Matematika: bilangan, operasi hitung, pengukuran, geometri, dan pengolahan data.',
    elemen: [
      {
        id: 'mtk_bilangan_operasi',
        namaElemen: '1. Bilangan, Pengukuran & Operasi Hitung',
        deskripsi: 'Keterampilan dasar perhitungan numerasi, konversi pengukuran, perbandingan, faktor, kelipatan, dan pangkat.',
        bab: [
          {
            id: 'mtk_1',
            no: 1,
            judul: 'Operasi Hitung',
            ringkasan: '<b>Operasi hitung campuran bilangan cacah, bulat negatif/positif, pecahan, desimal, persen & diskon, serta aturan KABATAKU.</b>',
            tujuan: 'Murid mampu <b>menghitung operasi hitung campuran</b> bilangan cacah, bilangan bulat negatif, berbagai bentuk pecahan, desimal, persen, dan soal diskon secara tepat.',
            konsepKunci: '<b>Urutan Prioritas KABATAKU:</b>\n<ol class="ms-word-ol"><li>Tanda Kurung " ( ) "</li><li>Perkalian (×) & Pembagian (÷)</li><li>Penjumlahan (+) & Pengurangan (-)</li></ol>\n<i>Operasi setingkat dikerjakan urut dari sebelah kiri ke kanan.</i>\n\n<b>Aturan Cepat Bilangan Bulat, Pecahan & Diskon:</b>\n<ul class="ms-word-ul"><li><b>Bilangan Negatif:</b> Makin ke kiri nilainya makin kecil ($-10 < -5 < 0 < 2$). Tanda sama dikali/dibagi = $(+)$, tanda beda = $(-)$.</li><li><b>Persen & Pecahan:</b> Persen (%) = per seratus ($\\frac{n}{100}$). Pembagian pecahan: ubah $\\div$ jadi $\\times$ lalu balik pecahan kedua.</li><li><b>Diskon:</b> Besar Diskon = $\\%\\text{Diskon} \\times \\text{Harga Awal}$ | Harga Bayar = $\\text{Harga Awal} - \\text{Diskon}$.</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Aturan Tingkatan Operasi Hitung',
                konten: 'Jika terdapat tanda kurung, kerjakan operasi di dalamnya terlebih dahulu.\n<b>Urutan Pengerjaan:</b>\n<ol class="ms-word-ol"><li>Tanda Kurung " ( ) "</li><li>Kali (×) & Bagi (÷)</li><li>Tambah (+) & Kurang (-)</li></ol>\nPerkalian dan pembagian <b>WAJIB</b> dikerjakan sebelum penjumlahan dan pengurangan. Jika setingkat (× dengan ÷, atau + dengan -), kerjakan urut dari kiri ke kanan.',
                rumus: '(Kurung)  →  Kali (×) & Bagi (÷)  →  Tambah (+) & Kurang (-)',
                contoh: '• 25 + 15 × 4 - 20 ÷ 5 = 25 + 60 - 4 = 81\n• 500 + 200 ÷ 10 × 5 = 500 + (20 × 5) = 500 + 100 = 600'
              },
              {
                subjudul: 'Sifat-Sifat Operasi Hitung',
                konten: '<b>Komutatif (pertukaran):</b>\n<ul class="ms-word-ul"><li>$a + b = b + a$</li><li>$a \\times b = b \\times a$ (tidak berlaku pada pengurangan & pembagian)</li></ul>\n<b>Asosiatif (pengelompokan):</b>\n<ul class="ms-word-ul"><li>$(a + b) + c = a + (b + c)$</li><li>$(a \\times b) \\times c = a \\times (b \\times c)$</li></ul>\n<b>Distributif (penyebaran):</b>\n<ul class="ms-word-ul"><li>$a \\times (b + c) = (a \\times b) + (a \\times c)$</li><li>$a \\times (b - c) = (a \\times b) - (a \\times c)$</li></ul>\n💡 <b>Trik Hitung Cepat:</b> Karena $25 = \\frac{100}{4}$, menghitung $48 \\times 25$ dapat diubah menjadi $48 \\times 100 \\div 4 = 4.800 \\div 4 = 1.200$.',
                contoh: '• $12 \\times (10 + 5) = (12 \\times 10) + (12 \\times 5) = 120 + 60 = 180$\n• Distributif pecahan: $12 \\times (\\frac{1}{2} + \\frac{1}{4}) = (12 \\times \\frac{1}{2}) + (12 \\times \\frac{1}{4}) = 6 + 3 = 9$'
              },
              {
                subjudul: 'Bilangan Bulat Negatif, Garis Bilangan & Selisih Suhu',
                konten: 'Bilangan bulat terdiri atas bilangan negatif (... -3, -2, -1), nol (0), dan bilangan positif (1, 2, 3 ...).\n<b>Aturan Dasar Bilangan Bulat:</b>\n<ul class="ms-word-ul"><li><b>Garis Bilangan:</b> Makin ke kanan nilainya makin besar, makin ke kiri makin kecil ($-10 < -5 < 0 < 2 < 8$).</li><li><b>Pengurangan Bilangan Bulat:</b> Pengurangan adalah penjumlahan dengan lawan pengurangnya ($a - b = a + (-b)$). Jika minus bertemu minus berubah menjadi tambah: $a - (-b) = a + b$.</li><li><b>Perkalian & Pembagian Tanda:</b> Tanda <b>SAMA</b> hasilnya <b>POSITIF</b> ($(+) \\times (+) = (+)$ dan $(-) \\times (-) = (+)$); tanda <b>BEDA</b> hasilnya <b>NEGATIF</b> ($(+) \\times (-) = (-)$ dan $(+) \\div (-) = (-)$).</li></ul>\n📌 <b>PENTING (Selisih Suhu):</b> Selisih = Suhu Tertinggi $-$ Suhu Terendah. Jangan lupakan tanda negatifnya!',
                rumus: '$a - (-b) = a + b$   |   $(-) \\times (-) = (+)$   |   $(+) \\div (-) = (-)$',
                contoh: '• $-5 + (-3) = -8$ | $10 - (-4) = 10 + 4 = 14$\n• $-8 \\times (-2) = 16$ | $20 \\div (-4) = -5$\n• Selisih suhu ruangan $28^\\circ\\text{C}$ dan kulkas $-4^\\circ\\text{C}$ = $28 - (-4) = 28 + 4 = 32^\\circ\\text{C}$.\n• Es krim bersuhu $-4^\\circ\\text{C}$ naik $2^\\circ\\text{C}$ tiap 3 menit. Setelah 9 menit ($3\\times$ naik $= +6^\\circ\\text{C}$), suhunya menjadi $-4 + 6 = 2^\\circ\\text{C}$.'
              },
              {
                subjudul: 'Pecahan Senilai, Penyederhanaan & Membandingkan Pecahan',
                konten: '<b>Cara Mengolah & Membandingkan Pecahan:</b>\n<ul class="ms-word-ul"><li><b>Pecahan Senilai:</b> Kalikan atau bagi pembilang dan penyebut dengan angka yang SAMA (bukan 0). Untuk menyederhanakan sampai paling kecil, bagi keduanya dengan FPB-nya.</li><li><b>Penyebut Sama:</b> Langsung bandingkan pembilangnya ($\\frac{2}{5} < \\frac{4}{5}$).</li><li><b>Pembilang Sama:</b> Penyebut yang <b>LEBIH KECIL</b> nilainya justru <b>LEBIH BESAR</b> ($\\frac{1}{3} > \\frac{1}{4}$).</li><li><b>Penyebut Berbeda:</b> Samakan penyebut dengan KPK atau gunakan <b>perkalian silang</b> ($\\frac{a}{b}$ vs $\\frac{c}{d} \\to$ bandingkan $a \\times d$ dengan $b \\times c$).</li></ul>\n💡 <b>Trik Cepat Pecahan Mendekati 1:</b> Untuk membandingkan $\\frac{4}{5}, \\frac{7}{8}, \\frac{12}{13}$, lihat "sisa kurangnya ke 1" ($\\frac{1}{5}, \\frac{1}{8}, \\frac{1}{13}$). Makin kecil sisanya, makin besar nilai pecahannya ($\\frac{12}{13}$ paling besar)!',
                rumus: 'Senilai: $\\frac{a}{b} = \\frac{a \\times k}{b \\times k} = \\frac{a \\div k}{b \\div k}$   |   Silang: $\\frac{a}{b} > \\frac{c}{d} \\iff a \\times d > b \\times c$',
                contoh: '• Menyederhanakan: $\\frac{8}{12} = \\frac{8 \\div 4}{12 \\div 4} = \\frac{2}{3}$.\n• Mengurutkan $\\frac{1}{2}, \\frac{3}{4}, \\frac{5}{8}$: samakan penyebut ke 8 menjadi $\\frac{4}{8}, \\frac{6}{8}, \\frac{5}{8}$. Urutan terkecil: $\\frac{1}{2}, \\frac{5}{8}, \\frac{3}{4}$.\n• Mencari pecahan di antara $\\frac{1}{3}$ dan $\\frac{1}{2}$: ubah ke penyebut 12 $\\to \\frac{4}{12}$ dan $\\frac{6}{12}$, di tengahnya ada $\\frac{5}{12}$.'
              },
              {
                subjudul: 'Mengubah Pecahan, Desimal & Persen serta Diskon',
                konten: '<b>Aturan Mengubah Bentuk Bilangan:</b>\n<ul class="ms-word-ul"><li><b>Pecahan ➔ Desimal:</b> Bagi pembilang dengan penyebut ($\\frac{3}{4} = 3 \\div 4 = 0{,}75$), atau ubah penyebut jadi 10, 100, atau 1.000.</li><li><b>Desimal ➔ Pecahan:</b> 1 angka di belakang koma = per 10 ($0{,}8 = \\frac{8}{10} = \\frac{4}{5}$); 2 angka di belakang koma = per 100 ($0{,}45 = \\frac{45}{100} = \\frac{9}{20}$).</li><li><b>Pecahan / Desimal ➔ Persen:</b> Kalikan $100\\%$ ($\\frac{1}{4} \\times 100\\% = 25\\%$; $0{,}7 \\times 100\\% = 70\\%$). Persen ➔ Pecahan: tulis per 100 lalu sederhanakan ($60\\% = \\frac{60}{100} = \\frac{3}{5}$).</li><li><b>Mengurutkan Bentuk Campuran:</b> Ubah semua bilangan ke satu bentuk yang sama (paling mudah ke <b>desimal</b> atau <b>persen</b>).</li><li><b>Diskon (Potongan Harga):</b> Diskon $20\\%$ berarti dipotong $\\frac{20}{100}$ dan pembeli membayar sisanya yaitu $100\\% - 20\\% = 80\\%$ ($\\frac{4}{5}$ harga awal).</li></ul>',
                rumus: 'Diskon = $\\%\\text{Diskon} \\times \\text{Harga Awal}$   |   Harga Bayar = $\\text{Harga Awal} - \\text{Diskon}$',
                contoh: '• Urutkan $0{,}65$; $70\\%$; $\\frac{3}{4}$ dari terbesar: ubah ke desimal $\\to 0{,}65$; $0{,}70$; $0{,}75$. Urutan: $\\frac{3}{4}$, $70\\%$, $0{,}65$.\n• Sepatu Rp200.000 diskon $20\\%$: Diskon = $\\frac{20}{100} \\times 200.000 = \\text{Rp}40.000$. Harga bayar = $200.000 - 40.000 = \\text{Rp}160.000$.'
              },
              {
                subjudul: 'Operasi Hitung Pecahan & Desimal (+, -, ×, ÷)',
                konten: '<b>Langkah Menghitung Pecahan & Desimal:</b>\n<ul class="ms-word-ul"><li><b>Penjumlahan & Pengurangan Pecahan:</b> Wajib samakan penyebutnya dulu memakai KPK, lalu jumlahkan/kurangkan pembilangnya.</li><li><b>Perkalian Pecahan:</b> Langsung kalikan pembilang $\\times$ pembilang dan penyebut $\\times$ penyebut ($\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$). Ubah pecahan campuran ke pecahan biasa dulu ($1\\frac{1}{4} = \\frac{5}{4}$).</li><li><b>Pembagian Pecahan:</b> Ubah tanda bagi ($\\div$) menjadi kali ($\\times$), lalu <b>balik pecahan kedua</b> ($\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$).</li><li><b>Tambah & Kurang Desimal:</b> Susun ke bawah dengan <b>tanda koma wajib lurus sejajar</b>.</li></ul>\n📌 <b>PENTING (Bagian Sisa):</b> Satu kesatuan utuh bernilai $1$ (misal $\\frac{4}{4}$ atau $100\\%$). Jika $\\frac{1}{4}$ sudah dipakai, sisanya adalah $1 - \\frac{1}{4} = \\frac{3}{4}$.',
                rumus: '$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$   |   $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$',
                contoh: '• Pengurangan beda penyebut: $\\frac{3}{4} - \\frac{1}{6} = \\frac{9}{12} - \\frac{2}{12} = \\frac{7}{12}$.\n• Perkalian pecahan dengan bilangan asli: $\\frac{1}{4} \\times 5 = \\frac{5}{4} = 1\\frac{1}{4}$.\n• Pembagian pecahan: $\\frac{3}{4} \\div \\frac{1}{2} = \\frac{3}{4} \\times \\frac{2}{1} = \\frac{6}{4} = 1\\frac{1}{2}$.\n• Bagian dari sisa: Belanja tas $\\frac{1}{4}$ uang (sisa $\\frac{3}{4}$), lalu beli sepatu $\\frac{2}{3}$ dari sisa $= \\frac{2}{3} \\times \\frac{3}{4} = \\frac{1}{2}$ uang awal.'
              }
            ],
            contohSoal: {
              soal: 'Hasil dari 150 - 50 : 5 + 25 x 4 adalah...',
              penjelasan: 'Kerjakan pembagian dan perkalian lebih dulu: 50 : 5 = 10, dan 25 x 4 = 100.\nSehingga: 150 - 10 + 100 = 140 + 100 = 240.'
            },
            tipsJuara: 'Beri tanda kurung pada perkalian atau pembagian terlebih dahulu agar tidak terkecoh! Untuk membandingkan pecahan, desimal, dan persen, samakan dulu ke bentuk desimal atau persen.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Hasil dari 40 + 20 × 3 - 50 adalah...',
                pilihan: ['130', '50', '180', '70'],
                jawabanBenar: 1,
                hint: 'Dahulukan perkalian 20 × 3 = 60, lalu 40 + 60 - 50.'
              },
              {
                id: 2,
                pertanyaan: 'Bentuk distributif dari 8 × (15 + 5) adalah...',
                pilihan: ['(8 + 15) × (8 + 5)', '(8 × 15) + (8 × 5)', '(8 × 15) × 5', '8 × 15 + 5'],
                jawabanBenar: 1,
                hint: 'Sifat distributif menyebarkan faktor pengali 8 ke masing-masing suku di dalam kurung.'
              },
              {
                id: 3,
                pertanyaan: 'Sebuah toko memiliki 12 kotak pensil. Setiap kotak berisi 10 pensil. Jika 40 pensil terjual, berapa sisa pensil?',
                pilihan: ['60', '80', '120', '160'],
                jawabanBenar: 1,
                hint: 'Hitung total awal (12 × 10 = 120), lalu kurangkan dengan yang terjual (120 - 40).'
              }
            ]
          },
          {
            id: 'mtk_5',
            no: 2,
            judul: 'Pengukuran',
            ringkasan: 'Konversi satuan massa/berat (kg-mg, ton, kuintal), satuan volume/liter (kL-mL, dm³, cc), satuan luas (km²-mm², ha, are), kuantitas (lusin, gros, kodi, rim), waktu & kalender, serta skala suhu (°C, °R, °F).',
            tujuan: 'Murid mampu mengonversi satuan ukuran baku (berat, volume/liter, luas, kuantitas, waktu, kalender, dan suhu) dalam kehidupan sehari-hari.',
            konsepKunci: '<b>Aturan Tangga Satuan (Panjang, Berat & Liter):</b>\n<ul class="ms-word-ul"><li><b>Turun 1 tangga:</b> dikali 10 (<b>geser koma 1 langkah ke kanan</b>).</li><li><b>Naik 1 tangga:</b> dibagi 10 (<b>geser koma 1 langkah ke kiri</b>).</li></ul>\n<b>Hubungan Tangga Satuan Luas & Volume:</b>\n<ul class="ms-word-ul"><li>Turun 1 tingkat luas ($\\text{m}^2$): $\\times 100$ | $1\\text{ ha} = 1\\text{ hm}^2 = 10.000\\text{ m}^2$ | $1\\text{ are} = 100\\text{ m}^2$</li><li>Turun 1 tingkat volume kubik ($\\text{m}^3$): $\\times 1.000$</li><li>$1\\text{ kL} = 1\\text{ m}^3 = 1.000\\text{ L}$ | $1\\text{ liter} = 1\\text{ dm}^3 = 1.000\\text{ mL}$ | $1\\text{ mL} = 1\\text{ cm}^3\\text{ (cc)}$</li></ul>\n<b>Satuan Waktu Kalender & Suhu:</b>\n<ul class="ms-word-ul"><li>1 lustrum = 5 tahun | 1 windu = 8 tahun | 1 dasawarsa = 10 tahun | 1 abad = 100 tahun</li><li>Konversi Suhu: $F = (\\frac{9}{5} \\times C) + 32$ | $R = \\frac{4}{5} \\times C$</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Tangga Satuan Massa / Berat (kg sampai mg)',
                tipe: 'tangga_berat',
                konten: '<b>Hafalkan konversi satuan berat dan aturan tangga (geser koma) berikut!</b>\n<b>Urutan Tangga Berat:</b> kg ➔ hg (ons) ➔ dag ➔ g ➔ dg ➔ cg ➔ mg\n<ul class="ms-word-ul"><li>Setiap <b>TURUN 1 tangga</b> dikali 10 (<b>geser koma 1 langkah ke kanan</b>).</li><li>Setiap <b>NAIK 1 tangga</b> dibagi 10 (<b>geser koma 1 langkah ke kiri</b>).</li></ul>\n<b>Konversi Satuan Berat Populer:</b>\n<ul class="ms-word-ul"><li>1 ton = 1.000 kg (1 ton = 10 kuintal)</li><li>1 kuintal = 100 kg</li><li>1 kg = 10 ons (hg) = 1.000 g</li><li>1 ons (hg) = 100 g</li></ul>\n📌 <b>Hati-hati Bilangan Desimal:</b> Jangan asal menambah nol! Misalnya $2{,}5\\text{ kg}$ ke gram (turun 3 tangga): geser koma 3 langkah ke kanan menjadi $2.500\\text{ g}$ (bukan $2{,}5000$).',
                rumus: 'Turun n tangga = × 10ⁿ (geser koma n langkah kanan)  |  Naik n tangga = ÷ 10ⁿ (geser koma n langkah kiri)',
                contoh: '• kg ➔ g (turun 3 tangga): 2,5 kg = 2,5 × 1.000 = 2.500 g.\n• g ➔ kg (naik 3 tangga): 1.500 g = 1.500 ÷ 1.000 = 1,5 kg.\n• kg ➔ ons/hg: 4,5 kg = 45 ons | 15 ons = 1.500 g.\n• ton & kuintal ke kg: 2,5 ton = 2.500 kg | 4 kuintal = 400 kg.'
              },
              {
                subjudul: 'Tangga Satuan Volume / Liter (kL sampai mL)',
                tipe: 'tangga_liter',
                konten: '<b>Hafalkan konversi satuan volume/liter berikut!</b>\n<b>Urutan Tangga Liter:</b> kL ➔ hL ➔ daL ➔ L ➔ dL ➔ cL ➔ mL\n<ul class="ms-word-ul"><li>Setiap <b>TURUN 1 tangga</b> dikali 10 (<b>geser koma 1 langkah ke kanan</b>).</li><li>Setiap <b>NAIK 1 tangga</b> dibagi 10 (<b>geser koma 1 langkah ke kiri</b>).</li></ul>\n<b>Konversi Satuan Volume (Jembatan Liter & Kubik):</b>\n<ul class="ms-word-ul"><li>1 kL = 1 $\\text{m}^3$ = 1.000 liter</li><li>1 liter = 1 $\\text{dm}^3$ = 1.000 mL</li><li>1 mL = 1 $\\text{cm}^3$ (cc)</li></ul>\n📌 <b>PENTING:</b> Pada tangga liter ($\\text{kL} \\to \\text{mL}$) turun 1 tingkat dikali <b>10</b>, sedangkan pada tangga kubik ($\\text{m}^3 \\to \\text{dm}^3 \\to \\text{cm}^3$) turun 1 tingkat dikali <b>1.000</b>!',
                rumus: '1 kL = 1 m³ = 1.000 L   |   1 L = 1 dm³ = 1.000 mL   |   1 mL = 1 cm³ = 1 cc',
                contoh: '• L ➔ mL (turun 3 tangga): 2,5 L = 2.500 mL | 1,5 L - 250 mL = 1.500 - 250 = 1.250 mL.\n• mL ➔ L (naik 3 tangga): 750 mL = 0,75 L.\n• hL ➔ L (turun 2 tangga): 2 hL = 200 L | 1 kL = 1.000 L.'
              },
              {
                subjudul: 'Satuan Kuantitas Populer',
                konten: '<b>Hafalkan kesetaraan jumlah satuan kuantitas berikut!</b>\n<b>Satuan Kuantitas (Jumlah):</b>\n<ul class="ms-word-ul"><li><b>1 lusin</b> = 12 buah</li><li><b>1 gros</b> = 144 buah (12 lusin)</li><li><b>1 kodi</b> = 20 lembar / potong</li><li><b>1 rim</b> = 500 lembar</li></ul>',
                rumus: '1 lusin = 12  |  1 gros = 144  |  1 kodi = 20  |  1 rim = 500',
                contoh: '• 3 gros kancing = 3 × 144 = 432 buah.\n• 2 kodi kain + 1 lusin sapu tangan = (2 × 20) + 12 = 52 potong.'
              },
              {
                subjudul: 'Satuan Luas (km² sampai mm², Hektare & Are)',
                konten: '<b>Urutan Satuan Persegi:</b> $\\text{km}^2 \\to \\text{hm}^2 \\to \\text{dam}^2 \\to \\text{m}^2 \\to \\text{dm}^2 \\to \\text{cm}^2 \\to \\text{mm}^2$\n<ul class="ms-word-ul"><li>Setiap <b>TURUN 1 tingkat</b> luas dikali <b>100</b> (geser koma 2 langkah ke kanan).</li><li>Setiap <b>NAIK 1 tingkat</b> luas dibagi <b>100</b> (geser koma 2 langkah ke kiri).</li><li><b>1 hektare (ha)</b> = $1\\text{ hm}^2 = 10.000\\text{ m}^2 = 100\\text{ are}$.</li><li><b>1 are (a)</b> = $1\\text{ dam}^2 = 100\\text{ m}^2$ | <b>1 ca (sentiare)</b> = $1\\text{ m}^2$.</li></ul>',
                rumus: 'Turun 1 tingkat luas = × 100  |  Naik 1 tingkat luas = ÷ 100  |  1 ha = 10.000 m²',
                contoh: '• $2{,}5\\text{ ha} = 2{,}5 \\times 10.000 = 25.000\\text{ m}^2$.\n• $3\\text{ m}^2 = 3 \\times 10.000 = 30.000\\text{ cm}^2$ (turun 2 tingkat).'
              },
              {
                subjudul: 'Satuan Waktu (Jam, Menit, Detik & Kalender)',
                konten: '<b>Konversi Waktu Harian:</b>\n<ul class="ms-word-ul"><li>1 jam = 60 menit | 1 menit = 60 detik | 1 jam = 3.600 detik</li><li>1 hari = 24 jam | 1 pekan / minggu = 7 hari</li></ul>\n<b>Konversi Waktu Kalender (Tahun):</b>\n<ul class="ms-word-ul"><li>1 tahun = 12 bulan = 52 minggu = 365 hari | 1 semester = 6 bulan | 1 caturwulan = 4 bulan</li><li><b>1 lustrum</b> = 5 tahun | <b>1 windu</b> = 8 tahun</li><li><b>1 dasawarsa (dekade)</b> = 10 tahun | <b>1 abad</b> = 100 tahun | <b>1 milenium</b> = 1.000 tahun</li></ul>\n📌 <b>Durasi Efektif:</b> Jika ada waktu istirahat, maka <b>Waktu Efektif = Durasi Total − Waktu Istirahat</b>.',
                rumus: 'Jam ➔ Menit (× 60) | Jam ➔ Detik (× 3.600) | 1 Lustrum = 5 th | 1 Windu = 8 th | 1 Dasawarsa = 10 th | 1 Abad = 100 th',
                contoh: '• 3 jam 15 menit = $(3 \\times 60) + 15 = 195\\text{ menit}$ | 2 jam = $2 \\times 3.600 = 7.200\\text{ detik}$.\n• 200 menit = 3 jam 20 menit.\n• 1 abad + 2 windu = $100 + 16 = 116\\text{ tahun}$.'
              },
              {
                subjudul: 'Konversi Skala Suhu (°C, °R, °F)',
                konten: 'Termometer memiliki tiga skala utama: Celcius ($^\\circ\\text{C}$), Reamur ($^\\circ\\text{R}$), dan Fahrenheit ($^\\circ\\text{F}$) dengan perbandingan tetap $C : R : (F - 32) = 5 : 4 : 9$.\n<ul class="ms-word-ul"><li><b>Celcius ke Fahrenheit:</b> $F = (\\frac{9}{5} \\times C) + 32$ (kalikan dulu baru tambah 32!).</li><li><b>Fahrenheit ke Celcius:</b> $C = \\frac{5}{9} \\times (F - 32)$ (kurangi 32 dulu baru kali $\\frac{5}{9}$!).</li><li><b>Celcius ke Reamur:</b> $R = \\frac{4}{5} \\times C$ | <b>Reamur ke Celcius:</b> $C = \\frac{5}{4} \\times R$.</li></ul>',
                rumus: '$F = (\\frac{9}{5} \\times C) + 32$   |   $C = \\frac{5}{9} \\times (F - 32)$   |   $R = \\frac{4}{5} \\times C$',
                contoh: '• Ubah $25^\\circ\\text{C}$ ke Fahrenheit: $F = (\\frac{9}{5} \\times 25) + 32 = 45 + 32 = 77^\\circ\\text{F}$.\n• Ubah $40^\\circ\\text{C}$ ke Reamur: $R = \\frac{4}{5} \\times 40 = 32^\\circ\\text{R}$.'
              }
            ],
            contohSoal: {
              soal: 'Ibu membeli 2 kg tepung terigu, 500 gram gula pasir, dan 15 ons beras. Berapa gram berat total belanjaan Ibu?',
              penjelasan: '2 kg = 2.000 g\n500 g = 500 g\n15 ons = 1.500 g\nTotal = 2.000 + 500 + 1.500 = 4.000 gram.'
            },
            tipsJuara: 'Samakan semua satuan ke satuan yang ditanyakan pada pilihan ganda sebelum melakukan penjumlahan! Gunakan aturan geser koma agar tidak keliru pada angka desimal.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: '2,5 ton + 4 kuintal = ... kg.',
                pilihan: ['2.700 kg', '2.900 kg', '3.100 kg', '3.400 kg'],
                jawabanBenar: 1,
                hint: '2,5 ton = 2.500 kg; 4 kuintal = 400 kg'
              },
              {
                id: 2,
                pertanyaan: 'Paman membeli 3 gros kancing baju. Jumlah kancing baju Paman adalah...',
                pilihan: ['36 buah', '360 buah', '432 buah', '600 buah'],
                jawabanBenar: 2,
                hint: '1 gros = 144 buah'
              },
              {
                id: 3,
                pertanyaan: '3 jam 15 menit sama dengan berapa menit?',
                pilihan: ['180 menit', '195 menit', '205 menit', '215 menit'],
                jawabanBenar: 1,
                hint: '3 jam = 3 × 60 = 180 menit'
              }
            ]
          },
          {
            id: 'mtk_2',
            no: 3,
            judul: 'Perbandingan dan Skala',
            ringkasan: 'Konsep perbandingan senilai (kelipatan & model rasio), perbandingan berbalik nilai, serta rumus skala peta/denah terhadap jarak sebenarnya.',
            tujuan: 'Murid mampu <b>menghitung perbandingan senilai (kelipatan & rasio), perbandingan berbalik nilai, dan menghitung jarak peta/denah, skala, serta jarak sebenarnya.</b>',
            konsepKunci: '<b>Rumus Skala Pokok:</b>\n<ul class="ms-word-ul"><li><b>Skala =</b> JP : JS</li><li><b>Jarak Sebenarnya (JS) =</b> JP ÷ Skala</li><li><b>Jarak Peta (JP) =</b> JS × Skala</li></ul>\n<b>Aturan Tangga Satuan Panjang (Peta & Denah):</b>\n<ul class="ms-word-ul"><li><b>Turun 1 tangga:</b> dikali 10 (<b>geser koma 1 langkah ke kanan</b>).</li><li><b>Naik 1 tangga:</b> dibagi 10 (<b>geser koma 1 langkah ke kiri</b>).</li><li><b>Peta (km ⇄ cm, 5 tangga):</b> $1\\text{ km} = 100.000\\text{ cm}$ (geser koma 5 langkah).</li><li><b>Denah (m ⇄ cm, 2 tangga):</b> $1\\text{ m} = 100\\text{ cm}$ (geser koma 2 langkah).</li></ul>\n<b>Jenis Perbandingan:</b>\n<ul class="ms-word-ul"><li><b>Senilai:</b> Kelipatan sebanding (A naik ➔ B naik) & Model Rasio $A : B$ (angka rasio besar ➔ nilai asli besar).</li><li><b>Berbalik Nilai:</b> A naik ➔ B justru turun (hasil kali $A \\times B$ tetap).</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Rumus Segitiga Skala',
                konten: '<b>Tiga Variabel Skala Peta / Denah:</b>\n<ul class="ms-word-ul"><li><b>Skala</b> = $\\frac{\\text{JP}}{\\text{JS}}$</li><li><b>Jarak Sebenarnya (JS)</b> = $\\text{JP} \\div \\text{Skala}$</li><li><b>Jarak pada Peta (JP)</b> = $\\text{JS} \\times \\text{Skala}$</li></ul>\n💡 <b>Ingat Aturan Pembagian Pecahan:</b> Saat menghitung JS dengan skala $1 : n$ (bentuk pecahan $\\frac{1}{n}$), tanda bagi ($\\div$) diubah menjadi kali ($\\times$) lalu pecahan di belakangnya dibalik, sehingga $\\text{JP} \\div \\frac{1}{n} = \\text{JP} \\times \\frac{n}{1} = \\text{JP} \\times n$.',
                rumus: 'Skala = JP : JS  (Semua ukuran disamakan dulu ke satuan cm)',
                contoh: '• Skala Peta (km ➔ cm): JP = 5 cm, JS = 25 km = 2.500.000 cm. Skala = 5 : 2.500.000 = 1 : 500.000.\n• Skala Denah (m ➔ cm): Panjang ruang di denah 4 cm, panjang sebenarnya 8 m = 800 cm. Skala = 4 : 800 = 1 : 200.'
              },
              {
                subjudul: 'Tangga Satuan Panjang (Aturan Umum, km ⇄ cm & m ⇄ cm)',
                tipe: 'tangga_satuan',
                konten: 'Dalam menghitung skala peta maupun denah, satuan jarak sebenarnya harus disamakan dulu ke satuan pada gambar (cm) memakai aturan tangga satuan panjang:\n<b>Urutan Tangga Panjang:</b> km ➔ hm ➔ dam ➔ m ➔ dm ➔ cm ➔ mm\n<ul class="ms-word-ul"><li><b>Aturan Turun Tangga:</b> Setiap TURUN 1 tangga dikali 10 (<b>geser koma 1 langkah ke kanan</b>; jika bilangan bulat, tambahkan 0 di belakang). Turun $n$ tangga = geser koma $n$ langkah ke kanan.</li><li><b>Aturan Naik Tangga:</b> Setiap NAIK 1 tangga dibagi 10 (<b>geser koma 1 langkah ke kiri</b>). Naik $n$ tangga = geser koma $n$ langkah ke kiri.</li><li><b>Pola Peta (km ⇄ cm — 5 tangga):</b> km ➔ cm turun 5 tangga ($\\times 100.000$, geser koma 5 langkah kanan) | cm ➔ km naik 5 tangga ($\\div 100.000$, geser koma 5 langkah kiri).</li><li><b>Pola Denah (m ⇄ cm — 2 tangga):</b> m ➔ cm turun 2 tangga ($\\times 100$, geser koma 2 langkah kanan) | cm ➔ m naik 2 tangga ($\\div 100$, geser koma 2 langkah kiri).</li></ul>\n📌 <b>Hati-hati Bilangan Desimal:</b> Jangan asal menulis tambahan nol di belakang angka desimal! Misalnya $2{,}5\\text{ km}$ turun 5 tangga ke cm: geser koma 5 langkah ke kanan menjadi $250.000\\text{ cm}$ (bukan $2{,}500000$).',
                rumus: 'Turun n tangga = geser koma n langkah ke kanan (× 10ⁿ)  |  Naik n tangga = geser koma n langkah ke kiri (÷ 10ⁿ)',
                contoh: '• km ➔ cm (bilangan bulat, 5 tangga): 4 km = 4 × 100.000 = 400.000 cm.\n• km ➔ cm (desimal, 5 tangga): 2,5 km = 2,5 × 100.000 = 250.000 cm (geser koma 5 langkah kanan).\n• cm ➔ km (naik 5 tangga): 6.000.000 cm ÷ 100.000 = 60 km | 250.000 cm = 2,5 km.\n• m ➔ cm (soal denah, 2 tangga): 12,5 m = 1.250 cm | cm ➔ m: 850 cm = 8,5 m.'
              },
              {
                subjudul: 'Perbandingan Senilai (Kelipatan & Model Rasio)',
                konten: 'Perbandingan senilai adalah perbandingan dua besaran yang bergerak searah. Ada dua model yang sering keluar di soal:\n<b>1. Model Kelipatan / Satuan:</b>\n<ul class="ms-word-ul"><li><b>Ciri:</b> Nilai A naik ➔ Nilai B ikut naik | Kelipatan sebanding.</li><li><b>Contoh konteks:</b> Jumlah barang vs total harga, atau jarak tempuh vs banyak bensin.</li></ul>\n<b>2. Model Rasio ($A : B$):</b>\n<ul class="ms-word-ul"><li><b>Ciri:</b> Ditulis $A : B$ | Angka rasio lebih besar ➔ nilai asli lebih besar (contoh: pembagian uang, perbandingan umur, banyak kelereng).</li><li><b>Diketahui Jumlah ($A + B$):</b> $\\text{Nilai } A = \\frac{A}{A + B} \\times \\text{Jumlah Asli}$.</li><li><b>Diketahui Selisih ($A - B$):</b> $\\text{Nilai } A = \\frac{A}{\\text{Selisih Rasio}} \\times \\text{Selisih Asli}$.</li><li><b>Perbandingan Bertingkat ($A : B$ dan $B : C$):</b> Samakan dulu angka rasio huruf yang sama ($B$) memakai KPK-nya agar menjadi satu rasio $A : B : C$.</li></ul>',
                rumus: 'Kelipatan: $\\frac{\\text{Ditanya}}{\\text{Diketahui}} \\times \\text{Nilai}$  |  Rasio Jumlah: $\\frac{\\text{Rasio Ditanya}}{\\text{Jumlah Rasio}} \\times \\text{Total}$  |  Rasio Selisih: $\\frac{\\text{Rasio Ditanya}}{\\text{Selisih Rasio}} \\times \\text{Selisih}$',
                contoh: '• Kelipatan: Harga 3 buku Rp15.000. Harga 7 buku = $\\frac{7}{3} \\times \\text{Rp}15.000 = \\text{Rp}35.000$.\n• Rasio Jumlah: Rasio Ani : Budi = 3 : 5 dan jumlah uang Rp80.000. Uang Ani = $\\frac{3}{3+5} \\times 80.000 = \\text{Rp}30.000$.\n• Rasio Selisih: Umur Kakak : Adik = 5 : 2, selisih 9 tahun. Umur Kakak = $\\frac{5}{5-2} \\times 9 = 15\\text{ tahun}$.\n• Bertingkat: $A:B = 2:3$ dan $B:C = 2:5$. Samakan $B$ ke 6 ➔ $A:B:C = 4:6:15$.'
              },
              {
                subjudul: 'Perbandingan Berbalik Nilai',
                konten: 'Pada perbandingan berbalik nilai, dua besaran bergerak <b>berlawanan arah</b>:\n<ul class="ms-word-ul"><li><b>Ciri Utama:</b> Nilai A Naik ➔ Nilai B justru Turun (dan sebaliknya) | Hasil kali $A \\times B$ selalu tetap (konstan).</li><li><b>Contoh Konteks:</b> Banyak pekerja vs lama waktu pengerjaan (makin banyak pekerja, makin cepat selesai), kecepatan vs waktu tempuh, banyak ternak vs lama pakan habis.</li></ul>\n📌 <b>Cara Membedakan Cepat:</b> Kalau satu besaran ditambah, apakah pasangannya ikut makin besar (<b>senilai</b>) atau malah makin kecil/cepat habis (<b>berbalik nilai</b>)?',
                rumus: '$A_1 \\times B_1 = A_2 \\times B_2$   atau   $B_2 = \\frac{A_1 \\times B_1}{A_2}$',
                contoh: '• Pekerja & Waktu: Pekerjaan selesai 12 hari oleh 6 pekerja. Jika 8 pekerja: $\\text{Waktu baru} = \\frac{6 \\times 12}{8} = \\frac{72}{8} = 9\\text{ hari}$.\n• Kecepatan & Waktu: Kecepatan 60 km/jam butuh 2 jam. Jika 80 km/jam: $\\text{Waktu baru} = \\frac{60 \\times 2}{80} = 1{,}5\\text{ jam}$.'
              }
            ],
            contohSoal: {
              soal: 'Jarak kota P dan Q pada peta berskala 1 : 1.200.000 adalah 4 cm. Jarak sebenarnya adalah...',
              penjelasan: 'Diketahui: JP = $4\\text{ cm}$ dan Skala = $1 : 1.200.000 = \\frac{1}{1.200.000}$.\n-> Langkah 1 (Masukkan ke rumus JS): $\\text{JS} = \\text{JP} \\div \\text{Skala} = 4 \\div \\frac{1}{1.200.000}$\n💡 Ingat Aturan Pembagian Pecahan: Tanda bagi ($\\div$) diubah menjadi kali ($\\times$), lalu pecahan di belakangnya dibalik!\n-> Langkah 2 (Ubah pembagian menjadi perkalian): $\\text{JS} = 4 \\times \\frac{1.200.000}{1} = 4 \\times 1.200.000 = 4.800.000\\text{ cm}$\n-> Langkah 3 (Ubah cm ke km — naik 5 tangga, dibagi 100.000 atau geser koma 5 langkah ke kiri): $4.800.000\\text{ cm} = 48\\text{ km}$.'
            },
            tipsJuara: 'Ingat aturan tangga: turun 1 tangga = ×10 (geser koma 1 langkah ke kanan), naik 1 tangga = ÷10 (geser koma 1 langkah ke kiri). Jadi km ⇄ cm geser 5 langkah, dan untuk denah m ⇄ cm geser 2 langkah!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Perbandingan uang Ani dan Budi adalah 3 : 5. Jika jumlah uang mereka Rp80.000, berapa uang Ani?',
                pilihan: ['Rp20.000', 'Rp30.000', 'Rp40.000', 'Rp50.000'],
                jawabanBenar: 1,
                hint: 'Uang Ani = (3 / (3 + 5)) × 80.000 = (3/8) × 80.000.'
              },
              {
                id: 2,
                pertanyaan: 'Jarak sebenarnya 60 km. Jika digambar pada peta dengan skala 1 : 1.500.000, jarak pada peta adalah...',
                pilihan: ['2 cm', '4 cm', '6 cm', '8 cm'],
                jawabanBenar: 1,
                hint: 'Ubah 60 km ke cm (turun 5 tangga, geser koma 5 langkah ke kanan = 6.000.000 cm), lalu bagi dengan 1.500.000.'
              },
              {
                id: 3,
                pertanyaan: 'Skala peta 1 : 250.000. Jika jarak pada peta 6 cm, berapakah jarak sebenarnya dalam kilometer?',
                pilihan: ['12 km', '15 km', '25 km', '150 km'],
                jawabanBenar: 1,
                hint: 'JS = 6 ÷ (1/250.000) = 6 × 250.000 = 1.500.000 cm. Ubah cm ke km: naik 5 tangga (geser koma 5 langkah ke kiri / ÷ 100.000).'
              }
            ]
          },
          {
            id: 'mtk_3',
            no: 4,
            judul: 'KPK dan FPB',
            ringkasan: 'Bilangan prima & komposit, faktor/kelipatan persekutuan, Kelipatan Persekutuan Terkecil (KPK), dan Faktor Persekutuan Terbesar (FPB) dengan pohon faktor serta soal cerita.',
            tujuan: 'Murid mampu <b>membedakan bilangan prima & komposit, menentukan KPK dan FPB dari dua atau tiga bilangan, serta menyelesaikan soal cerita kontekstual.</b>',
            konsepKunci: '<b>Aturan Inti KPK & FPB:</b>\n<ul class="ms-word-ul"><li><b>KPK:</b> Ambil semua faktor prima pangkat terbesar.</li><li><b>FPB:</b> Ambil faktor prima yang sama saja pangkat terkecil.</li><li><b>Hubungan 2 Bilangan:</b> $A \\times B = \\text{KPK}(A, B) \\times \\text{FPB}(A, B)$.</li></ul>\n<b>Fakta Bilangan Prima:</b>\n<ul class="ms-word-ul"><li><b>2</b> adalah satu-satunya bilangan prima genap.</li><li><b>1</b> BUKAN bilangan prima maupun bilangan komposit.</li></ul>\n<b>Kata Kunci Soal Cerita:</b>\n<ul class="ms-word-ul"><li><b>Ciri KPK:</b> Bersama-sama, bertemu lagi, bersamaan, berdering bersama.</li><li><b>Ciri FPB:</b> Dibagi sama banyak, jumlah kantong/paket terbanyak, potongan sama panjang.</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Bilangan Prima, Komposit & Faktor/Kelipatan Persekutuan',
                konten: '<b>Mengenal Bilangan Prima & Komposit:</b>\n<ul class="ms-word-ul"><li><b>Bilangan Prima:</b> Bilangan lebih dari 1 yang HANYA habis dibagi 1 dan dirinya sendiri. Daftar di bawah 30: <b>2, 3, 5, 7, 11, 13, 17, 19, 23, 29</b>.</li><li><b>2 adalah satu-satunya bilangan prima genap</b>, sedangkan <b>1 bukan prima maupun komposit</b>.</li><li><b>Bilangan Komposit:</b> Memiliki lebih dari 2 faktor (contoh: $9 = 3 \\times 3$, sehingga 9 bukan prima!).</li><li><b>Faktor & Kelipatan Persekutuan:</b> Faktor persekutuan = pembagi yang sama-sama habis membagi beberapa bilangan; kelipatan persekutuan = kelipatan yang sama (misal kelipatan persekutuan 6 & 8 adalah 24, 48, 72, ...).</li></ul>',
                contoh: '• Faktor 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. Faktor 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48. Faktor persekutuannya: 1, 2, 3, 4, 6, 12 ➔ FPB = 12.'
              },
              {
                subjudul: 'Metode Faktorisasi Prima (Pohon Faktor & Sengkedan)',
                konten: 'Bagi bilangan dengan bilangan prima terkecil (2, 3, 5, 7, 11...) secara berurutan, lalu tuliskan dalam bentuk perkalian bilangan berpangkat (bisa juga memakai <b>tabel sengkedan</b>):\n<ul class="ms-word-ul"><li><b>FPB (2 atau 3 bilangan):</b> Ambil HANYA faktor prima yang ada di SEMUA bilangan dengan <b>pangkat terkecil</b>.</li><li><b>KPK (2 atau 3 bilangan):</b> Ambil SEMUA jenis faktor prima dengan <b>pangkat terbesar</b>.</li></ul>',
                rumus: 'FPB = Faktor SAMA pangkat TERKECIL   |   KPK = SEMUA faktor pangkat TERBESAR',
                contoh: '• Dua bilangan: $24 = 2^3 \\times 3$; $36 = 2^2 \\times 3^2$. FPB = $2^2 \\times 3 = 12$; KPK = $2^3 \\times 3^2 = 8 \\times 9 = 72$.\n• Tiga bilangan (72, 48, 60): $72 = 2^3 \\times 3^2$, $48 = 2^4 \\times 3$, $60 = 2^2 \\times 3 \\times 5$. FPB = $2^2 \\times 3 = 12$.'
              },
              {
                subjudul: 'Kata Kunci Soal Cerita & Rumus Hubungan KPK-FPB',
                konten: 'Perhatikan kata kunci berikut pada soal cerita untuk membedakan KPK dan FPB:\n<ul class="ms-word-ul"><li><b>Ciri Soal KPK (Jadwal/Kalender):</b> Bersama-sama, bertemu lagi, bersamaan, berdering bersama. Untuk tanggal bertemu berikutnya, tambahkan hasil KPK ke tanggal awal.</li><li><b>Ciri Soal FPB (Paket Terbanyak):</b> Dibagi sama banyak, jumlah kantong/paket terbanyak, potongan sama panjang. <b>Isi tiap paket = Jumlah barang ÷ FPB</b>.</li><li><b>Rumus Hubungan KPK & FPB:</b> Untuk dua bilangan $A$ dan $B$, selalu berlaku $A \\times B = \\text{KPK}(A, B) \\times \\text{FPB}(A, B)$.</li></ul>',
                rumus: '$A \\times B = \\text{KPK}(A, B) \\times \\text{FPB}(A, B)$   |   $\\text{Isi per paket} = \\text{Jumlah barang} \\div \\text{FPB}$',
                contoh: '• Paket FPB: 72 kg beras, 48 kg gula, 60 mi instan dibagi sama banyak ➔ FPB = 12 paket. Isi tiap paket: beras $= 72 \\div 12 = 6\\text{ kg}$, gula $= 4\\text{ kg}$, mi $= 5\\text{ bungkus}$.\n• Hubungan KPK-FPB: Jika $\\text{KPK} = 120$, $\\text{FPB} = 10$, dan $A = 30$, maka $B = \\frac{120 \\times 10}{30} = 40$.'
              }
            ],
            contohSoal: {
              soal: 'Lampu A menyala setiap 6 detik, lampu B setiap 8 detik. Keduanya akan menyala bersamaan setiap... detik.',
              penjelasan: 'Gunakan KPK dari 6 dan 8. Faktorisasi: 6 = 2 × 3; 8 = 2³. KPK = 2³ × 3 = 8 × 3 = 24 detik.'
            },
            tipsJuara: 'Ingat: FPB = Faktor Paling Bawah (pangkat terkecil yang sama), KPK = Kumpulkan Semua (pangkat terbesar)! Dan 2 adalah satu-satunya bilangan prima genap.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'FPB dari 30 dan 45 adalah...',
                pilihan: ['5', '10', '15', '90'],
                jawabanBenar: 2,
                hint: 'Faktorisasi: 30 = 2 × 3 × 5; 45 = 3² × 5. Ambil faktor persekutuan terkecil: 3 × 5.'
              },
              {
                id: 2,
                pertanyaan: 'Ali berenang setiap 4 hari sekali dan Budi setiap 6 hari sekali. Jika hari ini mereka berenang bersama, berapa hari lagi mereka bertemu kembali?',
                pilihan: ['8 hari', '10 hari', '12 hari', '24 hari'],
                jawabanBenar: 2,
                hint: 'Cari KPK dari 4 dan 6 (kelipatan 4: 4, 8, 12... dan 6: 6, 12...).'
              },
              {
                id: 3,
                pertanyaan: 'Ibu memiliki 20 kue lapis dan 30 kue bolu. Kue akan dimasukkan ke dalam piring dengan jumlah sama banyak. Berapa piring terbanyak yang dibutuhkan?',
                pilihan: ['5 piring', '10 piring', '15 piring', '20 piring'],
                jawabanBenar: 1,
                hint: 'Cari FPB dari 20 dan 30.'
              }
            ]
          },
          {
            id: 'mtk_4',
            no: 5,
            judul: 'Bilangan Pangkat',
            ringkasan: 'Operasi pangkat dua (kuadrat), akar kuadrat (√), pangkat tiga (kubik), dan akar pangkat tiga (∛).',
            tujuan: 'Murid mampu <b>menghitung kuadrat dan kubik bilangan serta menarik akar kuadrat dan akar kubik.</b>',
            konsepKunci: '<b>Rumus Pangkat Dasar:</b>\n<ul class="ms-word-ul"><li>Pangkat Dua (Kuadrat): $a^2 = a \\times a$</li><li>Pangkat Tiga (Kubik): $a^3 = a \\times a \\times a$</li></ul>\n<b>Hubungan dengan Geometri:</b>\n<ul class="ms-word-ul"><li>Sisi persegi ($s$) dicari dengan akar kuadrat: $s = \\sqrt{\\text{Luas}}$</li><li>Rusuk kubus ($s$) dicari dengan akar pangkat tiga: $s = \\sqrt[3]{V}$</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Daftar Bilangan Kuadrat & Kubik Dasar',
                konten: 'Hafalkan <b>daftar pangkat dasar</b> berikut untuk mempermudah dan mempercepat perhitungan:\n<ul class="ms-word-ul"><li><b>Kuadrat 1–10:</b> $1^2=1$ | $2^2=4$ | $3^2=9$ | $4^2=16$ | $5^2=25$ | $6^2=36$ | $7^2=49$ | $8^2=64$ | $9^2=81$ | $10^2=100$</li><li><b>Kuadrat 11–20:</b> $11^2=121$ | $12^2=144$ | $13^2=169$ | $14^2=196$ | $15^2=225$ | $16^2=256$ | $17^2=289$ | $18^2=324$ | $19^2=361$ | $20^2=400$</li><li><b>Kubik 1–10:</b> $1^3=1$ | $2^3=8$ | $3^3=27$ | $4^3=64$ | $5^3=125$ | $6^3=216$ | $7^3=343$ | $8^3=512$ | $9^3=729$ | $10^3=1.000$</li></ul>'
              },
              {
                subjudul: 'Menarik Akar Kuadrat (√) Cepat',
                konten: 'Akar kuadrat ($\\sqrt{a}$) adalah kebalikan dari pangkat dua (contoh: $\\sqrt{81} = 9$ karena $9^2 = 81$). Sering dipakai mencari sisi persegi ($s = \\sqrt{L}$).\n<b>Langkah Tarik Akar Kuadrat 3–4 Angka:</b>\n<ol class="ms-word-ol"><li>Pisahkan <b>2 angka dari belakang</b> (misal $\\sqrt{576} \\to 5\\,|\\,76$).</li><li>Cari kuadrat terdekat yang $\\le$ angka depan ($2^2 = 4 \\le 5$, jadi puluhannya <b>2</b>, sisa $5 - 4 = 1$).</li><li>Lihat angka belakang (5 ➔ 5; 1 ➔ 1/9; 4 ➔ 2/8; 6 ➔ 4/6; 9 ➔ 3/7).</li><li>Bandingkan sisa dengan puluhan: sisa $<$ puluhan ambil pilihan kecil; sisa $\\ge$ puluhan ambil pilihan besar.</li></ol>',
                rumus: '$s_{\\text{persegi}} = \\sqrt{\\text{Luas}}$   |   $\\sqrt{a^2} = a$',
                contoh: '• $\\sqrt{576}$: pisahkan $5\\,|\\,76$. Depan $2^2=4$ (puluhan 2, sisa 1). Belakang 6 (pilihan 4 atau 6). Karena sisa $1 < 2$, pilih angka kecil yaitu 4 ➔ $\\sqrt{576} = 24$.\n• Luas persegi $81\\text{ cm}^2 \\Rightarrow s = \\sqrt{81} = 9\\text{ cm}$, keliling $= 4 \\times 9 = 36\\text{ cm}$.'
              },
              {
                subjudul: 'Akar Pangkat Tiga Cepat',
                konten: 'Trik kilat menarik akar pangkat tiga dengan memperhatikan pasangan digit satuan:\n<ul class="ms-word-ul"><li><b>Pasangan Digit Satuan:</b> 1 ➔ 1 | <b>2 ➔ 8</b> | <b>3 ➔ 7</b> | 4 ➔ 4 | 5 ➔ 5 | 6 ➔ 6 | <b>7 ➔ 3</b> | <b>8 ➔ 2</b> | 9 ➔ 9 | 0 ➔ 0</li><li>Pisahkan <b>3 angka dari belakang</b> untuk menentukan angka puluhan (cari kubik $\\le$ angka depan) dan angka satuan secara instan.</li></ul>\n📌 <b>Hati-hati:</b> $\\sqrt[3]{27} = 3$ (bukan 9, karena $3 \\times 3 \\times 3 = 27$)!',
                rumus: '$s_{\\text{kubus}} = \\sqrt[3]{\\text{Volume}}$   |   Pasangan khusus: $2 \\leftrightarrow 8$ dan $3 \\leftrightarrow 7$',
                contoh: '• $\\sqrt[3]{1.728} \\to$ pisahkan 1 dan 728. Depan: $1^3 \\le 1$ (1). Satuan: 8 berpasangan dengan 2. Maka $\\sqrt[3]{1.728} = 12$.\n• $\\sqrt[3]{3.375} \\to$ pisahkan 3 dan 375. Depan: 1, Satuan: 5 ➔ hasil $= 15$.'
              }
            ],
            contohSoal: {
              soal: 'Hasil dari 15² + ∛4.096 adalah...',
              penjelasan: '15² = 225. ∛4.096 = 16 (karena 16³ = 4.096). Maka 225 + 16 = 241.'
            },
            tipsJuara: 'Untuk akar pangkat tiga, hanya angka 2 berpasangan dengan 8 dan 3 berpasangan dengan 7 (jumlahnya 10). Sisanya angkanya sama!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Hasil dari 14² - 8² adalah...',
                pilihan: ['120', '132', '144', '168'],
                jawabanBenar: 1,
                hint: '14² = 196; 8² = 64. Kurangkan 196 - 64.'
              },
              {
                id: 2,
                pertanyaan: 'Sebuah kolam berbentuk kubus memiliki volume 3.375 liter. Panjang sisi kolam tersebut adalah...',
                pilihan: ['13 dm', '15 dm', '25 dm', '35 dm'],
                jawabanBenar: 1,
                hint: 'Panjang sisi kubus = ∛3.375. Angka belakang 5 pasangannya 5, angka depan 3 adalah 1.'
              },
              {
                id: 3,
                pertanyaan: 'Nilai dari ∛8.000 + 12² adalah...',
                pilihan: ['144', '164', '184', '224'],
                jawabanBenar: 1,
                hint: '∛8.000 = 20; 12² = 144. Jumlahkan 20 + 144.'
              }
            ]
          }
        ]
      },
      {
        id: 'mtk_geometri_pengukuran',
        namaElemen: '2. Geometri, Bangun Ruang & Pengolahan Data',
        deskripsi: 'Kecepatan, bangun datar, bangun ruang, koordinat, data, sudut, dan taksiran.',
        bab: [
          {
            id: 'mtk_6',
            no: 6,
            judul: 'Jarak, Waktu, dan kecepatan',
            ringkasan: 'Hubungan segitiga J-K-W (Jarak, Kecepatan, dan Waktu), konversi satuan kecepatan, waktu tiba, serta konsep Debit (Volume, Debit, Waktu).',
            tujuan: 'Murid mampu menghitung kecepatan rata-rata, jarak tempuh, waktu keberangkatan/tiba, konversi satuan kecepatan, dan menyelesaikan soal debit air.',
            konsepKunci: '<b>Rumus Segitiga J-K-W:</b>\n<ul class="ms-word-ul"><li>Jarak (J) = Kecepatan (K) × Waktu (W)</li><li>Kecepatan (K) = Jarak (J) ÷ Waktu (W)</li><li>Waktu (W) = Jarak (J) ÷ Kecepatan (K)</li><li><b>Konversi Kecepatan:</b> $\\text{m/detik} \\to \\text{km/jam}$ dikali $3{,}6$ | $\\text{km/jam} \\to \\text{m/detik}$ dibagi $3{,}6$.</li></ul>\n<b>Rumus Segitiga Debit (V-D-W):</b>\n<ul class="ms-word-ul"><li>Volume (V) = Debit (D) × Waktu (W)</li><li>Debit (D) = Volume (V) ÷ Waktu (W)</li><li>Waktu (W) = Volume (V) ÷ Debit (D)</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Rumus Segitiga J-K-W & Konversi Kecepatan',
                konten: 'Samakan satuan jarak dan waktunya sebelum menghitung.\n<b>Mengubah Satuan Kecepatan:</b>\n<ul class="ms-word-ul"><li><b>m/detik ➔ km/jam:</b> kalikan $3{,}6$ (karena $\\frac{3.600}{1.000} = 3{,}6$).</li><li><b>km/jam ➔ m/detik:</b> dibagi $3{,}6$.</li><li><b>m/menit ➔ km/jam:</b> kalikan $60$ lalu dibagi $1.000$.</li></ul>',
                rumus: 'J = K × W\nK = J : W\nW = J : K\n1 m/detik = 3,6 km/jam',
                contoh: '• Jarak 120 km ditempuh dalam 2 jam. Kecepatan = 120 : 2 = 60 km/jam.\n• Motor melaju $20\\text{ m/detik} = 20 \\times 3{,}6 = 72\\text{ km/jam}$ (lebih cepat dari mobil $60\\text{ km/jam}$).'
              },
              {
                subjudul: 'Menghitung Waktu Tiba & Waktu Istirahat',
                konten: 'Rumus menghitung waktu tiba di tempat tujuan:\n<ul class="ms-word-ul"><li><b>Waktu Tiba</b> = Waktu Berangkat + Waktu Tempuh + Waktu Istirahat.</li><li><b>Waktu Tempuh Efektif</b> = Waktu Tiba − Waktu Berangkat − Waktu Istirahat.</li><li>Jika jarak tetap dan kecepatan makin besar, waktu tempuh makin singkat (berbalik nilai).</li></ul>',
                rumus: 'Waktu Tiba = Waktu Berangkat + Waktu Tempuh + Waktu Istirahat',
                contoh: '• Andi berangkat pukul 06.15 menempuh 9 km dengan kecepatan 18 km/jam. Waktu $= 9 \\div 18 = 0{,}5\\text{ jam} = 30\\text{ menit}$. Tiba pukul $06.45$.'
              },
              {
                subjudul: 'Konsep Debit Aliran Air (Segitiga V-D-W)',
                konten: 'Debit adalah banyaknya volume air yang mengalir setiap satuan waktu. Rumusnya sama persis dengan segitiga J-K-W!\n<b>Konversi Satuan Debit Populer:</b>\n<ul class="ms-word-ul"><li><b>L/menit ➔ L/jam:</b> kalikan 60 (1 jam = 60 menit).</li><li><b>L/detik ➔ L/menit:</b> kalikan 60 (1 menit = 60 detik).</li><li><b>L/detik ➔ $\\text{m}^3$/detik:</b> dibagi 1.000 ($1\\text{ m}^3 = 1.000\\text{ L}$).</li><li><b>Hubungan Debit & Waktu:</b> Jika debit diperbesar $2\\times$, waktu pengisian menjadi $\\frac{1}{2}$-nya (lebih cepat).</li></ul>\n📌 <b>PENTING (Soal Bak Mandi + Debit):</b> Hitung volume wadah dalam $\\text{cm}^3$, lalu ubah ke <b>liter</b> ($1\\text{ L} = 1.000\\text{ cm}^3$) sebelum dibagi debit!',
                rumus: '$V = D \\times W$   |   $D = \\frac{V}{W}$   |   $W = \\frac{V}{D}$   |   $1\\text{ L} = 1.000\\text{ cm}^3$',
                contoh: '• Keran $10\\text{ L/menit}$: dalam 1 jam (60 menit) mengalir $10 \\times 60 = 600\\text{ liter}$ ($600\\text{ L/jam}$).\n• Bak kubus rusuk 80 cm diisi debit $10\\text{ L/menit}$: $V = 80^3 = 512.000\\text{ cm}^3 = 512\\text{ liter}$. Waktu $= 512 \\div 10 = 51{,}2\\text{ menit}$.\n• Debit sungai $3.000\\text{ L/detik} = 3\\text{ m}^3/\\text{detik} = 180.000\\text{ L/menit}$.'
              }
            ],
            contohSoal: {
              soal: 'Pak Budi berkendara dengan kecepatan 60 km/jam. Jika ia menempuh jarak 150 km, berapa lama waktu perjalanannya?',
              penjelasan: 'Waktu = Jarak : Kecepatan = 150 : 60 = 2,5 jam = 2 jam 30 menit.'
            },
            tipsJuara: 'Jika hasil waktu pecahan seperti 0,5 jam, kalikan dengan 60 untuk mengubahnya ke menit (0,5 × 60 = 30 menit)! Ingat juga: Segitiga Debit (V-D-W) cara pakainya sama dengan Segitiga J-K-W.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Sebuah bus melaju dengan kecepatan 70 km/jam selama 3 jam. Berapa jarak yang ditempuh bus tersebut?',
                pilihan: ['140 km', '210 km', '240 km', '270 km'],
                jawabanBenar: 1,
                hint: 'Jarak = Kecepatan × Waktu'
              },
              {
                id: 2,
                pertanyaan: 'Kereta berangkat pukul 08.00 dan tiba pukul 11.30 menempuh jarak 210 km. Berapakah kecepatan rata-ratanya?',
                pilihan: ['50 km/jam', '60 km/jam', '65 km/jam', '70 km/jam'],
                jawabanBenar: 1,
                hint: 'Waktu tempuh = 3,5 jam'
              },
              {
                id: 3,
                pertanyaan: 'Jarak kota A ke B adalah 180 km. Dengan kecepatan 60 km/jam dan istirahat 30 menit, jika berangkat pukul 07.00 maka tiba pukul...',
                pilihan: ['10.00', '10.30', '11.00', '11.30'],
                jawabanBenar: 1,
                hint: 'Waktu perjalanan = 180 : 60 = 3 jam. Tambah istirahat 30 menit. 07.00 + 3 jam 30 menit = '
              }
            ]
          },
          {
            id: 'mtk_7',
            no: 7,
            judul: 'Bangun datar',
            ringkasan: 'Sifat-sifat & hierarki, keliling, luas bangun datar (termasuk lingkaran & bangun gabungan), jarak tempuh roda, serta simetri lipat dan putar.',
            tujuan: 'Murid mampu mengidentifikasi sifat bangun datar & unsur lingkaran, menentukan simetri lipat/putar, serta menghitung luas dan keliling bangun datar.',
            konsepKunci: '💡 <b>INGAT:</b> Identifikasi bangun datar yang akan kamu hitung dan hafalkan rumus dasar Luas & Kelilingnya!\n<ul class="ms-word-ul"><li><b>Luas</b> = daerah di dalam bangun ($\\text{cm}^2, \\text{m}^2$) | <b>Keliling</b> = jumlah seluruh panjang sisi luarnya.</li><li><b>Lingkaran & Roda:</b> $d = 2r$ | $K = 2\\pi r = \\pi d$ | $L = \\pi r^2$ | Jarak Roda = $n \\times K$ | Rasio jari-jari $a:b \\implies$ Keliling $a:b$, Luas $a^2:b^2$.</li><li><b>Simetri Lipat Kunci:</b> Persegi (4) | Persegi Panjang (2) | Segitiga Sama Sisi (3) | Belah Ketupat (2) | Layang-layang & Trapesium Sama Kaki (1) | Jajar Genjang (0) | Lingkaran (Tak Terhingga).</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Rumus Luas & Keliling Bangun Datar',
                konten: 'Hafalkan rumus <b>Luas (L)</b> dan <b>Keliling (K)</b> delapan bangun datar utama berikut:\n💡 <b>Catatan:</b> Dua bangun yang luasnya sama bisa memiliki keliling berbeda (contoh luas $36\\text{ m}^2$: ukuran $9\\times 4$ punya $K=26\\text{ m}$, sedangkan $6\\times 6$ punya $K=24\\text{ m}$).',
                rumus: 'Persegi : L = s × s  |  K = 4 × s\nPersegi Panjang : L = p × l  |  K = 2 × (p + l)\nSegitiga : L = ½ × alas × tinggi  |  K = a + b + c\nJajar Genjang : L = alas × tinggi  |  K = 2 × (a + b)\nTrapesium : L = ½ × (a + b) × tinggi  |  K = jumlah 4 sisinya\nBelah Ketupat & Layang-layang : L = ½ × d₁ × d₂\nLingkaran : L = π × r²  |  K = 2 × π × r = π × d  (d = 2r)',
                contoh: '• Atap trapesium sisi sejajar 10 m & 6 m, tinggi 4 m: $L = \\frac{1}{2} \\times (10 + 6) \\times 4 = 32\\text{ m}^2$.\n• Lingkaran keliling $44\\text{ cm}$: $d = 44 \\div \\frac{22}{7} = 14\\text{ cm} \\to r = 7\\text{ cm}$, $L = \\frac{22}{7} \\times 7 \\times 7 = 154\\text{ cm}^2$.'
              },
              {
                subjudul: 'Sifat-Sifat Segitiga, Segi Empat & Hubungan Hierarki',
                konten: '<b>Ciri Khas Bangun Datar yang Sering Diuji:</b>\n<ul class="ms-word-ul"><li><b>Segitiga:</b> Sama sisi (3 sisi & 3 sudut $60^\\circ$ sama) | Sama kaki (2 sisi & 2 sudut alas sama) | Siku-siku (ada sudut $90^\\circ$). Sudut $90^\\circ, 45^\\circ, 45^\\circ$ = <b>segitiga siku-siku sama kaki</b>.</li><li><b>Persegi vs Persegi Panjang:</b> Keduanya bersudut $90^\\circ$ dan diagonal sama panjang; bedanya persegi punya 4 sisi sama panjang dan diagonal tegak lurus. <b>Semua persegi adalah persegi panjang</b>, tetapi tidak semua persegi panjang adalah persegi!</li><li><b>Belah Ketupat:</b> 4 sisi sama panjang, sudut berhadapan sama besar, diagonal berpotongan <b>tegak lurus</b> dan <b>saling membagi dua sama panjang</b>.</li><li><b>Layang-layang:</b> 2 pasang sisi <b>berdekatan</b> sama panjang, diagonal tegak lurus tetapi <b>TIDAK sama panjang</b> (hanya 1 diagonal terbagi dua).</li><li><b>Trapesium:</b> Tepat <b>1 pasang sisi sejajar</b>. Trapesium sama kaki punya kaki sama panjang; trapesium siku-siku punya tepat <b>2 sudut siku-siku</b>.</li><li><b>Jajar Genjang:</b> 2 pasang sisi sejajar sama panjang, sudut berhadapan sama besar, sudut berdekatan berjumlah $180^\\circ$.</li></ul>\n📌 <b>Dekomposisi Bangun:</b> Memotong persegi di diagonalnya menghasilkan 2 segitiga siku-siku sama kaki; memotong 1 sudut persegi panjang secara lurus menghasilkan segi lima.',
                contoh: '• Bangun bersisi 4 sama panjang dengan diagonal tegak lurus dan saling membagi dua sama panjang = <b>Belah Ketupat</b> (atau Persegi).'
              },
              {
                subjudul: 'Unsur Lingkaran, Bagian Lingkaran, Roda & Rasio Jari-Jari',
                konten: '<b>8 Unsur Penting Lingkaran:</b>\n<ul class="ms-word-ul"><li><b>Jari-jari ($r$):</b> Jarak pusat ke tepi ($r = \\frac{1}{2} d$) | <b>Diameter ($d$):</b> Garis lurus melewati pusat ($d = 2r$).</li><li><b>Busur:</b> Garis lengkung tepi | <b>Tali Busur:</b> Garis lurus penghubung 2 titik di tepi.</li><li><b>Apotema:</b> Garis terpendek (tegak lurus) dari pusat ke tali busur.</li><li><b>Juring:</b> Daerah seperti potongan pizza (2 jari-jari + busur) | <b>Tembereng:</b> Daerah antara busur dan tali busur.</li></ul>\n<b>Penerapan Soal Cerita Lingkaran:</b>\n<ul class="ms-word-ul"><li><b>Bagian Lingkaran ($\\frac{1}{2}, \\frac{1}{4}, \\frac{3}{4}$):</b> Luas tinggal dikalikan pecahannya ($L_{\\frac{1}{2}} = \\frac{1}{2}\\pi r^2$). Untuk keliling tertutup, tambah garis lurusnya ($K_{\\frac{1}{2}} = \\frac{1}{2}\\pi d + d$).</li><li><b>Jarak Tempuh Roda Berputar:</b> $\\text{Jarak} = n \\times K = n \\times 2\\pi r$ (pakai Keliling, BUKAN Luas!).</li><li><b>Perbandingan 2 Lingkaran:</b> Jika $r_1 : r_2 = a : b$, maka perbandingan Keliling tetap $a : b$, tetapi perbandingan Luas menjadi $a^2 : b^2$!</li></ul>',
                rumus: 'Jarak Roda = $n \\times 2\\pi r$   |   $r_1 : r_2 = a : b \\implies K_1 : K_2 = a : b$ dan $L_1 : L_2 = a^2 : b^2$',
                contoh: '• Roda berjari-jari 28 cm berputar 100 kali: $K = 2 \\times \\frac{22}{7} \\times 28 = 176\\text{ cm}$. Jarak $= 100 \\times 176 = 17.600\\text{ cm} = 176\\text{ m}$.\n• Dua lingkaran $r_1 = 7\\text{ cm}$ dan $r_2 = 14\\text{ cm}$ ($1 : 2$): perbandingan keliling $= 1 : 2$, perbandingan luas $= 1^2 : 2^2 = 1 : 4$.'
              },
              {
                subjudul: 'Bangun Datar Gabungan, Simetri Lipat & Simetri Putar',
                konten: '<b>Menghitung Luas Gabungan / Arsiran:</b>\n<ul class="ms-word-ul"><li><b>Metode Penjumlahan:</b> Pecah bentuk menjadi bangun sederhana lalu jumlahkan (misal Persegi + $\\frac{1}{2}$ Lingkaran).</li><li><b>Metode Pengurangan:</b> Luas bangun luar utuh dikurangi bagian kosong/tidak diarsir.</li></ul>\n<b>Daftar Simetri Lipat & Simetri Putar:</b>\n<ul class="ms-word-ul"><li><b>Persegi:</b> 4 simetri lipat, 4 simetri putar.</li><li><b>Persegi Panjang:</b> <b>2</b> simetri lipat (bukan 4!), 2 simetri putar.</li><li><b>Segitiga Sama Sisi:</b> 3 simetri lipat, 3 simetri putar | <b>Segitiga Sama Kaki:</b> 1 simetri lipat.</li><li><b>Belah Ketupat:</b> 2 simetri lipat, 2 simetri putar.</li><li><b>Layang-layang & Trapesium Sama Kaki:</b> <b>1</b> simetri lipat.</li><li><b>Jajar Genjang:</b> <b>0</b> simetri lipat, 2 simetri putar.</li><li><b>Lingkaran:</b> Simetri lipat & putar <b>tak terhingga</b>, dan <b>tidak punya titik sudut</b>.</li></ul>',
                contoh: '• Persegi sisi 14 cm + setengah lingkaran ($r = 7\\text{ cm}$): $L = (14 \\times 14) + (\\frac{1}{2} \\times \\frac{22}{7} \\times 7 \\times 7) = 196 + 77 = 273\\text{ cm}^2$.\n• Bentuk huruf L (kotak $10\\times 8$ terpotong $4\\times 3$): $L = 80 - 12 = 68\\text{ cm}^2$.'
              }
            ],
            contohSoal: {
              soal: 'Sebuah lingkaran memiliki jari-jari 14 cm. Luas lingkaran tersebut adalah...',
              penjelasan: 'L = π × r² = (22/7) × 14 × 14 = 22 × 2 × 14 = 616 cm².'
            },
            tipsJuara: 'Gunakan π = 22/7 jika jari-jari kelipatan 7. Jika bukan kelipatan 7, gunakan π = 3,14. Ingat juga: persegi panjang hanya punya 2 simetri lipat (bukan 4), dan lingkaran tidak punya titik sudut!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Sebuah segitiga memiliki alas 12 cm dan tinggi 8 cm. Luas segitiga adalah...',
                pilihan: ['48 cm²', '96 cm²', '40 cm²', '24 cm²'],
                jawabanBenar: 0,
                hint: 'Luas = ½ × alas × tinggi'
              },
              {
                id: 2,
                pertanyaan: 'Keliling persegi yang luasnya 81 cm² adalah...',
                pilihan: ['18 cm', '36 cm', '45 cm', '54 cm'],
                jawabanBenar: 1,
                hint: 'Cari sisi persegi : s = √81 = 9 cm'
              },
              {
                id: 3,
                pertanyaan: 'Panjang diameter lingkaran adalah 20 cm. Luas lingkaran tersebut adalah (π = 3,14)...',
                pilihan: ['62,8 cm²', '314 cm²', '628 cm²', '1.256 cm²'],
                jawabanBenar: 1,
                hint: 'Jari-jari r = 20 / 2 = 10 cm'
              }
            ]
          },
          {
            id: 'mtk_8',
            no: 8,
            judul: 'Bangun ruang',
            ringkasan: 'Sifat, jaring-jaring, volume, luas permukaan, panjang kerangka kawat, dan kubus satuan pada kubus, balok, tabung, limas, kerucut, prisma, dan bola.',
            tujuan: 'Murid mampu menentukan sifat & jaring-jaring bangun ruang serta menghitung volume, luas permukaan, panjang kerangka, dan bangun ruang gabungan.',
            konsepKunci: '<b>4 Kunci Materi Bangun Ruang:</b>\n<ol class="ms-word-ol"><li>Unsur & Sifat Utama 7 Bangun Ruang (Sisi, Rusuk, Titik Sudut)</li><li>Rumus Volume, Mencari Dimensi & Kenaikan Tinggi Air ($\\Delta t = \\frac{V_{\\text{benda}}}{L_{\\text{alas}}}$)</li><li>Rumus Luas Permukaan (Kulit Luar) & Panjang Kerangka Kawat</li><li>Jaring-Jaring Bangun Ruang & Kubus Satuan ($3\\times 3\\times 3$)</li></ol>',
            uraianMateri: [
              {
                subjudul: 'Sifat Utama Bangun Ruang Utama',
                konten: '<ul class="ms-word-ul"><li><b>Kubus:</b> 6 sisi persegi kongruen, 12 rusuk sama panjang, 8 titik sudut, tidak punya titik puncak.</li><li><b>Balok:</b> 6 sisi (3 pasang sisi kongruen), 12 rusuk, 8 titik sudut.</li><li><b>Tabung:</b> 3 sisi (2 lingkaran alas & tutup, 1 selimut melengkung), 2 rusuk lengkung, tidak memiliki titik sudut.</li><li><b>Prisma:</b> Memiliki bidang alas dan tutup sejajar & kongruen (termasuk kelompok prisma: kubus, balok, prisma segitiga, hingga tabung). <b>Prisma Segitiga</b> punya <b>5 sisi</b> (2 segitiga + 3 persegi panjang), <b>9 rusuk</b>, <b>6 titik sudut</b>.</li><li><b>Limas:</b> Memiliki 1 alas segi banyak dan sisi tegak segitiga bertemu di 1 titik puncak. <b>Limas Segi Empat</b> punya <b>5 sisi</b> (1 segiempat + 4 segitiga), <b>8 rusuk</b>, <b>5 titik sudut</b>.</li><li><b>Kerucut:</b> 2 sisi (1 alas lingkaran & 1 selimut lengkung), 1 rusuk lengkung, 1 titik puncak.</li><li><b>Bola:</b> 1 sisi lengkung penuh, 0 rusuk, 0 titik sudut.</li></ul>',
                contoh: '• 5 sisi, 9 rusuk, 6 titik sudut = <b>Prisma Segitiga</b>.\n• 5 sisi, 8 rusuk, 5 titik sudut (punya titik puncak) = <b>Limas Segi Empat</b>.'
              },
              {
                subjudul: 'Rumus Volume Bangun Ruang & Kenaikan Tinggi Air',
                konten: '<b>Daftar Rumus Volume (Isi Dalam):</b>\n<ul class="ms-word-ul"><li><b>Kubus:</b> $V = s^3$</li><li><b>Balok:</b> $V = p \\times l \\times t$ (mencari tinggi: $t = \\frac{V}{p \\times l}$)</li><li><b>Tabung:</b> $V = \\pi \\times r^2 \\times t$</li><li><b>Prisma:</b> $V = \\text{Luas Alas} \\times t$</li><li><b>Limas:</b> $V = \\frac{1}{3} \\times \\text{Luas Alas} \\times t$</li><li><b>Kerucut:</b> $V = \\frac{1}{3} \\times \\pi \\times r^2 \\times t$</li></ul>\n<b>Penerapan Penting Volume:</b>\n<ul class="ms-word-ul"><li><b>Bagian Kosong & Kubus Kecil:</b> Jika bak terisi $\\frac{2}{3}$, sisa kosong $= \\frac{1}{3} \\times V_{\\text{penuh}}$. Banyak kubus kecil dalam balok $= \\frac{V_{\\text{besar}}}{V_{\\text{kecil}}}$.</li><li><b>Kenaikan Tinggi Air (Benda Dicelupkan):</b> Jika benda padat tenggelam seluruhnya ke wadah air, kenaikan tinggi air $= \\frac{V_{\\text{benda}}}{L_{\\text{alas wadah}}}$.</li></ul>',
                rumus: '$t = \\frac{V}{p \\times l}$   |   $\\Delta t_{\\text{air}} = \\frac{V_{\\text{benda}}}{L_{\\text{alas wadah}}}$   |   $V_{\\text{gabungan}} = V_1 + V_2$',
                contoh: '• Balok $V = 360\\text{ cm}^3$, $p=12\\text{ cm}, l=6\\text{ cm} \\Rightarrow t = 360 \\div (12 \\times 6) = 5\\text{ cm}$.\n• Akuarium kubus rusuk 40 cm ($L_{\\text{alas}} = 1.600\\text{ cm}^2$) dimasuki balok $20\\times 10\\times 5 = 1.000\\text{ cm}^3$: kenaikan air $= \\frac{1.000}{1.600} = 0{,}625\\text{ cm}$.'
              },
              {
                subjudul: 'Rumus Luas Permukaan & Panjang Kerangka Kawat',
                konten: 'Luas permukaan adalah total luas seluruh kulit/sisi pembungkus bangun ruang (misalnya luas kertas kado):\n<ul class="ms-word-ul"><li><b>Kubus:</b> $L = 6 \\times s^2$ (jika diketahui volume, cari dulu $s = \\sqrt[3]{V}$!).</li><li><b>Balok:</b> $L = 2 \\times (p \\times l + p \\times t + l \\times t)$</li><li><b>Tabung:</b> $L = 2 \\times \\pi \\times r \\times (r + t)$</li><li><b>Prisma:</b> $L = (2 \\times \\text{Luas Alas}) + (\\text{Keliling Alas} \\times t)$</li><li><b>Limas:</b> $L = \\text{Luas Alas} + \\text{Jumlah Luas Sisi Tegak}$</li><li><b>Kerucut:</b> $L = (\\pi \\times r^2) + (\\pi \\times r \\times s)$ ($s$ = garis pelukis)</li></ul>\n📌 <b>Luas Permukaan Gabungan:</b> Nilainya <b>LEBIH KECIL</b> daripada jumlah luas permukaan terpisah karena <b>sisi yang saling berimpit/menempel tertutup</b>!\n<b>Panjang Kerangka Kawat (Total Rusuk):</b>\n<ul class="ms-word-ul"><li><b>Kerangka Kubus:</b> $12 \\times s$</li><li><b>Kerangka Balok:</b> $4 \\times (p + l + t)$</li></ul>',
                rumus: 'LP Kubus $= 6s^2$  |  LP Balok $= 2(pl + pt + lt)$  |  Kerangka Balok $= 4(p + l + t)$',
                contoh: '• Kardus kubus $V = 1.000\\text{ cm}^3$: $s = \\sqrt[3]{1.000} = 10\\text{ cm}$, kertas kado $= 6 \\times 10^2 = 600\\text{ cm}^2$.\n• Balok $10\\times 5\\times 4\\text{ cm}$: $\\text{LP} = 2(50 + 40 + 20) = 220\\text{ cm}^2$.\n• Kerangka kawat balok $10\\times 8\\times 5\\text{ cm}$: $4 \\times (10 + 8 + 5) = 92\\text{ cm}$.'
              },
              {
                subjudul: 'Jaring-Jaring Bangun Ruang & Kubus Satuan',
                konten: '<b>Komposisi Jaring-Jaring:</b>\n<ul class="ms-word-ul"><li><b>Kubus:</b> 6 persegi kongruen (pada jaring-jaring standar, <b>sisi alas dan tutup yang berhadapan selalu berselang 1 kotak</b>!).</li><li><b>Balok:</b> 3 pasang persegi panjang sama luas.</li><li><b>Prisma Segitiga:</b> 2 segitiga (alas & tutup) + 3 persegi panjang (sisi tegak).</li><li><b>Limas Segi Empat:</b> 1 segiempat (alas) + 4 segitiga (sisi tegak) — BUKAN 5 segitiga!</li><li><b>Tabung:</b> 2 lingkaran identik + 1 persegi panjang (selimut).</li><li><b>Kerucut:</b> 1 lingkaran alas + 1 juring lingkaran (selimut).</li></ul>\n<b>Kubus Satuan $3 \\times 3 \\times 3$ Dicat Seluruh Permukaannya (27 kubus kecil):</b>\n<ul class="ms-word-ul"><li><b>3 sisi tercat</b> = <b>8 kubus</b> (di pojok/sudut).</li><li><b>2 sisi tercat</b> = <b>12 kubus</b> (di tengah 12 rusuk).</li><li><b>1 sisi tercat</b> = <b>6 kubus</b> (tepat di tengah 6 sisi).</li><li><b>0 sisi tercat</b> = <b>1 kubus</b> (di inti bagian dalam; $8+12+6+1=27$).</li></ul>',
                contoh: '• Jaring-jaring 2 lingkaran + 1 persegi panjang membentuk <b>Tabung</b>.\n• Pada deretan kubus 1-2-3-4-5-6, jika kotak 3 adalah alas maka tutupnya berjarak 1 kotak yaitu kotak 5.'
              }
            ],
            contohSoal: {
              soal: 'Sebuah balok berukuran panjang 15 cm, lebar 8 cm, dan tinggi 10 cm. Volume balok adalah...',
              penjelasan: 'V = p × l × t = 15 × 8 × 10 = 1.200 cm³.'
            },
            tipsJuara: 'Semua bangun yang alas dan tutupnya sama (kubus, balok, prisma, tabung) volumenya selalu Luas Alas × Tinggi! Bedakan Volume (isi), Luas Permukaan (kulit luar), dan Kerangka Kawat (total rusuk).',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Sebuah kubus memiliki panjang rusuk 7 cm. Volume kubus tersebut adalah...',
                pilihan: ['196 cm³', '294 cm³', '343 cm³', '441 cm³'],
                jawabanBenar: 2,
                hint: 'Volume Kubus = s³'
              },
              {
                id: 2,
                pertanyaan: 'Banyak rusuk dan sisi pada bangun prisma segitiga berturut-turut adalah...',
                pilihan: ['9 dan 5', '6 dan 5', '9 dan 6', '12 dan 6'],
                jawabanBenar: 0,
                hint: 'Ingat kembali bentuk Prisma Segitiga'
              },
              {
                id: 3,
                pertanyaan: 'Sebuah kaleng berbentuk tabung berjari-jari 7 cm dan tinggi 10 cm. Volume kaleng adalah...',
                pilihan: ['1.540 cm³', '1.450 cm³', '770 cm³', '2.200 cm³'],
                jawabanBenar: 0,
                hint: 'Volume Tabung = π × r² × t'
              }
            ]
          },
          {
            id: 'mtk_9',
            no: 9,
            judul: 'Memahami Kartesius',
            ringkasan: 'Membaca koordinat titik (x, y), pembagian 4 kuadran bidang kartesius, serta menentukan bangun datar dan ukurannya pada bidang kartesius.',
            tujuan: 'Murid mampu menentukan letak titik koordinat & kuadrannya serta menganalisis bangun datar pada bidang koordinat kartesius.',
            konsepKunci: '<b>Unsur Bidang Koordinat:</b>\n<ul class="ms-word-ul"><li>Format Titik: $(x, y)$ | Titik Pusat: $O(0, 0)$</li><li>Nilai $x$ (Absis): Horizontal / Mendatar (Kanan $+$, Kiri $-$)</li><li>Nilai $y$ (Ordinat): Vertikal / Tegak (Atas $+$, Bawah $-$)</li></ul>\n<b>4 Kuadran Kartesius:</b>\n<ul class="ms-word-ul"><li>Kuadran I: $(+, +)$ | Kuadran II: $(-, +)$ | Kuadran III: $(-, -)$ | Kuadran IV: $(+, -)$</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Aturan Menulis Koordinat & 4 Kuadran',
                konten: '<b>Langkah menentukan titik $(x, y)$:</b>\n<ol class="ms-word-ol"><li>Mulai dari titik pusat $O(0,0)$.</li><li>Geser mendatar sepanjang sumbu X ke kanan (+) atau ke kiri (-).</li><li>Geser tegak sepanjang sumbu Y ke atas (+) atau ke bawah (-).</li></ol>\n<b>Letak 4 Kuadran (berlawanan arah jarum jam):</b>\n<ul class="ms-word-ul"><li><b>Kuadran I</b> (kanan atas): $(+, +)$ — contoh: $(2, 3)$.</li><li><b>Kuadran II</b> (kiri atas): $(-, +)$ — contoh: $(-4, 5)$.</li><li><b>Kuadran III</b> (kiri bawah): $(-, -)$ — contoh: $(-3, -2)$.</li><li><b>Kuadran IV</b> (kanan bawah): $(+, -)$ — contoh: $(3, -2)$.</li></ul>',
                rumus: 'Titik P = (x, y)  →  (Sumbu Mendatar, Sumbu Tegak)',
                contoh: '• Titik $(2, 3)$ berada di <b>Kuadran I</b>, sedangkan titik $(-4, 5)$ berada di <b>Kuadran II</b> (bukan Kuadran III karena $y$ positif!).'
              },
              {
                subjudul: 'Membentuk Bangun Datar & Menghitung Ukuran di Kartesius',
                konten: '<b>Cara Menghitung Panjang Sisi dari Dua Titik:</b>\n<ul class="ms-word-ul"><li><b>Garis Mendatar ($y$ sama):</b> Panjang = $x_{\\text{kanan}} - x_{\\text{kiri}}$.</li><li><b>Garis Tegak ($x$ sama):</b> Panjang = $y_{\\text{atas}} - y_{\\text{bawah}}$.</li><li>Setelah panjang sisi didapat, langsung tentukan jenis bangun (persegi, persegi panjang, trapesium sama kaki) serta luas dan kelilingnya!</li></ul>',
                rumus: 'Garis Mendatar: $x_2 - x_1$   |   Garis Tegak: $y_2 - y_1$',
                contoh: '• Titik $A(2,3), B(6,3), C(6,7), D(2,7)$: $AB = 6-2 = 4$, $BC = 7-3 = 4$ ➔ <b>Persegi</b> (Luas = 16, Keliling = 16).\n• Titik $A(-2,3), B(2,3), C(3,-2), D(-3,-2)$: $AB = 2-(-2) = 4$ sejajar $CD = 3-(-3) = 6$ ➔ <b>Trapesium Sama Kaki</b>.'
              }
            ],
            contohSoal: {
              soal: 'Titik A(2, 1), B(6, 1), C(6, 4). Agar ABCD membentuk persegi panjang, koordinat titik D adalah...',
              penjelasan: 'Titik D sejajar dengan A pada sumbu Y (y=4) dan sejajar dengan A pada sumbu X (x=2). Maka koordinat D adalah (2, 4).'
            },
            tipsJuara: 'Ingat abjad: X duluan baru Y! X mendatar (tidur), Y tegak (berdiri)! Kuadran berputar berlawanan jarum jam mulai dari kanan atas (I ➔ II ➔ III ➔ IV).',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Jika titik K terletak 4 satuan ke kanan dari titik O dan 3 satuan ke atas, maka koordinat titik K adalah...',
                pilihan: ['(3, 4)', '(4, 3)', '(-4, 3)', '(4, -3)'],
                jawabanBenar: 1,
                hint: 'Kanan = x positif (+4), atas = y positif (+3). Format: (x, y).'
              },
              {
                id: 2,
                pertanyaan: 'Titik yang memiliki absis -2 dan ordinat 5 ditulis...',
                pilihan: ['(5, -2)', '(-2, 5)', '(-2, -5)', '(2, 5)'],
                jawabanBenar: 1,
                hint: 'Absis adalah x, ordinat adalah y. Format: (absis, ordinat).'
              },
              {
                id: 3,
                pertanyaan: 'Diketahui titik P(1, 2), Q(5, 2), R(3, 6). Jika ketiga titik dihubungkan akan membentuk bangun...',
                pilihan: ['Persegi', 'Segitiga sama kaki', 'Jajar genjang', 'Trapesium'],
                jawabanBenar: 1,
                hint: 'P dan Q berada pada garis mendatar y=2, R berada di tengah-tengah x=3 di atasnya.'
              }
            ]
          },
          {
            id: 'mtk_10',
            no: 10,
            judul: 'Pengelolaan Data',
            ringkasan: 'Statistika dasar: membaca diagram (batang, garis, lingkaran persen & derajat), mean (Rata-rata), median (Nilai Tengah data ganjil & genap), dan modus (Nilai Terbanyak).',
            tujuan: 'Murid mampu membaca diagram serta menghitung nilai rata-rata, median, dan modus kumpulan data.',
            konsepKunci: '<b>3 Ukuran Pemusatan Data:</b>\n<ol class="ms-word-ol"><li><b>Mean (Rata-rata):</b> Jumlah Nilai ÷ Banyak Data</li><li><b>Median (Nilai Tengah):</b> Nilai Tengah setelah data diurutkan (jika jumlah data genap = rata-rata 2 angka tengah)</li><li><b>Modus (Nilai Terbanyak):</b> Nilai yang Paling Sering Muncul</li></ol>\n<b>Diagram Lingkaran:</b>\n<ul class="ms-word-ul"><li>1 lingkaran penuh = <b>$100\\%$</b> (persen) atau <b>$360^\\circ$</b> (derajat; siku-siku $= 90^\\circ = 25\\%$).</li></ul>',
            uraianMateri: [
              {
                subjudul: '3 Ukuran Pemusatan Data',
                konten: '<b>3 Ukuran Pemusatan Data:</b>\n<ol class="ms-word-ol"><li><b>Mean (Rata-rata):</b> $\\frac{\\text{Jumlah nilai}}{\\text{Banyak data}}$ (jika mencari jumlah nilai total: $\\text{Mean} \\times \\text{Banyak data}$).</li><li><b>Median (Nilai Tengah):</b> WAJIB urutkan data dari terkecil ke terbesar. Jika banyak data <b>ganjil</b> ambil 1 angka tengah; jika <b>genap</b> ambil 2 angka tengah lalu bagi 2 ($\\frac{x_1 + x_2}{2}$).</li><li><b>Modus (Nilai Terbanyak):</b> Data dengan frekuensi kemunculan tertinggi (yang ditulis adalah <b>nilainya</b>, bukan jumlah munculnya).</li></ol>',
                rumus: 'Mean = Jumlah Nilai ÷ Banyak Data   |   Median Data Genap = (tengah₁ + tengah₂) ÷ 2',
                contoh: '• Data genap (6 data): 5, 6, 7, 9, 9, 10 (sudah urut). Dua angka tengah adalah 7 dan 9 ➔ Median = $\\frac{7 + 9}{2} = 8$; Modus = 9.'
              },
              {
                subjudul: 'Membaca Diagram Batang, Garis & Diagram Lingkaran (% dan °)',
                konten: '<b>Aturan Membaca Diagram Lingkaran:</b>\n<ul class="ms-word-ul"><li><b>Diagram Persen (%):</b> Total 1 lingkaran penuh = <b>$100\\%$</b>. Sisa bagian = $100\\% - (\\text{jumlah bagian lain})$. Nilai bagian = $\\frac{\\%\\text{ bagian}}{100\\%} \\times \\text{Total Data}$.</li><li><b>Diagram Derajat ($^\\circ$):</b> Total 1 lingkaran penuh = <b>$360^\\circ$</b> (tanda siku-siku $= 90^\\circ = 25\\%$; setengah lingkaran $= 180^\\circ = 50\\%$). Nilai bagian = $\\frac{\\text{Derajat}}{360^\\circ} \\times \\text{Total Data}$.</li><li><b>Selisih / Jumlah Kategori:</b> Cukup kurangkan atau jumlahkan persentasenya, lalu kalikan total data jika ditanya jumlah orang/bendanya.</li></ul>',
                rumus: 'Total Lingkaran = 100% = 360°   |   Nilai Bagian = (% bagian ÷ 100%) × Total Data',
                contoh: '• Hobi siswa: Sepak Bola $40\\%$, Renang $25\\%$, sisanya Membaca. Persentase Membaca $= 100\\% - (40\\% + 25\\%) = 35\\%$. Selisih Sepak Bola dan Renang $= 40\\% - 25\\% = 15\\%$.\n• Jika total 40 siswa, siswa hobi Renang ($25\\%$) $= \\frac{25}{100} \\times 40 = 10$ siswa.'
              }
            ],
            contohSoal: {
              soal: 'Nilai ulangan matematika: 7, 8, 6, 9, 8, 8, 7. Tentukan mean dan modusnya!',
              penjelasan: 'Mean (Rata-rata) = (7+8+6+9+8+8+7) ÷ 7 = 53 ÷ 7 = 7,57.\nModus (Nilai Terbanyak) = 8 (muncul 3 kali).'
            },
            tipsJuara: 'Untuk mencari median, WAJIB urutkan data dari yang terkecil ke terbesar terlebih dahulu! Pada diagram lingkaran, ingat total persen = 100% dan total derajat = 360°.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Data nilai: 6, 7, 8, 8, 9, 10.\nNilai rata-rata (mean) data tersebut adalah...',
                pilihan: ['7,5', '8,0', '8,5', '9,0'],
                jawabanBenar: 1,
                hint: '(6 + 7 + 8 + 8 + 9 + 10) ÷ 6 ='
              },
              {
                id: 2,
                pertanyaan: 'Data berat badan (kg): 32, 35, 30, 32, 34, 32, 35.\nModus dari data tersebut adalah...',
                pilihan: ['30 kg', '32 kg', '34 kg', '35 kg'],
                jawabanBenar: 1,
                hint: 'Nilai yang paling banyak muncul'
              },
              {
                id: 3,
                pertanyaan: 'Median dari data: 5, 8, 6, 9, 7 adalah...',
                pilihan: ['6', '7', '8', '9'],
                jawabanBenar: 1,
                hint: 'Urutkan data terlebih dahulu'
              }
            ]
          },
          {
            id: 'mtk_11',
            no: 11,
            judul: 'Besar Sudut',
            ringkasan: 'Jenis-jenis sudut (lancip, siku-siku, tumpul, lurus, refleks), hubungan antarsudut, sudut segitiga, segi empat, jajar genjang, segi-n beraturan, dan sudut jarum jam.',
            tujuan: 'Murid mampu mengidentifikasi jenis sudut serta menghitung besar sudut yang belum diketahui pada bangun datar maupun jarum jam.',
            konsepKunci: '<b>Jenis Sudut Utama:</b> Lancip, Siku-siku, Tumpul, Lurus, Refleks, Putaran Penuh.\n<b>Total Sudut Bangun Datar:</b>\n<ul class="ms-word-ul"><li>Segitiga: Total $180^\\circ$</li><li>Segi Empat: Total $360^\\circ$ (pada Jajar Genjang: sudut berhadapan sama besar, sudut berdekatan berjumlah $180^\\circ$)</li><li>Segi-$n$ Beraturan: Total $(n - 2) \\times 180^\\circ$</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Klasifikasi Derajat Sudut & Hubungan Antarsudut',
                konten: '<b>Jenis-Jenis Sudut & Pasangan Sudut:</b>\n<ul class="ms-word-ul"><li><b>Berpenyiku (Komplemen):</b> 2 sudut berjumlah $90^\\circ$.</li><li><b>Berpelurus (Suplemen):</b> 2 sudut membentuk garis lurus, jumlahnya $180^\\circ$.</li><li><b>Bertolak Belakang:</b> 2 sudut saling membelakangi selalu <b>sama besar</b>.</li></ul>',
                rumus: 'Sudut Lancip : 0° < x < 90°\nSudut Siku-siku : 90°\nSudut Tumpul : 90° < x < 180°\nSudut Lurus : 180°\nSudut Refleks : 180° < x < 360°\nPutaran Penuh : 360°'
              },
              {
                subjudul: 'Aturan Sudut Segitiga, Segi Empat, Jajar Genjang & Segi-n',
                konten: '<b>Kaidah Total Sudut Bangun Datar:</b>\n<ul class="ms-word-ul"><li><b>Sudut Segitiga:</b> $\\angle A + \\angle B + \\angle C = 180^\\circ$ (segitiga siku-siku punya 1 sudut $90^\\circ$).</li><li><b>Sudut Segi Empat:</b> Jumlah keempat sudutnya SELALU <b>$360^\\circ$</b> (bukan $180^\\circ$!).</li><li><b>Sudut Jajar Genjang ($KLMN$):</b> Sudut berhadapan sama besar ($\\angle K = \\angle M$, $\\angle L = \\angle N$), sedangkan dua sudut berdekatan berjumlah $180^\\circ$ ($\\angle K + \\angle L = 180^\\circ$).</li><li><b>Segi-$n$ Beraturan:</b> Total seluruh sudut $= (n - 2) \\times 180^\\circ$, dan besar tiap satu sudut $= \\frac{(n - 2) \\times 180^\\circ}{n}$.</li></ul>',
                rumus: 'Segitiga = 180°  |  Segi Empat = 360°  |  Segi-$n$ = $(n - 2) \\times 180^\\circ$',
                contoh: '• Jajar genjang $KLMN$ dengan $\\angle K = 60^\\circ$: maka $\\angle M = 60^\\circ$ dan $\\angle L = \\angle N = 180^\\circ - 60^\\circ = 120^\\circ$.\n• Segi delapan ($n=8$) beraturan: total $= (8-2) \\times 180^\\circ = 1.080^\\circ$. Tiap sudut $= 1.080^\\circ \\div 8 = 135^\\circ$.'
              },
              {
                subjudul: 'Menghitung Sudut Jarum Jam',
                konten: 'Satu lingkaran jam penuh bernilai $360^\\circ$ yang dibagi menjadi 12 angka:\n<ul class="ms-word-ul"><li><b>Jam Tepat (Menit 00):</b> Setiap 1 lompatan angka = $360^\\circ \\div 12 = 30^\\circ$.</li><li><b>Jam Bermenit:</b> Setiap 1 menit, jarum panjang bergerak $6^\\circ$ dan jarum pendek bergeser $0{,}5^\\circ$ (pada 03.30, jarum pendek berada tepat di antara 3 dan 4!).</li></ul>',
                rumus: '1 lompatan angka jam = 30°   |   1 menit: jarum panjang = 6°, jarum pendek = 0,5°',
                contoh: '• Pukul 03.00: 3 lompatan angka $= 3 \\times 30^\\circ = 90^\\circ$.\n• Pukul 03.30: jarum panjang di 6, jarum pendek di 3,5 ➔ jarak $2{,}5$ angka $= 2{,}5 \\times 30^\\circ = 75^\\circ$.'
              }
            ],
            contohSoal: {
              soal: 'Sebuah segitiga memiliki dua sudut berukuran 55° dan 65°. Besar sudut ketiga adalah...',
              penjelasan: 'Sudut ketiga = 180° - (55° + 65°) = 180° - 120° = 60°.'
            },
            tipsJuara: 'Sudut pada jarum jam: tiap lompatan 1 angka (5 menit) bernilai 30° (360° ÷ 12 = 30°)! Ingat juga: total sudut segi empat selalu 360°.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Sudut yang besarnya 125° termasuk jenis sudut...',
                pilihan: ['Lancip', 'Siku-siku', 'Tumpul', 'Refleks'],
                jawabanBenar: 2,
                hint: 'Sudut berada diantara 90° dan 180°'
              },
              {
                id: 2,
                pertanyaan: 'Segitiga siku-siku memiliki salah satu sudut 40°. Besar sudut lainnya adalah...',
                pilihan: ['40°', '50°', '60°', '90°'],
                jawabanBenar: 1,
                hint: 'Segitiga siku-siku memiliki satu sudut 90°. Sudut ketiga = 180° - 90° - 40°'
              },
              {
                id: 3,
                pertanyaan: 'Sudut terkecil yang dibentuk oleh kedua jarum jam pada pukul 03.00 adalah...',
                pilihan: ['45°', '60°', '90°', '120°'],
                jawabanBenar: 2,
                hint: 'Pukul 03.00 jarum panjang di 12 dan pendek di 3'
              }
            ]
          },
          {
            id: 'mtk_12',
            no: 12,
            judul: 'Penaksiran Ukuran',
            ringkasan: 'Teknik pembulatan bilangan bulat/desimal/pecahan, taksiran operasi hitung, estimasi biaya, serta penalaran jumlah dan selisih bilangan.',
            tujuan: 'Murid mampu memperkirakan dan menaksir hasil perhitungan numerik, estimasi biaya, serta penalaran bilangan secara cepat dan logis.',
            konsepKunci: '<b>Aturan Pembulatan:</b>\n<ul class="ms-word-ul"><li>Angka &lt; 5 (0, 1, 2, 3, 4): Bulat ke Bawah</li><li>Angka ≥ 5 (5, 6, 7, 8, 9): Bulat ke Atas</li></ul>\n<b>Trik Jumlah & Selisih Dua Bilangan ($A + B$ dan $A - B$):</b>\n<ul class="ms-word-ul"><li>Bilangan Besar $A = (\\text{Jumlah} + \\text{Selisih}) \\div 2$ | Bilangan Kecil $B = (\\text{Jumlah} - \\text{Selisih}) \\div 2$</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Macam-Macam Taksiran & Pembulatan Desimal/Pecahan',
                konten: '<b>3 Jenis Taksiran Operasi:</b>\n<ul class="ms-word-ul"><li><b>Taksiran Atas:</b> Semua bilangan dibulatkan ke atas.</li><li><b>Taksiran Bawah:</b> Semua bilangan dibulatkan ke bawah.</li><li><b>Taksiran Terbaik (Umum):</b> Mengikuti kaidah matematika (≥ 5 ke atas, &lt; 5 ke bawah).</li></ul>\n<b>Pembulatan Desimal & Pecahan:</b>\n<ul class="ms-word-ul"><li><b>Desimal ke satuan terdekat:</b> lihat angka pertama di belakang koma ($4{,}7 \\to 5$; $4{,}3 \\to 4$).</li><li><b>Pecahan ke satuan terdekat:</b> jika pembilang $\\ge$ setengah penyebut, bulatkan ke atas ($2\\frac{3}{4} \\to 3$; $2\\frac{1}{5} \\to 2$).</li></ul>',
                rumus: 'Angka < 5 ➔ bulat ke bawah   |   Angka ≥ 5 ➔ bulat ke atas'
              },
              {
                subjudul: 'Estimasi Biaya & Penalaran Jumlah-Selisih Bilangan',
                konten: '<b>2 Strategi Pemecahan Masalah HOTS:</b>\n<ul class="ms-word-ul"><li><b>Estimasi Biaya Luas/Paket:</b> Hitung dulu luas atau total beratnya, lalu kalikan dengan harga per satuan (misal biaya rumput taman atau ongkir per kg).</li><li><b>Mencari 2 Bilangan dari Jumlah & Selisih:</b> Jika diketahui $A + B = J$ dan $A - B = S$, maka bilangan besar $A = \\frac{J + S}{2}$ dan bilangan kecil $B = \\frac{J - S}{2}$.</li></ul>',
                rumus: '$A = \\frac{\\text{Jumlah} + \\text{Selisih}}{2}$   |   $B = \\frac{\\text{Jumlah} - \\text{Selisih}}{2}$',
                contoh: '• Jumlah dua bilangan 60, selisihnya 12: $A = (60+12) \\div 2 = 36$, $B = (60-12) \\div 2 = 24$. Hasil kalinya $= 36 \\times 24 = 864$.\n• Taman lingkaran luas $154\\text{ m}^2$ dengan biaya rumput Rp50.000/$\\text{m}^2$: estimasi biaya $= 154 \\times 50.000 = \\text{Rp}7.700.000$.'
              }
            ],
            contohSoal: {
              soal: 'Taksiran terbaik ke puluhan terdekat dari 47 × 23 adalah...',
              penjelasan: '47 dibulatkan ke puluhan terdekat menjadi 50\n23 dibulatkan menjadi 20\nTaksiran = 50 × 20 = 1.000'
            },
            tipsJuara: 'Bulatkan terlebih dahulu masing-masing bilangan sebelum mengalikan atau membaginya!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Hasil pembulatan bilangan 3.648 ke ratusan terdekat adalah...',
                pilihan: ['3.600', '3.650', '3.700', '4.000'],
                jawabanBenar: 0,
                hint: 'Perhatikan angka puluhan (4). Karena 4 < 5, maka dibulatkan kebawah'
              },
              {
                id: 2,
                pertanyaan: 'Taksiran terbaik dari 189 + 312 ke ratusan terdekat adalah...',
                pilihan: ['400', '500', '600', '700'],
                jawabanBenar: 1,
                hint: '189 dibulatkan jadi 200, 312 dibulatkan jadi 300'
              },
              {
                id: 3,
                pertanyaan: 'Taksiran terbaik dari 82 : 19 ke puluhan terdekat adalah...',
                pilihan: ['3', '4', '5', '6'],
                jawabanBenar: 1,
                hint: '82 dibulatkan jadi 80, 19 dibulatkan jadi 20'
              }
            ]
          }
        ]
      }
    ]
  },
  bahasa_indonesia: {
    title: 'Bahasa Indonesia',
    icon: 'BookOpen',
    deskripsi: '21 topik Bahasa Indonesia: ejaan, tata bahasa, kosakata, sastra, dan membaca pemahaman.',
    elemen: [
      {
        id: 'bi_ejaan_tatabahasa',
        namaElemen: '1. Ejaan, Tanda Baca & Tata Bahasa',
        deskripsi: 'Kaidah penulisan baku PUEBI/EYD, kata depan, tanda baca, imbuhan, frasa, dan kalimat.',
        bab: [
          {
            id: 'bi_1',
            no: 1,
            judul: 'Penulisan Huruf Kapital',
            ringkasan: 'Kaidah pemakaian huruf kapital pada awal kalimat, nama diri, geografi, hari/bulan, sapaan, serta pengecualian yang tidak memakai huruf kapital sesuai EYD.',
            tujuan: 'Murid mampu menggunakan dan menyunting huruf kapital secara tepat sesuai kaidah EYD.',
            konsepKunci: '<b>Penggunaan Huruf Kapital:</b>\n<ul class="ms-word-ul"><li>Awal Kalimat & Awal Petikan Langsung</li><li>Nama Orang & Gelar (dr. Wahidin Sudirohusodo)</li><li>Nama Geografi Spesifik (Sungai Musi, Kota Bandung, Selat Sunda)</li><li>Nama Hari, Bulan & Hari Raya (hari Senin, bulan Agustus, Idulfitri)</li><li>Bangsa, Suku & Bahasa</li></ul>\n<b>BUKAN Huruf Kapital (Tetap Huruf Kecil):</b>\n<ul class="ms-word-ul"><li>Kata "hari/bulan/kota" di tengah kalimat (<i>pada hari Senin</i>, <i>kota Bandung</i>)</li><li>Nama jenis/buah/makanan (<i>gula jawa, jeruk bali, pisang ambon, kunci inggris</i>)</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Aturan Penting Huruf Kapital',
                konten: '<b>Area Wajib Huruf Kapital (EYD V):</b>\n<ul class="ms-word-ul"><li><b>Huruf pertama awal kalimat & petikan langsung:</b> <i>Dia membaca buku.</i> | <i>Ibu berkata, "Ayo belajar!"</i></li><li><b>Nama orang, julukan & gelar:</b> <i>Amir Hamzah, Haji Agus Salim, dr. Wahidin Sudirohusodo.</i></li><li><b>Nama geografi yang diikuti nama diri:</b> <i>Sungai Musi, Danau Toba, Selat Sunda, Pulau Bali.</i></li><li><b>Nama hari, bulan & hari raya:</b> <i>hari Senin, bulan Agustus, Idulfitri</i> (kata "hari" & "bulan" tetap huruf kecil!).</li></ul>\n📌 <b>PENTING (Pengecualian):</b> Nama jenis/buah yang memakai nama daerah (<i>gula jawa, jeruk bali</i>) serta kata geografi tanpa nama khusus (<i>berenang di sungai</i>) ditulis huruf kecil.'
              }
            ],
            contohSoal: {
              soal: 'Perbaiki kalimat: "pada hari senin, paman pergi ke kota bandung."',
              penjelasan: 'Huruf kapital dipakai pada awal kalimat (Pada), nama hari (Senin), dan nama kota (Bandung) : <b>"Pada hari Senin, paman pergi ke kota Bandung."</b>'
            },
            tipsJuara: 'Nama jenis/buah tidak memakai kapital (jeruk bali, pisang ambon, gula jawa, kunci inggris), dan kata "hari/bulan/kota" di tengah kalimat tetap huruf kecil!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Penulisan huruf kapital yang benar adalah...',
                pilihan: [
                  'Presiden joko widodo berkunjung ke papua.',
                  'Ibu membeli gula Jawa di pasar.',
                  'Upacara kemerdekaan diadakan pada hari Senin.',
                  'Kami berenang di sungai musi.'
                ],
                jawabanBenar: 2,
                hint: 'Nama hari diawali huruf kapital.'
              },
              {
                id: 2,
                pertanyaan: 'Manakah nama geografi yang ditulis secara tepat?',
                pilihan: ['gunung Merapi', 'Danau toba', 'Selat Sunda', 'pulau Madura'],
                jawabanBenar: 2,
                hint: 'Keduanya harus diawali kapital'
              },
              {
                id: 3,
                pertanyaan: 'Penulisan nama dan gelar yang benar adalah...',
                pilihan: ['dr. Wahidin Sudirohusodo', 'Dr. wahidin Sudirohusodo', 'dr. wahidin sudirohusodo', 'Dr. Wahidin sudirohusodo'],
                jawabanBenar: 0,
                hint: 'dokter ditulis dr. ; sedangkan Dr. adalah untuk penulisan gelar S3 (Doktor)'
              }
            ]
          },
          {
            id: 'bi_2',
            no: 2,
            judul: 'Penulisan Kata Depan: dari, di, ke',
            ringkasan: 'Membedakan penulisan kata depan (dipisah) dengan awalan di- dan ke- (digabung).',
            tujuan: 'Murid mampu membedakan kata depan tempat dan awalan pembentuk kata kerja pasif.',
            konsepKunci: '<b>-> Kata Depan (Dipisah untuk Tempat/Arah):</b>\n<span style="background-color: rgb(254, 240, 138); padding: 1px 5px; border-radius: 4px; color: rgb(30, 41, 59)">di sekolah | di lapangan | ke pasar | ke atas | dari rumah | di meja | ke perpustakaan</span>\n<b>-> Awalan Kata Kerja (Serangkai / Digabung):</b>\n<span style="background-color: rgb(254, 240, 138); padding: 1px 5px; border-radius: 4px; color: rgb(30, 41, 59)">dimakan | diwajibkan | ditulis | dibaca | dipajang | disiram | dikirim</span>',
            uraianMateri: [
              {
                subjudul: 'Uji Sederhana "Bisa Diganti Me-"',
                konten: '📌 <b>PENTING:</b> Jika kata tersebut bisa diganti dengan awalan "me-", maka itu adalah awalan kata kerja pasif sehingga <b>DITULIS SERANGKAI</b>.\n<ul class="ms-word-ul"><li><b>Awalan Kata Kerja (Digabung):</b> <i>dimakan → memakan</i>, <i>diwajibkan → mewajibkan</i>, <i>disimpan → menyimpan</i>, <i>dipajang → memajang</i>.</li><li><b>Kata Depan Tempat/Arah (Dipisah):</b> <i>di sekolah</i>, <i>di lapangan</i>, <i>di atas</i>, <i>ke pasar</i>, <i>dari kantor</i> — tidak bisa diubah menjadi "menyekolah" atau "melapangan".</li><li><b>Khusus kata "keluar":</b> Lawan kata "masuk" ditulis serangkai (<i>Ia keluar rumah</i>), sedangkan arah ditulis dipisah (<i>pergi ke luar kota</i>).</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Tentukan penulisan: "Buku itu di simpan di atas meja oleh Budi."',
              penjelasan: '"di simpan" salah karena kata kerja (harus "disimpan"). "di atas" benar karena menunjukkan posisi/tempat.'
            },
            tipsJuara: 'Jika setelah kata "di/ke/dari" adalah kata tempat/arah (atas, bawah, rumah, lapangan, sekolah), maka <b>WAJIB DIPISAH!</b>',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Penulisan kata depan yang benar terdapat pada kalimat...',
                pilihan: [
                  'Adik sedang belajar dikamar tidur.',
                  'Ayah baru saja pulang dari kantor.',
                  'Surat itu dimasukan kedalam amplop.',
                  'Ibu pergi kepasar membeli sayur.'
                ],
                jawabanBenar: 1,
                hint: 'kantor adalah kata tempat.'
              },
              {
                id: 2,
                pertanyaan: 'Kata berawalan "di-" yang ditulis dengan benar adalah...',
                pilihan: ['didapur', 'di baca', 'dilarang', 'di lemari'],
                jawabanBenar: 2,
                hint: 'awalan yang bisa diganti menggunakan "me-" harus digabung'
              },
              {
                id: 3,
                pertanyaan: 'Kalimat berikut yang tepat penulisannya adalah...',
                pilihan: [
                  'Lukisan itu di pajang didinding.',
                  'Lukisan itu dipajang di dinding.',
                  'Lukisan itu dipajang didinding.',
                  'Lukisan itu di pajang di dinding.'
                ],
                jawabanBenar: 1,
                hint: 'bedakan kata kerja dan kata tempat'
              }
            ]
          },
          {
            id: 'bi_3',
            no: 3,
            judul: 'Pemakaian Tanda Baca',
            ringkasan: 'Fungsi dan kaidah pemakaian tanda titik (.), koma (,), titik dua (:), tanda petik ("..."), dan tanda tanya/seru (?/!).',
            tujuan: 'Murid mampu menempatkan serta menilai ketepatan tanda baca dalam kalimat langsung, rincian, seruan, dan penutup.',
            konsepKunci: '<b>6 Macam Tanda Baca Pokok:</b>\n<ul class="ms-word-ul"><li>Titik (.)</li><li>Koma (,)</li><li>Titik Dua (:)</li><li>Tanda Petik ("...")</li><li>Tanda Seru (!)</li><li>Tanda Tanya (?)</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Fungsi Tanda Baca Utama',
                konten: '<b>Tanda baca ini digunakan ketika:</b>\n<ul class="ms-word-ul"><li><b>Titik (.):</b> Akhir kalimat pernyataan, pemisah jam & menit (07.30), singkatan (<i>Jl. Sudirman</i>).</li><li><b>Koma (,):</b> Rincian (<i>buku, pensil, dan tas</i>), setelah kata seru (<i>Wow, indah sekali!</i>), sebelum kata hubung pertentangan (<i>tetapi, sedangkan, melainkan</i>).</li><li><b>Petik ("..."):</b> Kalimat langsung. Tanda tanya/seru diletakkan <b>di dalam</b> tanda petik (<i>"Kapan kita berangkat?" tanya Doni.</i>).</li><li><b>Titik Dua (:):</b> Digunakan di akhir kalimat lengkap jika diikuti rincian atau penjelasan. <i>Contoh benar:</i> Kita memerlukan perabot rumah tangga: kursi, meja, dan lemari.</li><li><b>Tanda Seru (!):</b> Akhir kalimat perintah atau kalimat seruan/kagum (<i>"Wow, indah sekali pemandangan ini!"</i> — bukan tanda tanya!).</li><li><b>Tanda Tanya (?):</b> Akhir kalimat tanya (<i>"Kapan kamu berangkat ke Jakarta?"</i>).</li></ul>\n📌 <b>PENTING (Jebakan Titik Dua):</b> Tanda titik dua (:) <b>TIDAK BOLEH</b> diletakkan langsung di antara kata kerja dan objeknya! Contoh salah: <i>"Ibu membeli: apel, jeruk, dan mangga."</i> → Seharusnya: <i>"Ibu membeli apel, jeruk, dan mangga."</i>'
              }
            ],
            contohSoal: {
              soal: 'Perbaiki kalimat: "Ibu membeli : apel mangga dan jeruk"',
              penjelasan: 'Hapus tanda titik dua setelah "membeli" (karena rincian berupa objek langsung) dan beri koma di antara rincian serta titik di akhir: <b>"Ibu membeli apel, mangga, dan jeruk."</b>'
            },
            tipsJuara: 'Dalam rincian bahasa Indonesia baku, sebelum kata "dan" wajib diberi tanda koma (contoh: A, B, dan C)! Dan jangan pernah taruh titik dua (:) tepat setelah kata kerja seperti "membeli".',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Penggunaan tanda baca yang benar terdapat pada kalimat...',
                pilihan: [
                  'Ibu membeli bayam, wortel, dan tomat.',
                  'Ibu membeli bayam wortel dan tomat.',
                  'Ibu membeli bayam, wortel dan tomat.',
                  'Ibu membeli: bayam, wortel, dan tomat'
                ],
                jawabanBenar: 0,
                hint: 'Rincian baku menggunakan koma sebelum konjungsi "dan".'
              },
              {
                id: 2,
                pertanyaan: 'Penulisan kalimat langsung yang tepat adalah...',
                pilihan: [
                  '"Kapan kita berangkat"? tanya Doni.',
                  '"Kapan kita berangkat?" tanya Doni.',
                  '"Kapan kita berangkat?" Tanya Doni.',
                  'Kapan kita berangkat? "tanya Doni."'
                ],
                jawabanBenar: 1,
                hint: 'Tanda tanya berada di dalam tanda petik penutup, dan kata "tanya" berhuruf kecil.'
              },
              {
                id: 3,
                pertanyaan: 'Tanda titik dua (:) dipakai secara tepat pada kalimat...',
                pilihan: [
                  'Kita memerlukan: kursi, meja, dan lemari.',
                  'Alat yang diperlukan: kuas, kanvas, dan cat air.',
                  'Ayah membaca: koran.',
                  'Saya suka: buah mangga.'
                ],
                jawabanBenar: 1,
                hint: 'Titik dua digunakan jika didahului pernyataan pengantar lengkap.'
              }
            ]
          },
          {
            id: 'bi_4',
            no: 4,
            judul: 'Kata Berimbuhan',
            ringkasan: 'Morfologi awalan (me-, ber-, di-, ter-), akhiran (-an, -kan, -i), cara menentukan kata dasar, serta peluluhan fonem K, T, S, P.',
            tujuan: 'Murid mampu membentuk kata berimbuhan dengan tepat, menentukan kata dasar, dan memahami kaidah peluluhan K-T-S-P.',
            konsepKunci: '<b>Kaidah Luluh Huruf K-T-S-P:</b>\n<ul class="ms-word-ul"><li><b>K</b> ➔ meng- (karang ➔ mengarang)</li><li><b>T</b> ➔ men- (tulis ➔ menulis)</li><li><b>S</b> ➔ meny- (sapu ➔ menyapu)</li><li><b>P</b> ➔ mem- (potong ➔ memotong)</li></ul>\n<b>Cara Menemukan Kata Dasar:</b> Lepaskan awalan & akhiran (<i>menggoreng</i> = meN- + <b>goreng</b>; <i>penglihatan</i> = peng-...-an + <b>lihat</b>).',
            uraianMateri: [
              {
                subjudul: 'Kaidah Peluluhan K-T-S-P',
                konten: '<b>4 Pola Peluluhan K-T-S-P</b> (jika huruf kedua berupa huruf vokal):\n<ul class="ms-word-ul"><li><b>K</b> ➔ meng- (<i>karang ➔ mengarang</i>)</li><li><b>T</b> ➔ men- (<i>tulis ➔ menulis</i>, <i>tampar ➔ menampar</i>)</li><li><b>S</b> ➔ meny- (<i>sapu ➔ menyapu</i>)</li><li><b>P</b> ➔ mem- (<i>potong ➔ memotong</i>, <i>pesona ➔ memesona</i>, <i>pengaruh ➔ memengaruhi</i>)</li></ul>'
              },
              {
                subjudul: 'Pengecualian Gugus Konsonan & Menemukan Kata Dasar',
                konten: '<b>1. Pengecualian Tidak Luluh:</b>\nApabila kata dasar diawali <b>2 huruf konsonan berurutan</b> (gugus konsonan seperti <i>kr-, tr-, pr-, sp-</i>), maka huruf pertamanya <b>tidak luluh</b>:\n<ul class="ms-word-ul"><li><i>kritik ➔ mengkritik</i></li><li><i>traktir ➔ mentraktir</i></li><li><i>transfer ➔ mentransfer</i></li><li><i>praktik ➔ mempraktikkan</i></li></ul>\n<b>2. Jenis Imbuhan & Mencari Kata Dasar:</b>\n<ul class="ms-word-ul"><li><b>4 Jenis Imbuhan:</b> Awalan (<i>me-, ber-, di-, ter-</i>), Akhiran (<i>-an, -kan, -i</i>), Sisipan (<i>-el-, -em-, -er-</i>), Gabungan/Konfiks (<i>peng-...-an, me-...-kan</i>).</li><li><b>Mencari Kata Dasar:</b> Kupas seluruh imbuhan sampai tersisa bentuk asal bermakna (<i>menggoreng ➔ <b>goreng</b></i>; <i>penglihatan ➔ <b>lihat</b></i>; <i>diwajibkan ➔ <b>wajib</b></i>).</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Bentuk kata yang benar dari me- + pesona adalah...',
              penjelasan: 'Huruf P luluh menjadi m karena huruf kedua adalah huruf vokal (e): memesona (bukan mempesona).'
            },
            tipsJuara: 'Ingat kaidah: K, T, S, P luluh jika huruf keduanya vokal (memesona, menampar, menyapu)! Untuk mencari kata dasar, kupas awalan dan akhirannya.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Bentuk kata yang baku menurut KBBI adalah...',
                pilihan: ['Mempesona', 'Menampar', 'Mempersilahkan', 'Menterjemahkan'],
                jawabanBenar: 1,
                hint: 'Peluluhan fonem t'
              },
              {
                id: 2,
                pertanyaan: 'Awalan me- pada kata "mengkritik" tidak mengalami peluluhan karena...',
                pilihan: [
                  'Kata dasar diawali dua huruf konsonan (kr-)',
                  'Merupakan kata serapan',
                  'Termasuk kata benda',
                  'Kata dasar berawalan huruf k'
                ],
                jawabanBenar: 0,
                hint: 'Kata yang diawali 2 huruf konsonan tidak mengalami peluluhan.'
              },
              {
                id: 3,
                pertanyaan: 'Kata dasar dari kata berimbuhan "penglihatan" adalah...',
                pilihan: ['Kelihatan', 'Lihat', 'Melihat', 'Hati'],
                jawabanBenar: 1,
                hint: 'kata dasar adalah kata sebelum ditambah imbuhan, imbuhan yang dipakai disini adalah peng- -an'
              }
            ]
          },
          {
            id: 'bi_5',
            no: 5,
            judul: 'Frasa (Kelompok Kata)',
            ringkasan: 'Gabungan dua kata atau lebih yang bersifat nonpredikatif dan menduduki satu fungsi kalimat.',
            tujuan: 'Murid mampu mengidentifikasi frasa nominal, verbal, dan adjektival dalam kalimat.',
            konsepKunci: '<b>3 Macam Frasa Bahasa Indonesia:</b>\n<ul class="ms-word-ul"><li>Frasa Nominal (Inti Benda)</li><li>Frasa Verbal (Inti Kerja)</li><li>Frasa Adjektival (Inti Sifat)</li></ul>\n<i>Frasa tidak memiliki predikat sendiri.</i>\nContoh: "buku cerita tebal", "sedang makan siang".',
            uraianMateri: [
              {
                subjudul: 'Jenis-Jenis Frasa',
                konten: '<b>3 Kelompok Frasa:</b>\n<ul class="ms-word-ul"><li><b>Frasa Nominal:</b> Inti berupa kata benda (<i>rumah besar, sepatu baru, buku tulis baru</i>).</li><li><b>Frasa Verbal:</b> Inti berupa kata kerja (<i>sedang tidur, sedang belajar, akan berangkat</i>).</li><li><b>Frasa Adjektival:</b> Inti berupa kata sifat (<i>sangat pandai, sangat ramah, agak mahal</i>).</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Pada kalimat "Kakak memakai baju baru", manakah yang merupakan frasa?',
              penjelasan: '"baju baru" adalah frasa nominal yang menduduki jabatan objek.'
            },
            tipsJuara: 'Frasa tidak boleh mengandung Subjek + Predikat utuh (karena itu sudah menjadi klausa/kalimat)!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Kelompok kata di bawah ini yang merupakan frasa adalah...',
                pilihan: ['Ibu memasak', 'Buku tulis baru', 'Adik menangis', 'Burung terbang'],
                jawabanBenar: 1,
                hint: 'frasa nominal (benda)'
              },
              {
                id: 2,
                pertanyaan: 'Frasa "sedang belajar" termasuk ke dalam jenis frasa...',
                pilihan: ['Nominal', 'Verbal', 'Adjektival', 'Numeralia'],
                jawabanBenar: 1,
                hint: 'Kata intinya adalah "belajar" yang merupakan kata kerja.'
              },
              {
                id: 3,
                pertanyaan: 'Contoh frasa adjektival adalah...',
                pilihan: ['Rumah mewah', 'Sangat ramah', 'Tiga ekor', 'Di sekolah'],
                jawabanBenar: 1,
                hint: 'adjektival adalah kata sifat.'
              }
            ]
          },
          {
            id: 'bi_6',
            no: 6,
            judul: 'Makna Kata',
            ringkasan: 'Makna denotatif (sebenarnya), konotatif (kiasan), analogi, serta pilihan kata sensorik dan pembangun suasana dalam bacaan.',
            tujuan: 'Murid mampu membedakan makna sebenarnya dan makna kiasan serta menganalisis tujuan pilihan kata penulis dalam bacaan.',
            konsepKunci: '<b>2 Kategori Makna Kata:</b>\n<ul class="ms-word-ul"><li><b>Denotatif:</b> Makna Lugas / Sebenarnya</li><li><b>Konotatif:</b> Makna Kiasan / Nilai Rasa Tambahan</li></ul>\n<b>Pilihan Kata Khusus Penulis:</b>\n<ul class="ms-word-ul"><li><b>Kosakata Sensorik</b> (pancaindra: <i>keemasan, renyah, harum</i>)</li><li><b>Kosakata Suasana</b> (<i>terbengkalai, lapuk</i> = seram; <i>tenang, serius</i> = khidmat)</li><li><b>Analogi / Perumpamaan</b> (<i>terumbu karang = hutan hujan tropis di bawah laut</i>)</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Contoh Denotatif vs Konotatif',
                konten: '<b>Perbandingan Makna:</b>\n<ul class="ms-word-ul"><li><b>Denotatif (Makna Sebenarnya / Lugas):</b><br /><i>Contoh:</i> Ibu memotong <i>ekor kambing</i> (ekor hewan sebenarnya).</li><li><b>Konotatif (Makna Kiasan / Perumpamaan):</b><br /><i>Contoh:</i> Budi menjadi <i>ekor dalam kelompok itu</i> (orang yang selalu mengekor/mengikuti); sarapan adalah <i>fondasi energi</i> (dasar tenaga beraktivitas).</li></ul>'
              },
              {
                subjudul: 'Pilihan Kata Sensorik, Pembangun Suasana & Analogi',
                konten: '<b>Tujuan Penulis Memilih Kata Tertentu:</b>\n<ul class="ms-word-ul"><li><b>Kosakata Sensorik (Pancaindra):</b> Kata seperti <i>karamel keemasan</i> (penglihatan), <i>renyah</i> (perabaan/pengecapan), dan <i>aroma harum</i> (penciuman) dipakai agar pembaca seolah melihat dan merasakannya langsung.</li><li><b>Kosakata Pembangun Suasana:</b> Kata <i>terbengkalai, lapuk, berderit</i> membangun suasana seram/misterius; kata <i>tenang, serius</i> membangun suasana fokus.</li><li><b>Analogi (Perumpamaan):</b> Membandingkan konsep rumit dengan hal yang akrab (misal <i>"terumbu karang adalah hutan hujan tropis di bawah laut"</i>) agar pembaca membayangkan kekayaan hayatinya.</li><li><b>Kata Kontras & Kuat:</b> Pada slogan (<i>"Jadilah Pahlawan, Bukan Penjahat!"</i>), kata berlawanan dipakai untuk menegaskan pilihan moral yang benar.</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Contoh kalimat yang bermakna konotatif adalah...',
              penjelasan: '"Ia menjadi <i>kambing hitam</i> dalam masalah itu."\nKambing hitam di sini bermakna orang yang disalahkan.'
            },
            tipsJuara: 'Perhatikan konteks kalimat: jika tidak masuk akal secara fisik, artinya kata tersebut bermakna konotatif/kiasan!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Kalimat berikut yang mengandung kata bermakna denotatif adalah...',
                pilihan: [
                  'Tangan kanannya terluka kena pisau.',
                  'Pak RT adalah tangan kanan kepala desa.',
                  'Ia memiliki hati yang dingin.',
                  'Masalah itu diselesaikan dengan kepala dingin.'
                ],
                jawabanBenar: 0,
                hint: 'Kalimat yang bermakna sebenarnya'
              },
              {
                id: 2,
                pertanyaan: 'Makna kata "bintang kelas" adalah...',
                pilihan: ['Benda langit di kelas', 'Siswa terpandai di kelas', 'Lampu hiasan kelas', 'Ketua kelas'],
                jawabanBenar: 1,
                hint: 'Bintang melambangkan keunggulan atau kecemerlangan prestasi.'
              },
              {
                id: 3,
                pertanyaan: 'Kata "banting tulang" bermakna kiasan yang berarti...',
                pilihan: [
                  'Bekerja keras tanpa mengenal lelah',
                  'Melakukan pekerjaan yang berbahaya',
                  'Berpindah-pindah tempat kerja',
                  'Menyerahkan seluruh harta benda'
                ],
                jawabanBenar: 0,
                hint: 'Ungkapan ini menggambarkan usaha seseorang saat mencari nafkah dengan sekuat tenaga'
              }
            ]
          },
          {
            id: 'bi_7',
            no: 7,
            judul: 'Ungkapan',
            ringkasan: 'Kumpulan ungkapan tradisional (idiom) dan peribahasa populer bahasa Indonesia beserta arti dan penerapannya dalam cerita.',
            tujuan: 'Murid memahami arti ungkapan (idiom) dan peribahasa populer yang sering muncul pada soal cerita TKA SD.',
            konsepKunci: '<b>Bedanya Ungkapan vs Peribahasa:</b>\n<ul class="ms-word-ul"><li><b>Ungkapan (Idiom):</b> Gabungan 2–3 kata bermakna kiasan (<i>Buah tangan</i> = Oleh-oleh; <i>Buah bibir</i> = Bahan pembicaraan; <i>Kutu buku</i> = Gemar membaca; <i>Ringan tangan</i> = Suka menolong).</li><li><b>Peribahasa:</b> Kalimat utuh berisi nasihat atau perumpamaan (<i>"Sedikit demi sedikit, lama-lama menjadi bukit"</i>).</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Daftar Ungkapan Populer TKA SD',
                konten: '<b>Hafalkan</b> makna ungkapan tradisional yang sering muncul pada soal cerita:\n<ul class="ms-word-ul"><li><b>Buah tangan</b> = Oleh-oleh | <b>Buah bibir</b> = Bahan pembicaraan</li><li><b>Kutu buku</b> = Gemar membaca | <b>Ringan tangan</b> = Suka menolong</li><li><b>Banting tulang / Mandi keringat</b> = Bekerja sangat keras</li><li><b>Lapang dada</b> = Ikhlas / Sabar | <b>Kepala dingin</b> = Tenang / tidak emosi</li><li><b>Rendah hati</b> = Tidak sombong | <b>Tinggi hati / Besar kepala</b> = Sombong</li><li><b>Naik darah</b> = Mudah marah | <b>Berpangku tangan</b> = Malas / tidak berbuat apa-apa</li><li><b>Panjang tangan</b> = Suka mencuri | <b>Makan suap</b> = Menerima sogokan (tidak jujur)</li><li><b>Isapan jempol</b> = Berita bohong / karangan | <b>Otak udang</b> = Bodoh / pelupa</li><li><b>Gulung tikar</b> = Bangkrut | <b>Tangan kanan</b> = Orang kepercayaan</li></ul>'
              },
              {
                subjudul: 'Peribahasa Populer & Cara Mencocokkannya dengan Cerita',
                konten: 'Jangan artikan peribahasa secara harfiah, melainkan tangkap <b>makna nasihatnya</b>:\n<ul class="ms-word-ul"><li><b>Berakit-rakit ke hulu, berenang-renang ke tepian; bersakit-sakit dahulu, bersenang-senang kemudian:</b> Berusaha keras dahulu demi meraih kesuksesan di kemudian hari.</li><li><b>Sedikit demi sedikit, lama-lama menjadi bukit:</b> Kebiasaan menabung atau usaha kecil rutin akan menghasilkan sesuatu yang besar.</li><li><b>Air susu dibalas dengan air tuba:</b> Kebaikan dibalas dengan perbuatan jahat.</li><li><b>Besar pasak daripada tiang:</b> Pengeluaran lebih besar daripada pemasukan (boros).</li><li><b>Tong kosong nyaring bunyinya / Air beriak tanda tak dalam:</b> Orang sedikit ilmunya biasanya paling banyak bicara.</li><li><b>Kacang lupa akan kulitnya:</b> Lupa asal-usul / tidak tahu berterima kasih setelah sukses.</li><li><b>Sepandai-pandai tupai melompat, akhirnya jatuh juga:</b> Sepintar apa pun menyembunyikan kesalahan, suatu saat pasti ketahuan.</li></ul>',
                contoh: '• Ilustrasi: Ani menyisihkan uang jajan tiap hari hingga bisa membeli sepeda baru ➔ <b>"Sedikit demi sedikit, lama-lama menjadi bukit"</b>.\n• Ilustrasi: Pak Hasan berjuang dari nol hingga usahanya maju ➔ <b>"Berakit-rakit ke hulu, berenang-renang ke tepian"</b>.'
              }
            ],
            contohSoal: {
              soal: 'Paman pulang dari Surabaya membawa buah tangan. Arti buah tangan adalah...',
              penjelasan: 'Buah tangan adalah ungkapan yang berarti <i>oleh-oleh</i>.'
            },
            tipsJuara: 'Hafalkan makna ungkapan dan peribahasa umum agar bisa menjawab soal cerita dengan cepat tanpa terkecoh arti harfiah!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Rani selalu bersikap tenang saat menghadapi masalah. Sikap Rani mencerminkan ungkapan...',
                pilihan: ['Tinggi hati', 'Kepala dingin', 'Besar kepala', 'Bermuka dua'],
                jawabanBenar: 1,
                hint: 'carilah kata bermakna tenang dan tidak terburu-buru emosi.'
              },
              {
                id: 2,
                pertanyaan: 'Arti ungkapan "tinggi hati" adalah...',
                pilihan: ['Sombong', 'Dermawan', 'Pintar', 'Tinggi badan'],
                jawabanBenar: 0,
                hint: 'Tinggi hati adalah antonim rendah hati.'
              },
              {
                id: 3,
                pertanyaan: 'Meskipun nilainya belum memuaskan, Dedi menerima hasil itu dengan lapang dada. Lapang dada artinya...',
                pilihan: ['Marah', 'Ikhlas dan sabar', 'Banyak uang', 'dada lebar'],
                jawabanBenar: 1,
                hint: 'lapang dada adalah sebuah ungkapan.'
              }
            ]
          },
          {
            id: 'bi_8',
            no: 8,
            judul: 'Sinonim dan Antonim',
            ringkasan: 'Persamaan kata (sinonim) dan lawan kata (antonim) dalam teks bacaan.',
            tujuan: 'Murid mampu mencari padanan kata dan lawan kata yang sesuai konteks kalimat.',
            konsepKunci: '<b>Sinonim (Persamaan Kata):</b>\n<ul class="ms-word-ul"><li>Kata yang memiliki arti sama atau hampir sama.</li><li>Menghindari pengulangan kata dan memperkaya variasi kalimat.</li></ul>\n<b>Antonim (Lawan Kata):</b>\n<ul class="ms-word-ul"><li>Kata yang memiliki arti berlawanan.</li><li>Menunjukkan perbandingan, kontras, atau pertentangan makna.</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Contoh Sinonim & Antonim',
                konten: '<b>Pasangan Lawan Kata (Antonim):</b>\n<ul class="ms-word-ul"><li>Asli &gt;&lt; Palsu</li><li>Modern &gt;&lt; Kuno / Tradisional</li><li>Hemat &gt;&lt; Boros</li><li>Mandiri &gt;&lt; Bergantung</li><li>Faktual &gt;&lt; Fiktif | Sukarela &gt;&lt; Paksaan | Terjal &gt;&lt; Landai</li></ul>\n<b>Pasangan Persamaan Kata (Sinonim):</b>\n<ul class="ms-word-ul"><li>Pandai = Pintar, Cerdas</li><li>Sombong = Angkuh</li><li>Cemas = Khawatir, Bimbang</li><li>Pesat = Cepat | Sukacita = Gembira | Lestari = Terjaga</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Sinonim kata "sukacita" adalah...',
              penjelasan: 'Sukacita memiliki persamaan makna dengan kegembiraan atau kebahagiaan.'
            },
            tipsJuara: 'Jawaban yang benar selalu memiliki jenis atau kelas kata yang sama dengan soal (kata benda dijawab kata benda, kata sifat dijawab kata sifat, kata kerja dijawab kata kerja).',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Antonim dari kata "sukarela" adalah...',
                pilihan: ['Ikhlas', 'Paksaan', 'Gembira', 'Senang'],
                jawabanBenar: 1,
                hint: 'Sukarela berarti atas kehendak sendiri tanpa paksaan.'
              },
              {
                id: 2,
                pertanyaan: 'Sinonim kata "pesat" pada kalimat "Pembangunan desa itu berkembang pesat" adalah...',
                pilihan: ['Lambat', 'Cepat', 'Mundur', 'Tenang'],
                jawabanBenar: 1,
                hint: 'Pesat berarti maju dengan sangat cepat.'
              },
              {
                id: 3,
                pertanyaan: 'Lawan kata dari "tradisional" adalah...',
                pilihan: ['Kuno', 'Zaman dulu', 'Modern', 'Lama'],
                jawabanBenar: 2,
                hint: 'Tradisional berarti klasik/kuno/lama'
              }
            ]
          },
          {
            id: 'bi_9',
            no: 9,
            judul: 'Kata dalam Bahasa Indonesia',
            ringkasan: 'Klasifikasi kelas kata: nomina (benda), verba (kerja), adjektiva (sifat), numeralia (bilangan), pronomina (kata ganti), adverbia (keterangan), dan konjungsi (kata hubung).',
            tujuan: 'Murid mampu membedakan jenis kata berdasarkan fungsi gramatikalnya serta memilih konjungsi yang tepat.',
            konsepKunci: '<b>Golongan Kelas Kata Utama:</b>\n<ol class="ms-word-ol"><li><b>Nomina (Kata Benda):</b> Merujuk pada orang, benda, hewan, tumbuhan, tempat; umumnya mengisi fungsi subjek atau objek.</li><li><b>Verba (Kata Kerja):</b> Menyatakan tindakan, proses, atau keadaan; lazim mengisi fungsi predikat.</li><li><b>Adjektiva (Kata Sifat):</b> Menerangkan sifat pada nomina/pronomina, serta dapat diberi penguat <i>lebih, paling,</i> atau <i>sangat.</i></li><li><b>Numeralia (Kata Bilangan):</b> Menyatakan jumlah, ukuran, atau urutan.</li><li><b>Pronomina (Kata Ganti):</b> Menggantikan nomina agar tidak berulang (orang ke-1: <i>saya, kami</i>; ke-2: <i>kamu, Anda</i>; ke-3: <i>dia, mereka</i>).</li><li><b>Adverbia (Kata Keterangan):</b> Menerangkan verba, adjektiva, atau kalimat.</li><li><b>Konjungsi (Kata Hubung):</b> Menghubungkan dua kata atau klausa (<i>dan, atau, tetapi, sedangkan, karena, sehingga</i>).</li></ol>',
            uraianMateri: [
              {
                subjudul: 'Contoh Kelas Kata Utama',
                konten: '<ul class="ms-word-ul"><li><b>Kata Benda (Nomina):</b> Meja, sekolah, kucing, udara, museum.</li><li><b>Kata Kerja (Verba):</b> Berlari, membaca, menyiram, berwisata, menggoreng.</li><li><b>Kata Sifat (Adjektiva):</b> Cantik, bersih, malas, pintar, hangat, cerah.</li><li><b>Kata Bilangan (Numeralia):</b> Satu, sepuluh, pertama, beberapa.</li><li><b>Kata Ganti (Pronomina):</b> Saya, kamu, dia, mereka, ini, itu.</li><li><b>Kata Keterangan (Adverbia):</b> Tidak, selalu, sangat, hampir.</li><li><b>Kata Hubung (Konjungsi):</b> Dan, atau, tetapi, sedangkan, karena, sehingga, agar.</li></ul>'
              },
              {
                subjudul: 'Jenis Konjungsi (Kata Hubung) & Hubungan Logisnya',
                konten: 'Pilih konjungsi sesuai hubungan makna dua kalimat yang digabungkan:\n<ul class="ms-word-ul"><li><b>Penambahan / Gabungan Setara:</b> <i>dan, serta</i> (<i>"Ayah membaca koran dan Ibu memasak."</i>).</li><li><b>Kegiatan Bersamaan / Sejajar Berbeda:</b> <i>sedangkan</i> (<i>"Ayah membaca koran, sedangkan Ibu memasak di dapur."</i>).</li><li><b>Pertentangan / Perlawanan:</b> <i>tetapi, namun, melainkan</i> (<i>"Andi ingin bermain bola, tetapi hujan turun sangat deras."</i>).</li><li><b>Pilihan:</b> <i>atau</i> | <b>Tujuan:</b> <i>agar, supaya, untuk</i>.</li><li><b>Sebab-Akibat:</b> <i>karena, sebab</i> (penyebab) dan <i>sehingga, akibatnya, maka, oleh karena itu</i> (dampak/hasil).</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Kata "menyeberang" termasuk ke dalam kelas kata...',
              penjelasan: '"menyeberang" adalah kata kerja (verba) yang menyatakan tindakan.'
            },
            tipsJuara: 'Coba tambahkan kata "sangat" — jika cocok (sangat bersih), berarti kata sifat! Ingat juga: "tetapi" untuk pertentangan, "sedangkan" untuk kegiatan bersamaan, "sehingga" untuk akibat.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Kata di bawah ini yang tergolong kata sifat (adjektiva) adalah...',
                pilihan: ['Melihat', 'Rumah', 'Indah', 'Berlari'],
                jawabanBenar: 2,
                hint: 'Coba tambahkan "Sangat" sebelum kata sifat'
              },
              {
                id: 2,
                pertanyaan: 'Kelompok kata benda (nomina) yang benar adalah...',
                pilihan: ['Pohon, pensil, tas', 'Tidur, makan, minum', 'Sangat, agak, paling', 'Cepat, lambat, tinggi'],
                jawabanBenar: 0,
                hint: 'kata benda umumnya dapat berwujud fisik/nyata/dapat di sentuh'
              },
              {
                id: 3,
                pertanyaan: '"Dia" adalah pronomina/kata ganti orang ke...',
                pilihan: ['Satu', 'Dua', 'Tiga', 'Empat'],
                jawabanBenar: 2,
                hint: 'cobalah berdialog dengan seseorang untuk menjawab'
              }
            ]
          },
          {
            id: 'bi_10',
            no: 10,
            judul: 'Kalimat',
            ringkasan: 'Struktur pola kalimat dasar (S-P-O-K), ciri kalimat efektif (anti-pleonasme), kalimat majemuk setara, serta kalimat utama, penjelas, dan kalimat sumbang.',
            tujuan: 'Murid mampu menganalisis pola kalimat S-P-O-K, menyusun kalimat efektif & majemuk, serta menemukan kalimat sumbang dalam paragraf.',
            konsepKunci: '<b>Unsur Pola Kalimat SPOK:</b>\n<ul class="ms-word-ul"><li>Subjek (S: Pelaku)</li><li>Predikat (P: Tindakan)</li><li>Objek (O: Penderita)</li><li>Keterangan (K: Tempat/Waktu/Cara)</li></ul>\n<b>Unsur Kalimat Efektif:</b>\n<ul class="ms-word-ul"><li>Kepadanan Struktur</li><li>Kehematan Kata (hindari pleonasme)</li><li>Kesejajaran Bentuk</li><li>Kelogisan</li><li>Kepaduan (bebas kalimat sumbang)</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Unsur Pembentuk Pokok Kalimat (SPOK)',
                konten: '<ul class="ms-word-ul"><li><b>Subjek (S):</b> Pelaku atau pokok bahasan (<i>Budi</i>, <i>Para siswa</i>)</li><li><b>Predikat (P):</b> Tindakan atau keadaan subjek (<i>membaca</i>, <i>berwisata</i>)</li><li><b>Objek (O):</b> Hal yang dikenai tindakan langsung (<i>buku cerita</i>, <i>koran</i>)</li><li><b>Keterangan (K):</b> Tempat/waktu/cara (<i>di perpustakaan</i>, <i>ke Museum Sejarah</i>)</li></ul>\n📌 <b>Hati-hati Pola S-P-K:</b> Pada kalimat <i>"Para siswa (S) berwisata (P) ke Museum Sejarah (K)"</i> tidak ada objek karena "ke Museum Sejarah" adalah keterangan tempat.'
              },
              {
                subjudul: 'Unsur Pembentuk Kalimat Efektif & Anti-Pleonasme',
                konten: '<ul class="ms-word-ul"><li><b>Kepadanan Struktur:</b> Memiliki unsur pokok yang jelas (minimal subjek dan predikat).</li><li><b>Kehematan Kata (Anti-Pleonasme):</b> Tidak boros kata dan tidak mengulang makna yang sama.</li><li><b>Kesejajaran Bentuk:</b> Menggunakan bentuk kata atau imbuhan yang konsisten.</li><li><b>Kelogisan:</b> Memilih kata yang tepat agar tidak ambigu dan masuk akal.</li><li><b>Kepaduan:</b> Hubungan antarkata padu serta sesuai kaidah ejaan dan tanda baca.</li></ul>\n<b>Contoh Pemborosan Kata (Pleonasme) yang Wajib Dihindari:</b>\n<ul class="ms-word-ul"><li><i>Para hadirin sekalian</i> / <i>Para siswa-siswa</i> ➔ <b>Hadirin</b> / <b>Para siswa</b></li><li><i>maju ke depan</i> / <i>naik ke atas</i> / <i>turun ke bawah</i> ➔ cukup <b>maju</b> / <b>naik</b> / <b>turun</b></li><li><i>agar supaya</i> / <i>sangat rajin sekali</i> ➔ pilih salah satu (<b>agar</b>; <b>sangat rajin</b>)</li></ul>',
                contoh: '• Tidak efektif: "Para hadirin sekalian dimohon untuk naik ke atas panggung agar supaya acara dimulai."\n• Efektif: "Hadirin dimohon naik ke panggung agar acara dimulai."'
              },
              {
                subjudul: 'Kalimat Majemuk Setara & Kalimat Sumbang dalam Paragraf',
                konten: '<b>1. Kalimat Majemuk Setara:</b>\nGabungan 2 kalimat tunggal yang setara memakai konjungsi <i>dan, serta, atau, tetapi, sedangkan</i>.\n<ul class="ms-word-ul"><li><i>"Ayah membaca koran."</i> + <i>"Ibu memasak di dapur."</i> ➔ <i>"Ayah membaca koran, <b>sedangkan</b> Ibu memasak di dapur."</i> (atau pakai <b>dan</b>; BUKAN <i>tetapi</i> atau <i>sehingga</i>!).</li></ul>\n<b>2. Kalimat Utama, Penjelas & Kalimat Sumbang:</b>\n<ul class="ms-word-ul"><li><b>Kalimat Utama:</b> Kalimat inti yang memuat ide pokok paragraf.</li><li><b>Kalimat Penjelas:</b> Kalimat yang menjelaskan bukti, alasan, atau contoh pendukung ide pokok.</li><li><b>Kalimat Sumbang:</b> Kalimat yang topiknya melenceng dari ide pokok paragraf sehingga merusak kepaduan dan <b>harus dihapus</b>.</li></ul>',
                contoh: '• Jika paragraf membahas manfaat tanaman obat keluarga (toga) di pekarangan, kalimat yang tiba-tiba membahas "harga sepeda di toko" adalah <b>kalimat sumbang</b> yang harus dibuang.'
              }
            ],
            contohSoal: {
              soal: 'Tentukan pola kalimat: "Ayah mencuci mobil di garasi."',
              penjelasan: 'Ayah (S) + mencuci (P) + mobil (O) + di garasi (K. Tempat) = S - P - O - K.'
            },
            tipsJuara: 'Kalimat efektif tidak boleh boros kata (salah: "Para siswa-siswa", "maju ke depan"; benar: "Para siswa", "maju")!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Pola kalimat "Dokter memeriksa pasien di ruang klinik" adalah...',
                pilihan: ['S - P - O', 'S - P - O - K', 'S - P - K', 'K - S - P - O'],
                jawabanBenar: 1,
                hint: 'Ingat S - P - O - K'
              },
              {
                id: 2,
                pertanyaan: 'Kalimat berikut yang merupakan kalimat efektif adalah...',
                pilihan: [
                  'Banyak anak-anak bermain di taman.',
                  'Anak-anak bermain di taman.',
                  'Anak-anak sangat bermain sekali di taman.',
                  'Banyak anak-anak sekali bermain di taman.'
                ],
                jawabanBenar: 1,
                hint: 'Hindari pemborosan kata "banyak" bersamaan dengan kata ulang "anak-anak".'
              },
              {
                id: 3,
                pertanyaan: 'Perhatikan kalimat berikut: "<i>Andi sangat rajin sekali belajar.</i>"\nPerbaikan agar menjadi kalimat efektif adalah....',
                pilihan: [
                  'Andi sangat rajin sekali dalam belajar.',
                  'Andi amat sangat rajin sekali belajar.',
                  'Andi sangat rajin belajar.',
                  'Andi rajin sekali sangat belajar.'
                ],
                jawabanBenar: 2,
                hint: 'hindari penggunaan kata yang maknanya sama'
              }
            ]
          }
        ]
      },
      {
        id: 'bi_keterampilan_sastra',
        namaElemen: '2. Keterampilan Berbahasa & Sastra',
        deskripsi: 'Menyimak, menulis, apresiasi puisi, prosa fiksi, dan penguasaan kosakata.',
        bab: [
          {
            id: 'bi_11',
            no: 11,
            judul: 'Menyimak',
            ringkasan: 'Keterampilan mendengarkan informasi secara kritis, mencatat ide pokok lisan, dan menangkap instruksi.',
            tujuan: 'Murid mampu menyimak pembacaan teks dan menjawab pertanyaan berdasarkan tuturan lisan.',
            konsepKunci: '<b>4 Kunci Menyimak:</b>\n<ol class="ms-word-ol"><li>Konsentrasi Penuh</li><li>Catat Kata Kunci</li><li>Tangkap Pesan Tersirat</li><li>Rangkum Inti Pesan</li></ol>',
            uraianMateri: [
              {
                subjudul: 'Langkah Menyimak Efektif',
                konten: '<b>Langkah-langkah menyimak secara efektif dan runtut:</b>\n<ol class="ms-word-ol"><li><b>Pusatkan Perhatian:</b> Dengarkan pembicara dengan tenang tanpa menyela.</li><li><b>Catat Kata Kunci & Tokoh:</b> Tulis nama tokoh, waktu, tempat, serta ide pokok pembicaraan.</li><li><b>Dengarkan Tuntas & Kritis:</b> Simak hingga selesai sambil membedakan mana fakta nyata dan mana opini/rekaan.</li><li><b>Rangkum dengan Kata Sendiri:</b> Susun kembali inti pesan dengan bahasa yang singkat dan jelas.</li></ol>'
              }
            ],
            contohSoal: {
              soal: 'Tujuan utama dari kegiatan menyimak kritis adalah...',
              penjelasan: 'Memahami fakta, membedakan opini, dan menangkap maksud sebenarnya dari pembicara.'
            },
            tipsJuara: 'Gunakan teknik ADIKSIMBA (Apa, Siapa, Di mana, Kapan, Mengapa, Bagaimana) saat menyimak!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Sikap yang baik saat menyimak penjelasan guru adalah...',
                pilihan: [
                  'Mengobrol dengan teman sebangku',
                  'Fokus mendengarkan dan mencatat hal penting',
                  'Membaca komik secara sembunyi-sembunyi',
                  'Tertidur di atas meja'
                ],
                jawabanBenar: 1,
                hint: 'Menyimak membutuhkan konsentrasi dan catatan poin penting.'
              },
              {
                id: 2,
                pertanyaan: 'Hal pertama yang perlu dicatat saat menyimak berita adalah...',
                pilihan: ['Warna baju pembaca berita', 'Topik atau pokok permasalahan', 'Jumlah kata dalam berita', 'Nama kameramen'],
                jawabanBenar: 1,
                hint: 'Topik utama adalah inti dari isi bacaan atau berita.'
              },
              {
                id: 3,
                pertanyaan: 'Membedakan antara fakta dan rekaan saat mendengarkan cerita termasuk ke dalam kegiatan menyimak...',
                pilihan: ['Pasif', 'Kritis', 'Sekilas', 'Sambil lalu'],
                jawabanBenar: 1,
                hint: 'Menyimak kritis bertujuan menganalisis kebenaran isi tuturan.'
              }
            ]
          },
          {
            id: 'bi_12',
            no: 12,
            judul: 'Menulis',
            ringkasan: 'Menyusun paragraf narasi, deskripsi, petunjuk (prosedur), surat pribadi & resmi, teks fiksi vs nonfiksi (laporan pengamatan, eksplanasi, biografi), serta pidato persuasi, iklan, dan poster.',
            tujuan: 'Murid mampu membedakan ragam teks tertulis (fiksi & nonfiksi), menyusun teks secara runtut, membedakan surat resmi & pribadi, serta menilai unsur iklan dan poster.',
            konsepKunci: '<b>Ragam Teks Pokok:</b>\n<ol class="ms-word-ol"><li><b>Narasi</b> (Cerita Kronologis Waktu)</li><li><b>Deskripsi</b> (Penggambaran Objek Pancaindra)</li><li><b>Prosedur</b> (Langkah Kerja Berurutan)</li><li><b>Surat Pribadi</b> & <b>Surat Resmi</b></li><li><b>Teks Nonfiksi Lainnya:</b> Laporan Hasil Pengamatan, Eksplanasi, Biografi, Pidato Persuasif, Iklan & Poster</li></ol>',
            uraianMateri: [
              {
                subjudul: 'Ciri Teks Narasi',
                konten: '<ul class="ms-word-ul"><li><b>Berisi cerita peristiwa:</b> Mengisahkan kejadian nyata (nonfiksi), khayalan/imajinasi (fiksi), atau gabungan keduanya.</li><li><b>Disusun secara kronologis:</b> Rangkaian kejadian mengikuti urutan waktu (misalnya menggunakan kata <i>kemudian, setelah itu, keesokan harinya</i>).</li><li><b>Memiliki alur yang jelas:</b> Jalannya cerita runtut dari awal hingga akhir (bisa maju, mundur, atau campuran).</li><li><b>Ada tokoh dan tindakan:</b> Menampilkan pelaku cerita beserta perbuatan atau reaksi mereka.</li><li><b>Memiliki konflik & latar:</b> Muncul masalah yang menggerakkan cerita, lengkap dengan tempat, waktu, dan suasana.</li><li><b>Mengandung pesan atau amanat:</b> Menyisipkan nilai atau pelajaran bagi pembaca (tersurat maupun tersirat).</li></ul>'
              },
              {
                subjudul: 'Ciri Teks Deskripsi',
                konten: '<ul class="ms-word-ul"><li><b>Menggambarkan sesuatu secara spesifik:</b> Fokus pada satu objek tertentu (misalnya pantai tertentu, hewan peliharaan, atau benda kesayangan), bukan gambaran umum.</li><li><b>Melibatkan pancaindra:</b> Penggambaran dibuat detail melalui penglihatan (warna, bentuk), pendengaran (suara), penciuman (aroma), perabaan (tekstur), dan pengecapan (rasa).</li><li><b>Membuat pembaca seolah ikut merasakan:</b> Menggunakan kata dan kalimat yang hidup agar pembaca bisa membayangkan objek secara langsung.</li><li><b>Menjelaskan ciri fisik dan sifat objek:</b> Menjabarkan ukuran, warna, bentuk, bahan, suasana, atau karakter objek secara mendetail.</li></ul>'
              },
              {
                subjudul: 'Ciri Teks Prosedur (Langkah Kerja Berurutan)',
                konten: '<ul class="ms-word-ul"><li><b>Menggunakan kalimat perintah (imperatif):</b> <i>"Kocoklah telur hingga mengembang."</i></li><li><b>Menggunakan urutan angka atau konjungsi urutan:</b> <i>pertama, kedua, lalu, selanjutnya, terakhir</i>.</li><li><b>Rinci dan tidak membingungkan:</b> Saat menilai tindakan sesuai/tidak sesuai prosedur, ikuti syarat atau aturan yang tertulis di teks.</li></ul>'
              },
              {
                subjudul: 'Ciri Teks Surat Pribadi',
                konten: '<ul class="ms-word-ul"><li><b>Tujuan:</b> Bersifat personal, seperti menanyakan kabar, bercerita, atau undangan ulang tahun teman/keluarga.</li><li><b>Bahasa:</b> Menggunakan bahasa sehari-hari yang santai, akrab, dan subjektif, namun tetap sopan.</li><li><b>Format dan unsur:</b> Formatnya bebas dan <b>tidak memiliki kop surat, nomor surat, maupun stempel</b>.</li><li><b>Salam dan sapaan:</b> Salam pembuka serta penutup bervariasi dan akrab.</li><li><b>Legalitas:</b> Tidak memiliki kekuatan hukum resmi.</li></ul>'
              },
              {
                subjudul: 'Ciri Teks Surat Resmi',
                konten: '<ul class="ms-word-ul"><li><b>Tujuan:</b> Untuk keperluan kedinasan, instansi, sekolah, atau organisasi (undangan resmi, pemberitahuan, permohonan, pengumuman).</li><li><b>Bahasa:</b> Menggunakan bahasa Indonesia yang <b>baku, formal, jelas, dan singkat</b> sesuai kaidah ejaan.</li><li><b>Format dan unsur baku:</b> Wajib mencakup <b>kop surat (kepala surat)</b>, <b>nomor surat</b>, lampiran, perihal/hal, tanggal surat, alamat tujuan, salam pembuka, isi, salam penutup, serta identitas dan tanda tangan pengirim.</li><li><b>Salam standar:</b> Memakai salam pembuka formal seperti <i>Dengan hormat,</i> dan salam penutup <i>Hormat kami,</i>.</li><li><b>Legalitas:</b> Sering dilengkapi jabatan penandatangan, NIP, dan stempel instansi.</li></ul>'
              },
              {
                subjudul: 'Fiksi vs Nonfiksi, Laporan Pengamatan, Eksplanasi & Biografi',
                konten: '<b>1. Perbedaan Teks Fiksi dan Nonfiksi:</b>\n<ul class="ms-word-ul"><li><b>Teks Fiksi:</b> Berisi imajinasi/khayalan dan bahasa ekspresif (contoh: <i>cerpen, dongeng, fabel, novel, puisi</i>).</li><li><b>Teks Nonfiksi:</b> Berisi fakta nyata yang dapat dibuktikan dengan bahasa baku (contoh: <i>buku pelajaran, ensiklopedia, berita, biografi, laporan pengamatan</i>).</li></ul>\n<b>2. Teks Nonfiksi yang Sering Keluar di Soal:</b>\n<ul class="ms-word-ul"><li><b>Teks Laporan Hasil Pengamatan:</b> Berdasarkan <b>fakta yang benar-benar diamati</b>, bersifat <b>objektif</b> (tidak boleh direkayasa), dan berbahasa baku.</li><li><b>Teks Eksplanasi:</b> Menjelaskan <i>mengapa</i> dan <i>bagaimana</i> suatu fenomena alam/sosial terjadi dengan alur sebab-akibat ilmiah (contoh: pelangi, efek rumah kaca, abrasi pantai).</li><li><b>Teks Biografi:</b> Mengisahkan riwayat hidup tokoh nyata beserta perjuangan dan nilai keteladanannya.</li></ul>'
              },
              {
                subjudul: 'Pidato Persuasif, Iklan Layanan Masyarakat & Poster',
                konten: '<ul class="ms-word-ul"><li><b>Pidato & Teks Persuasif:</b> Bertujuan <b>mengajak atau memengaruhi</b> pendengar/pembaca melakukan kebaikan (misal ajakan menjaga kebersihan sekolah atau hemat air).</li><li><b>Poster, Iklan Layanan Masyarakat & Slogan:</b> Menggunakan bahasa <b>singkat, padat, persuasif (mengajak)</b>, huruf besar yang mudah dibaca, serta gambar yang selaras dengan pesan.</li><li><b>Kesesuaian Lokasi Pemasangan:</b> Iklan/poster harus dipasang di tempat yang tepat sasaran (misal poster larangan membuang sampah ke laut dipasang di pantai atau pelabuhan).</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Urutan petunjuk membuat teh manis yang tepat adalah...',
              penjelasan: '1. Masukkan teh celup ke dalam gelas.\n2. Tuang air panas.\n3. Tambahkan gula secukupnya.\n4. Aduk hingga rata.'
            },
            tipsJuara: 'Pada soal mengurutkan petunjuk acak, cari kalimat awal (persiapan bahan) dan kalimat akhir (penyajian)! Ingat juga: laporan pengamatan & ensiklopedia = nonfiksi (fakta), fabel & dongeng = fiksi (imajinasi).',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Teks yang menggambarkan suatu benda secara jelas sehingga pembaca seolah melihatnya sendiri disebut...',
                pilihan: ['Narasi', 'Deskripsi', 'Eksposisi', 'Persuasi'],
                jawabanBenar: 1,
                hint: 'Teks deskripsi berfokus pada penggambaran objek secara mendalam.'
              },
              {
                id: 2,
                pertanyaan: 'Ciri utama kalimat petunjuk pemakaian adalah...',
                pilihan: [
                  'Berupa kalimat pertanyaan',
                  'Berisi pendapat pribadi',
                  'Menggunakan kalimat perintah yang jelas dan runtut',
                  'Menggunakan bahasa kiasan'
                ],
                jawabanBenar: 2,
                hint: 'menggunakan kalimat perintah imperatif.'
              },
              {
                id: 3,
                pertanyaan: 'Bagian pembuka dalam surat resmi biasanya berisi...',
                pilihan: ['Kop surat dan tanggal surat', 'Tanda tangan pengirim', 'Isi permohonan', 'Salam penutup'],
                jawabanBenar: 0,
                hint: 'Kop surat (kepala surat) berada di posisi paling atas surat resmi.'
              }
            ]
          },
          {
            id: 'bi_13',
            no: 13,
            judul: 'Puisi',
            ringkasan: 'Unsur pembangun puisi (bait, larik, rima, diksi, amanat), ragam majas (personifikasi, metafora, simile, hiperbola), serta struktur, ciri, dan jenis pantun.',
            tujuan: 'Murid mampu menentukan rima, menafsirkan majas, serta menyimpulkan jenis dan amanat dalam puisi maupun pantun.',
            konsepKunci: '<b>Unsur Pembangun Puisi:</b>\n<ol class="ms-word-ol"><li>Bait & Larik (Baris)</li><li>Rima (Persajakan)</li><li>Pilihan Diksi Indah</li><li>Majas / Gaya Bahasa (Personifikasi, Metafora, Simile, Hiperbola)</li><li>Amanat Moral</li></ol>\n<b>Ciri Pokok Pantun:</b>\n<ul class="ms-word-ul"><li>4 baris per bait, rima <b>a-b-a-b</b> | <b>Baris 1–2 = Sampiran</b> | <b>Baris 3–4 = Isi (Amanat!)</b></li></ul>',
            uraianMateri: [
              {
                subjudul: 'Unsur Pokok Puisi & 4 Majas Utama',
                konten: '<b>Unsur Intrinsik Puisi:</b>\n<ul class="ms-word-ul"><li><b>Bait & Larik:</b> Kumpulan baris (larik) membentuk bait.</li><li><b>Rima:</b> Pengulangan bunyi akhir (<i>a-b-a-b, a-a-a-a</i>).</li><li><b>Amanat:</b> Nilai moral atau nasihat penyair.</li></ul>\n<b>4 Majas (Gaya Bahasa) untuk Memperindah Bahasa (BUKAN fakta ilmiah!):</b>\n<ul class="ms-word-ul"><li><b>Personifikasi:</b> Benda mati/alam seolah hidup seperti manusia (<i>"Angin berbisik lembut"</i>, <i>"Daun menari"</i>, <i>"Ombak menampar"</i>, <i>"Hujan mengetuk jendela"</i>).</li><li><b>Metafora:</b> Perbandingan langsung tanpa kata hubung (<i>"permadani biru lautan"</i>, <i>"sarapan adalah fondasi energi"</i>).</li><li><b>Simile (Perumpamaan):</b> Perbandingan memakai kata <i>bagai, seperti, laksana</i> (<i>"Wajahnya cerah bagai mentari"</i>).</li><li><b>Hiperbola:</b> Pernyataan yang sengaja dilebih-lebihkan (<i>"mandi keringat dan darah"</i>).</li></ul>'
              },
              {
                subjudul: 'Mengenal Pantun (Struktur, Jenis & Amanat)',
                konten: '<b>Ciri-Ciri Wajib Pantun:</b>\n<ul class="ms-word-ul"><li>Terdiri atas <b>4 baris</b> per bait (8–12 suku kata) dan bersajak <b>a-b-a-b</b>.</li><li><b>Baris 1 & 2 = Sampiran</b> (hanya pengantar bunyi/irama, BUKAN pesan utama!).</li><li><b>Baris 3 & 4 = Isi</b> (tempat letak maksud dan amanat pantun!).</li></ul>\n<b>Jenis Pantun Berdasarkan Isinya:</b>\n<ul class="ms-word-ul"><li><b>Pantun Nasihat:</b> Ajakan hidup baik/bekerja keras (<i>"Berakit-rakit ke hulu... Bersakit-sakit dahulu, bersenang-senang kemudian"</i>).</li><li><b>Pantun Agama:</b> Pengingat ibadah & akhirat (<i>"Asam kandis asam gelugur... Menangis mayat di pintu kubur, teringat badan tidak sembahyang"</i>).</li><li><b>Pantun Jenaka:</b> Berisi humor/kelucuan | <b>Pantun Teka-teki:</b> Berisi tebakan.</li></ul>\n📌 <b>PENTING:</b> Jangan artikan sampiran secara harfiah! Pantun <i>"Berakit-rakit ke hulu, berenang-renang ke tepian"</i> BUKAN mengajak belajar berenang, melainkan mengajak <b>bekerja keras dulu sebelum sukses</b>!',
                contoh: '• Pantun "Asam kandis asam gelugur / Ketiga asam si riang-riang / Menangis mayat di pintu kubur / Teringat badan tidak sembahyang" ➔ <b>Pantun Agama/Nasihat</b> (mengingatkan pentingnya beribadah selagi hidup).'
              }
            ],
            contohSoal: {
              soal: '"Mentari tersenyum menyapa pagi". Majas yang digunakan adalah...',
              penjelasan: 'Majas personifikasi, karena mentari (benda mati) digambarkan tersenyum seperti manusia.'
            },
            tipsJuara: 'Amanat puisi biasanya bersifat positif! Untuk mencari amanat pantun, langsung fokus pada BARIS 3 DAN 4 (Isi), abaikan arti harfiah baris 1–2 (Sampiran).',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Baris dalam puisi disebut juga...',
                pilihan: ['Bait', 'Larik', 'Rima', 'Irama'],
                jawabanBenar: 1,
                hint: 'Larik adalah sebutan untuk baris-baris puisi.'
              },
              {
                id: 2,
                pertanyaan: '"Angin berbisik lembut di telingaku". Kalimat puisi tersebut bermajas...',
                pilihan: ['Metafora', 'Personifikasi', 'Hiperbola', 'Litotes'],
                jawabanBenar: 1,
                hint: 'coba ingat majas apa yang menggambarkan benda mati sebagai manusia.'
              },
              {
                id: 3,
                pertanyaan: 'Pesan kebaikan yang ingin disampaikan penyair kepada pembaca disebut...',
                pilihan: ['Tema', 'Rima', 'Amanat', 'Latar'],
                jawabanBenar: 2,
                hint: 'Pesan kebaikan sama saja dengan Pesan Moral dan nasihat.'
              }
            ]
          },
          {
            id: 'bi_14',
            no: 14,
            judul: 'Prosa',
            ringkasan: 'Unsur intrinsik karya sastra fiksi (cerpen, dongeng, fabel): tema, tokoh, watak kompleks, latar, perubahan latar & watak, alur, dan perbandingan tokoh antarteks.',
            tujuan: 'Murid mampu menentukan watak tokoh, latar tempat/waktu, konflik, perubahan latar/watak, serta membandingkan karakter tokoh antarteks.',
            konsepKunci: '<b>3 Fokus Analisis Cerita Fiksi:</b>\n<ul class="ms-word-ul"><li><b>Watak Tokoh Cerita:</b> Protagonis (Berwatak Baik) | Antagonis (Penentang / Jahat) | Tritagonis (Penengah Bijak)</li><li><b>Latar Tempat/Waktu/Suasana:</b> Lokasi, waktu, dan suasana berlangsungnya peristiwa</li><li><b>Konflik & Perubahan Cerita:</b> "Masalah apa yang terjadi?" serta perubahan kondisi <b>awal ➔ pemicu/titik balik ➔ akhir</b></li></ul>',
            uraianMateri: [
              {
                subjudul: 'Unsur Intrinsik Cerita Fiksi',
                konten: '<ul class="ms-word-ul"><li><b>Tema:</b> Gagasan dasar cerita.</li><li><b>Tokoh & Penokohan:</b> Pelaku dan karakter sifatnya (Protagonis, Antagonis, Tritagonis).</li><li><b>Latar (Setting):</b> Tempat (<i>desa</i>), waktu (<i>sore</i>), suasana (<i>menegangkan</i>).</li><li><b>Alur (Plot):</b> Urutan jalannya peristiwa dari awal, muncul konflik, hingga penyelesaian.</li><li><b>Amanat:</b> Pelajaran hidup bagi pembaca.</li></ul>'
              },
              {
                subjudul: 'Perubahan Latar, Perubahan Watak & Tokoh Kompleks',
                konten: '<ul class="ms-word-ul"><li><b>Perubahan Latar:</b> Bandingkan petunjuk kondisi awal dan akhir cerita (misal <i>langit biru cerah</i> berubah menjadi <i>awan hitam & angin kencang</i>; <i>pesta meriah</i> berubah <i>panik & tegang</i>; atau <i>kamar berantakan</i> menjadi <i>rapi</i>).</li><li><b>Perubahan Watak & Peristiwa Pemicunya:</b> Tokoh sering berubah sifat setelah mengalami peristiwa titik balik (misal Kancil yang sombong menjadi rendah hati setelah kalah lomba; Arka berhenti meremehkan Bagas setelah Bagas menemukan solusi).</li><li><b>Tokoh Kompleks (Tidak Hitam-Putih):</b> Tokoh bisa punya sisi kelemahan sekaligus kebaikan (misal awalnya penakut lalu berani berjuang) — simpulkan wataknya dari keseluruhan tindakan dan dialog.</li><li><b>Membandingkan Tokoh Antarteks:</b> Bandingkan sifat tokoh Teks 1 dan Teks 2 secara langsung (misal Bawang Putih yang rajin & berbakti dibanding Malin Kundang yang sombong & durhaka).</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Kancil membantu semut yang tercebur ke sungai. Watak tokoh Kancil adalah...',
              penjelasan: 'Kancil berwatak suka menolong, dermawan, dan peduli sesama.'
            },
            tipsJuara: '<ul class="ms-word-ul"><li>Watak tokoh dapat diketahui lewat perbuatannya, ucapannya, atau dialog tokoh lain!</li><li>Latar Tempat/Waktu dapat diketahui dari lokasi dan waktu peristiwa dalam cerita berlangsung.</li><li>Konflik Cerita dapat diketahui dengan bertanya: "Mengapa tokoh bertengkar atau kesulitan?"</li></ul>',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Tokoh yang memiliki sifat baik dan disukai pembaca disebut tokoh...',
                pilihan: ['Antagonis', 'Protagonis', 'Figuran', 'Tritagonis'],
                jawabanBenar: 1,
                hint: 'Lawan dari tokoh jahat (antagonis) adalah tokoh baik.'
              },
              {
                id: 2,
                pertanyaan: 'Cerita fiksi yang tokoh utamanya berupa hewan yang bertingkah seperti manusia disebut...',
                pilihan: ['Mite', 'Legenda', 'Fabel', 'Sage'],
                jawabanBenar: 2,
                hint: 'Kalau cerita tentang asal-usul suatu tempat disebut legenda, dan cerita tentang dewa-dewi disebut mite, maka cerita tentang dunia hewan disebut...'
              },
              {
                id: 3,
                pertanyaan: '"Matahari perlahan tenggelam di balik bukit". Kutipan tersebut menggambarkan latar...',
                pilihan: ['Tempat saja', 'Waktu dan tempat', 'Suasana saja', 'Alat'],
                jawabanBenar: 1,
                hint: "Dalam cerita, latar ada tiga: tempat, waktu, dan suasana. Kalau kalimat ini menjawab pertanyaan 'kapan' kejadian itu berlangsung, berarti termasuk latar..."
              }
            ]
          },
          {
            id: 'bi_15',
            no: 15,
            judul: 'Kosakata',
            ringkasan: 'Penguasaan kosakata baku KBBI, serta membedakan kosakata umum dan kosakata khusus (istilah bidang pertanian, kesehatan, antariksa, dan sains).',
            tujuan: 'Murid mampu memahami <b>arti kosakata khusus berbagai bidang ilmu dan membedakan kata baku dengan tidak baku.</b>',
            konsepKunci: '<b>Contoh Pasangan Kata Baku:</b>\n<ul class="ms-word-ul"><li><b>Apotek</b> (bukan Apotik) | <b>Praktik</b> (bukan Praktek)</li><li><b>Izin</b> (bukan Ijin) | <b>Antre</b> (bukan Antri)</li><li><b>Risiko</b> (bukan Resiko) | <b>Nasihat</b> (bukan Nasehat)</li><li><b>Jadwal</b> (bukan Jadual) | <b>Diagnosis</b> (bukan Diagnosa)</li></ul>\n<b>Kosakata Umum vs Khusus:</b> Kata umum dipakai sehari-hari (<i>olahraga, tanah, air</i>), sedangkan kosakata khusus adalah istilah teknis bidang tertentu (<i>irigasi, hipertensi, orbit</i>).',
            uraianMateri: [
              {
                subjudul: 'Contoh Kosakata Baku vs Tidak Baku',
                konten: 'Hafalkan pasangan kata baku menurut KBBI berikut:\n<ul class="ms-word-ul"><li><b>Apotek</b> (bukan Apotik)</li><li><b>Praktik</b> (bukan Praktek)</li><li><b>Izin</b> (bukan Ijin)</li><li><b>Antre</b> (bukan Antri)</li><li><b>Risiko</b> (bukan Resiko)</li><li><b>Nasihat</b> (bukan Nasehat)</li><li><b>Ekosistem</b> (bukan Ekosistim) | <b>Sistem</b> (bukan Sistim)</li><li><b>Jadwal</b> (bukan Jadual) | <b>Kualitas</b> (bukan Kwalitas) | <b>Aktivitas</b> (bukan Aktifitas)</li></ul>'
              },
              {
                subjudul: 'Kosakata Umum vs Kosakata Khusus (Istilah Bidang Ilmu)',
                konten: 'Kenali kelompok <b>istilah teknis (kosakata khusus)</b> per bidang berikut:\n<ul class="ms-word-ul"><li><b>Bidang Pertanian:</b> <i>irigasi</i> (pengairan sawah/lahan), <i>pupuk, traktor, cangkul, hama, pestisida, bibit, panen, hidroponik</i>.</li><li><b>Bidang Kesehatan / Medis:</b> <i>pasien, resep, stetoskop, apotek, apoteker, hipertensi</i> (tekanan darah tinggi), <i>injeksi</i> (suntikan), <i>diagnosis, imunitas</i> (daya tahan tubuh), <i>gizi, nutrisi, protein, vitamin, vaksin</i>.</li><li><b>Bidang Antariksa:</b> <i>planet</i> (benda langit), <i>orbit</i> (jalur lintasan benda langit), <i>satelit</i> (pengiring planet), <i>komet</i> (bintang berekor), <i>asteroid, gravitasi</i>.</li><li><b>Bidang Biologi & Lingkungan:</b> <i>fotosintesis, habitat, ekosistem, abrasi</i> (pengikisan pantai oleh ombak), <i>karnivora</i> (pemakan daging), <i>herbivora, omnivora, metamorfosis</i>.</li></ul>\n📌 <b>PENTING:</b> Waspadai "kata penyusup" saat mengelompokkan istilah! Contoh: pada daftar antariksa (<i>planet, orbit, satelit, fotosintesis, komet</i>), kata <b>fotosintesis</b> adalah istilah biologi tumbuhan, bukan antariksa.',
                contoh: '• "Petani memakai sistem <b>irigasi</b> tetes" ➔ irigasi = sistem pengairan sawah/lahan.\n• Daftar istilah medis: <i>hipertensi, resep, apotek, apoteker, stetoskop</i> (sedangkan <i>cangkul</i> = pertanian dan <i>olahraga</i> = kata umum).'
              }
            ],
            contohSoal: {
              soal: 'Penulisan kata yang tepat: "Kita harus menjaga kwalitas / kualitas air."',
              penjelasan: 'Kata baku yang benar adalah "kualitas".'
            },
            tipsJuara: 'Perhatikan akhiran: kata serapan bahasa Inggris -ty berubah menjadi -tas (quality → kualitas, activity → aktivitas)!',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Penulisan kata baku yang benar menurut KBBI adalah...',
                pilihan: ['Jadual', 'Jadwal', 'Jadualkan', 'Djadwal'],
                jawabanBenar: 1,
                hint: 'Kata baku yang tepat memakai huruf w: jadwal.'
              },
              {
                id: 2,
                pertanyaan: 'Arti kata "habitat" dalam ilmu biologi adalah...',
                pilihan: ['Makanan alami hewan', 'Tempat hidup alami makhluk hidup', 'Musuh alami hewan', 'Jenis perkembangbiakan'],
                jawabanBenar: 1,
                hint: 'Habitat adalah tempat tinggal alami suatu makhluk hidup.'
              },
              {
                id: 3,
                pertanyaan: 'Bentuk baku dari kata "resiko" adalah...',
                pilihan: ['Resiko', 'Risiko', 'Risyiko', 'Resikau'],
                jawabanBenar: 1,
                hint: 'Huruf e diganti menjadi i: risiko.'
              }
            ]
          }
        ]
      },
      {
        id: 'bi_pemahaman_teks',
        namaElemen: '3. Pemahaman & Analisis Teks Bacaan',
        deskripsi: 'Menyusun kembali informasi, fakta tersurat, kesimpulan, relevansi, dan respons emosional.',
        bab: [
          {
            id: 'bi_16',
            no: 16,
            judul: 'Menyusun Kembali Informasi dari Teks',
            ringkasan: '<b>Merangkum</b>, membuat <b>ikhtisar</b>, menyusun <b>bagan alur & peta pikiran</b>, verifikasi data, serta <b>membandingkan dua teks</b>.',
            tujuan: 'Murid mampu <b>menuliskan kembali ide pokok bacaan secara ringkas, menyusun bagan/peta pikiran, dan menyintesis gagasan dari dua teks.</b>',
            konsepKunci: '<b>Empat Tahap Membuat Ringkasan / Ikhtisar:</b>\n<ol class="ms-word-ol"><li>Baca Keseluruhan Teks</li><li>Temukan Kalimat Utama & Ide Pokok</li><li>Rangkai dengan Konjungsi</li><li>Cek Kelengkapan Isi & Urutan</li></ol>\n<b>Membandingkan Dua Teks:</b> Cari <b>persamaan topik</b> kedua teks, kenali <b>perbedaan sudut pandang</b>, lalu gabungkan menjadi satu simpulan utuh!',
            uraianMateri: [
              {
                subjudul: 'Langkah Merangkum & Membuat Ikhtisar Bacaan',
                konten: '<b>Langkah-langkah merangkum teks bacaan secara runtut:</b>\n<ol class="ms-word-ol"><li>Baca keseluruhan paragraf dengan seksama.</li><li>Tentukan kalimat utama dan ide pokok tiap paragraf.</li><li>Rangkaikan ide pokok menggunakan kata hubung yang tepat (pada teks cerita/argumen, pastikan mencakup <b>masalah, solusi, dan pesan utama</b>).</li><li>Hilangkan contoh/rincian tak perlu, lalu cek ulang angka atau perbandingan data pada teks laporan agar akurat.</li></ol>'
              },
              {
                subjudul: 'Bagan Alur, Peta Pikiran & Membandingkan Dua Teks',
                konten: '<ul class="ms-word-ul"><li><b>Bagan Alur (Flowchart):</b> Menyusun urutan proses (siklus hidup kupu-kupu, cara membuat layang-layang) atau rantai sebab-akibat (<i>gas memerangkap panas ➔ suhu naik ➔ es kutub mencair</i>).</li><li><b>Peta Pikiran (Mind Map):</b> Menghubungkan 1 topik utama di tengah dengan beberapa cabang gagasan pendukung (misal <i>Hutan Bakau</i> bercabang ke <i>mencegah abrasi, habitat ikan, menyerap karbon</i>).</li><li><b>Membandingkan & Menyintesis 2 Teks:</b> Temukan <b>persamaan</b> kedua teks (misal Teks 1 & Teks 2 sama-sama membahas jenis bunga, warna, dan lambang sifat), lalu kenali <b>perbedaan</b> sudut pandangnya (misal buku cetak vs buku digital). Pilih simpulan yang menyatukan inti dari <b>KEDUA teks</b>!</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Apa kunci utama membuat ringkasan yang baik?',
              penjelasan: 'Mempertahankan ide pokok dan urutan cerita tanpa menambah opini pribadi.'
            },
            tipsJuara: 'Coret kalimat penjelas dan contoh-contoh, fokus hanya pada ide pokok di kalimat utama! Saat membandingkan 2 teks, cari dulu persamaan lalu perbedaannya.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Sebuah ringkasan yang baik harus memuat...',
                pilihan: [
                  'Seluruh contoh dan angka dalam teks',
                  'Ide pokok dari setiap paragraf bacaan',
                  'Pendapat pribadi pembaca',
                  'Kalimat baru yang berbeda maknanya'
                ],
                jawabanBenar: 1,
                hint: 'Ringkasan disusun dari gabungan ide pokok tiap paragraf.'
              },
              {
                id: 2,
                pertanyaan: 'Tujuan dari menyusun kembali urutan peristiwa dalam teks adalah...',
                pilihan: [
                  'Memperpanjang cerita',
                  'Mengetahui urutan kejadian secara kronologis',
                  'Mengubah watak tokoh',
                  'Membuat cerita baru'
                ],
                jawabanBenar: 1,
                hint: 'Kronologis berarti sesuai dengan urutan waktu kejadian.'
              },
              {
                id: 3,
                pertanyaan: 'Diagram yang menghubungkan konsep utama dengan cabang-cabang subtopik disebut...',
                pilihan: ['Peta konsep / mind map', 'Tabel frekuensi', 'Kartu kata', 'Garis bilangan'],
                jawabanBenar: 0,
                hint: 'Mind map membantu menyusun kembali informasi secara visual.'
              }
            ]
          },
          {
            id: 'bi_17',
            no: 17,
            judul: 'Informasi Tersurat',
            ringkasan: 'Menemukan fakta eksplisit (5W1H / ADiKSiMBa), membedakannya dengan informasi tersirat (implisit), serta membedakan pernyataan fakta dan opini.',
            tujuan: 'Murid mampu menemukan <b>fakta tersurat secara langsung, menyimpulkan informasi tersirat dari petunjuk teks, dan membedakan fakta dengan opini.</b>',
            konsepKunci: '<b>6 Kata Tanya ADIKSIMBA:</b>\n<ul class="ms-word-ul"><li><b>Apa</b> (Hal/Benda) | <b>Di mana</b> (Tempat) | <b>Kapan</b> (Waktu)</li><li><b>Siapa</b> (Tokoh/Orang) | <b>Mengapa</b> (Alasan/Sebab) | <b>Bagaimana</b> (Cara/Proses)</li></ul>\n<b>Tersurat vs Tersirat & Fakta vs Opini:</b>\n<ul class="ms-word-ul"><li><b>Tersurat:</b> Tertulis langsung di teks | <b>Tersirat:</b> Disimpulkan dari petunjuk kalimat.</li><li><b>Fakta:</b> Objektif, dapat dibuktikan (angka, tanggal, data) | <b>Opini:</b> Pendapat/penilaian subjektif (<i>menurut saya, sebaiknya, paling seru</i>).</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Panduan Kata Tanya 5W1H',
                konten: '<b>Panduan Kata Tanya Pokok:</b>\n<ul class="ms-word-ul"><li><b>Apa:</b> Menanyakan benda atau peristiwa.</li><li><b>Di mana:</b> Menanyakan tempat/lokasi.</li><li><b>Kapan:</b> Menanyakan waktu kejadian.</li><li><b>Siapa:</b> Menanyakan tokoh/orang (termasuk nama peneliti di tengah kalimat penjelas).</li><li><b>Mengapa:</b> Menanyakan alasan/penyebab (<i>karena</i>).</li><li><b>Bagaimana:</b> Menanyakan cara, proses, atau keadaan.</li></ul>',
                rumus: 'Apa (Benda/Peristiwa), Di mana (Tempat), Kapan (Waktu), Siapa (Tokoh/Orang), Mengapa (Alasan/Sebab), Bagaimana (Cara/Proses)'
              },
              {
                subjudul: 'Informasi Tersurat (Eksplisit) vs Tersirat (Implisit)',
                konten: '<ul class="ms-word-ul"><li><b>Informasi Tersurat (Eksplisit):</b> Tertulis nyata dan langsung di dalam kalimat bacaan (tinggal temukan kata kuncinya).</li><li><b>Informasi Tersirat (Implisit / Inferensial):</b> Tidak ditulis kata demi kata, sehingga pembaca harus menyimpulkan dari petunjuk teks!</li></ul>\n<b>Contoh Menyimpulkan Informasi Tersirat:</b>\n<ul class="ms-word-ul"><li>Teks menulis <i>"komodo memakan rusa dan kerbau"</i> ➔ tersirat komodo adalah hewan <b>karnivora</b> (pemakan daging).</li><li>Teks menulis <i>"langit mendung, angin kencang, suara guntur, titik air jatuh"</i> ➔ tersirat <b>akan turun hujan deras</b>.</li></ul>'
              },
              {
                subjudul: 'Membedakan Pernyataan Fakta dan Opini',
                konten: '<ul class="ms-word-ul"><li><b>Ciri Kalimat Fakta:</b> Benar-benar terjadi, objektif, dapat dibuktikan kebenarannya; sering memuat <b>angka, tanggal, jam, nama tempat, atau hasil penelitian</b> (contoh: <i>"Planet Mars memiliki dua satelit alami bernama Phobos dan Deimos"</i>).</li><li><b>Ciri Kalimat Opini (Pendapat):</b> Berisi penilaian pribadi, saran, atau perkiraan; sering memakai kata <b>menurut saya, sebaiknya, seharusnya, mungkin, paling indah, sangat menyenangkan</b> (contoh: <i>"Menurut saya, Mars adalah planet paling menarik"</i>).</li></ul>'
              }
            ],
            contohSoal: {
              soal: '"Pada hari Minggu, Budi menanam pohon mangga di halaman rumah." Di mana Budi menanam pohon?',
              penjelasan: 'Jawaban tersurat ada di kalimat: "di halaman rumah".'
            },
            tipsJuara: 'Jawaban informasi tersurat 100% ada di dalam teks bacaan! Untuk membedakan Fakta vs Opini, cek apakah pernyataan itu bisa dibuktikan dengan data nyata (Fakta) atau sekadar pendapat pribadi (Opini).',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Kata tanya yang digunakan untuk menanyakan alasan terjadinya suatu peristiwa adalah...',
                pilihan: ['Kapan', 'Di mana', 'Mengapa', 'Bagaimana'],
                jawabanBenar: 2,
                hint: '"Mengapa" menanyakan sebab atau alasan terjadinya hal tersebut.'
              },
              {
                id: 2,
                pertanyaan: 'Ciri informasi tersurat adalah...',
                pilihan: [
                  'Harus ditebak pembaca',
                  'Tertulis nyata dan jelas di dalam teks',
                  'Merupakan kiasan',
                  'Tidak ada di dalam bacaan'
                ],
                jawabanBenar: 1,
                hint: 'Tersurat berarti tertulis dan ada didalam teks.'
              },
              {
                id: 3,
                pertanyaan: 'Jika dalam teks tertulis "Rapat diselenggarakan pukul 09.00", maka pertanyaan yang tepat adalah...',
                pilihan: ['Di mana rapat diadakan?', 'Kapan rapat diselenggarakan?', 'Siapa pemimpin rapat?', 'Apa agenda rapat?'],
                jawabanBenar: 1,
                hint: 'Waktu jam dijawab dengan kata tanya "Kapan".'
              }
            ]
          },
          {
            id: 'bi_18',
            no: 18,
            judul: 'Menarik Kesimpulan',
            ringkasan: '<b>Menentukan ide pokok & gagasan pendukung</b>, <b>menyimpulkan isi bacaan</b>, serta mengenali <b>tujuan dan sikap penulis</b>.',
            tujuan: 'Murid mampu <b>menentukan ide pokok, merumuskan kesimpulan menyeluruh, dan menilai sikap penulis (memihak, netral/seimbang, optimistis).</b>',
            konsepKunci: '<b>3 Ciri Kesimpulan yang Tepat:</b>\n<ol class="ms-word-ol"><li>Memuat Intisari Seluruh Isi</li><li>Didukung Fakta Nyata Teks</li><li>Berupa Pernyataan Menyeluruh</li></ol>\n<b>Ide Pokok & Sikap Penulis:</b> Ide pokok ada di kalimat utama (didukung kalimat penjelas). Jika teks membahas sisi baik DAN sisi buruk sekaligus, sikap penulisnya <b>seimbang/netral</b>!',
            uraianMateri: [
              {
                subjudul: 'Cara Merumuskan Kesimpulan',
                konten: '<b>Langkah menarik kesimpulan yang valid:</b>\n<ol class="ms-word-ol"><li>Pahami ide pokok tiap paragraf.</li><li>Hubungkan sebab dan akibat antarparagraf.</li><li>Cari kalimat yang mewakili keseluruhan isi, bukan hanya penggalan kecil satu kalimat saja.</li></ol>',
                rumus: 'Langkah Simpulan: 1. Pahami Ide Pokok Tiap Paragraf, 2. Hubungkan Sebab-Akibat, 3. Rumuskan Intisari Menyeluruh'
              },
              {
                subjudul: 'Ide Pokok, Gagasan Pendukung & Sikap / Pandangan Penulis',
                konten: '<b>1. Ide Pokok vs Gagasan Pendukung:</b>\n<ul class="ms-word-ul"><li><b>Ide Pokok (Gagasan Utama):</b> Inti bahasan paragraf yang ada di <b>Kalimat Utama</b> (di awal = <i>deduktif</i>, di akhir = <i>induktif</i>).</li><li><b>Gagasan Pendukung:</b> Rincian, ciri, alasan, atau contoh yang menjelaskan ide pokok.</li></ul>\n<b>2. Mengenali Tujuan & Sikap / Pandangan Penulis dari Pilihan Kata:</b>\n<ul class="ms-word-ul"><li><b>Menolak / Tidak Setuju:</b> Menggunakan kata bermuatan negatif tegas (<i>merugikan, tidak bertanggung jawab, mengancam</i>).</li><li><b>Mendukung / Optimistis:</b> Menyoroti manfaat, harapan, dan peluang baik meski ada tantangan.</li><li><b>Seimbang / Netral:</b> Menyajikan <b>dua sisi secara adil</b> (sisi baik DAN sisi buruk, misalnya manfaat sekaligus dampak negatif game/media sosial).</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Teks: "Budi rajin belajar, selalu mengulang pelajaran di rumah, dan aktif bertanya di kelas. <b>Akibatnya</b>, ia selalu meraih peringkat satu." Kesimpulannya...',
              penjelasan: 'Kesimpulan: Ketekunan dan kerajinan belajar Budi membuahkan prestasi juara di sekolah.'
            },
            tipsJuara: 'Pilihan kesimpulan yang <b>benar</b> harus mencakup <b>gambaran umum</b> seluruh isi bacaan, bukan fakta kecil satu kalimat! Jika teks membahas sisi positif dan negatif bersamaan, sikap penulisnya adalah <b>seimbang/netral</b>.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Kesimpulan bacaan yang baik adalah...',
                pilihan: [
                  'Menyalin kalimat terakhir persis',
                  'Pendapat baru yang bertentangan dengan teks',
                  'Inti sari yang mewakili seluruh isi paragraf',
                  'Penjelasan bagian yang paling panjang'
                ],
                jawabanBenar: 2,
                hint: 'Kesimpulan adalah intisari menyeluruh dari bacaan.'
              },
              {
                id: 2,
                pertanyaan: 'Kata penghubung yang sering mengawali kalimat kesimpulan adalah...',
                pilihan: ['Meskipun', 'Oleh karena itu', 'Tetapi', 'Sejak'],
                jawabanBenar: 1,
                hint: '"Oleh karena itu", "Jadi", atau "Dengan demikian" sering menjadi tanda simpulan.'
              },
              {
                id: 3,
                pertanyaan: 'Jika teks membahas bahaya sampah plastik dan cara mendaur ulangnya, simpulan yang tepat adalah...',
                pilihan: [
                  'Plastik adalah penemuan terhebat',
                  'Pengelolaan dan daur ulang sampah plastik sangat penting untuk lingkungan',
                  'Sampah plastik tidak berbahaya',
                  'Semua orang harus membakar plastik'
                ],
                jawabanBenar: 1,
                hint: 'Simpulan merangkum bahaya dan solusi daur ulang.'
              }
            ]
          },
          {
            id: 'bi_19',
            no: 19,
            judul: 'Relevansi Peristiwa dalam teks',
            ringkasan: 'Menghubungkan peristiwa cerita dengan kehidupan nyata, dilema prioritas & musyawarah, serta literasi digital (mengenali hoaks & pesan berantai).',
            tujuan: 'Murid mampu <b>mengambil nilai pelajaran dari teks, mengaitkannya dengan kehidupan nyata, dan bersikap kritis terhadap hoaks/pesan berantai.</b>',
            konsepKunci: '<b>Contoh Nilai Karakter Relevan:</b>\n<ul class="ms-word-ul"><li>Sikap Tolong-Menolong & Empati</li><li>Kejujuran & Mengakui Kesalahan</li><li>Pantang Menyerah & Gemar Menabung</li><li>Gotong Royong & Musyawarah</li><li><b>Literasi Digital (Anti-Hoaks):</b> Saring sebelum sharing — cek sumber resmi sebelum percaya/menyebarkan!</li></ul>',
            uraianMateri: [
              {
                subjudul: 'Contoh Relevansi Konseptual, Dilema & Musyawarah',
                konten: '<b>Nilai Moral & Relevansi Nyata:</b>\n<ul class="ms-word-ul"><li><b>Semut Rajin</b> ➔ Gemar menabung untuk masa depan.</li><li><b>Kura-kura Gigih</b> ➔ Pantang menyerah meraih tujuan.</li><li><b>Gotong Royong & Empati</b> ➔ Kerja sama warga dan menyambut ramah murid baru.</li><li><b>Dilema Prioritas:</b> Saat memilih antara kewajiban (PR/belajar) dan bermain, sikap paling bijak adalah <b>mendahulukan kewajiban</b> lalu mengatur waktu bermain.</li><li><b>Penyelesaian Konflik:</b> Mengatasi gangguan atau beda pendapat dilakukan <b>tanpa kekerasan</b>, yaitu melapor kepada guru atau bermusyawarah mencari jalan tengah yang adil (misal jadwal bergiliran).</li></ul>'
              },
              {
                subjudul: 'Literasi Digital: Mengenali Hoaks & Pesan Berantai',
                konten: '<b>Ciri-Ciri Berita Bohong (Hoaks) / Pesan Berantai Mencurigakan:</b>\n<ul class="ms-word-ul"><li>Tidak mencantumkan <b>sumber resmi</b> yang jelas (hanya <i>"katanya"</i> / <i>"info grup sebelah"</i>).</li><li>Bahasa <b>menakut-nakuti, heboh berlebihan</b>, atau memancing kepanikan.</li><li>Memaksa penerima segera menyebarkan (<i>"Sebarkan ke 10 grup sekarang!"</i>).</li></ul>\n<b>Langkah Kritis yang Tepat (Saring Sebelum Sharing):</b>\n<ol class="ms-word-ol"><li><b>Jangan langsung percaya</b> dan <b>jangan meneruskan</b> pesan yang belum pasti kebenarannya.</li><li><b>Periksa kebenarannya (verifikasi)</b> ke sumber resmi, guru, atau orang tua.</li><li>Menyebar hoaks tanpa bukti dapat merusak nama baik orang lain (fitnah) dan memecah pertemanan.</li></ol>'
              }
            ],
            contohSoal: {
              soal: 'Dalam cerita, tokoh Danu selalu membuang sampah sembarangan sehingga lingkungannya banjir. Apa relevansinya dengan kehidupan nyata?',
              penjelasan: 'Kebiasaan membuang sampah sembarangan di dunia nyata juga menjadi <b>penyebab utama</b> tersumbatnya saluran air dan banjir.'
            },
            tipsJuara: 'Cari persamaan antara <b>tindakan tokoh</b> dengan <b>norma/etika</b> dalam kehidupan masyarakat kita sehari-hari! Untuk pesan berantai yang heboh, ingat: <b>cek sumber dulu, jangan asal sebar!</b>',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Peristiwa dalam dongeng yang mengajarkan kita untuk tidak bersikap sombong relevan dengan nilai...',
                pilihan: ['Kekayaan', 'Kerendahan hati', 'Kecepatan', 'Kekuatan fisik'],
                jawabanBenar: 1,
                hint: 'Lawan dari sombong adalah rendah hati.'
              },
              {
                id: 2,
                pertanyaan: 'Tokoh kura-kura yang pantang menyerah dalam perlombaan lari mengajarkan kita bahwa...',
                pilihan: [
                  'Kita harus cepat berlari',
                  'Usaha gigih dan konsisten dapat mengalahkan kesombongan',
                  'Tidur saat lomba itu menyenangkan',
                  'Kelinci selalu menang'
                ],
                jawabanBenar: 1,
                hint: 'Pelajaran hidup nyata: kegigihan mengalahkan kesombongan.'
              },
              {
                id: 3,
                pertanyaan: 'Relevansi teks tentang gotong royong warga desa dengan kehidupan kita adalah...',
                pilihan: [
                  'Pekerjaan berat akan terasa lebih ringan jika dikerjakan bersama-sama',
                  'Semua pekerjaan harus diserahkan kepada kepala desa',
                  'Tidak perlu membantu tetangga',
                  'Gotong royong membuang-buang waktu'
                ],
                jawabanBenar: 0,
                hint: 'Gotong royong meringankan pekerjaan berat.'
              }
            ]
          },
          {
            id: 'bi_20',
            no: 20,
            judul: 'Kesesuaian Antarunsur dalam teks',
            ringkasan: 'Menganalisis hubungan sebab-akibat antarperistiwa, kesesuaian judul (objektif vs bias), kesesuaian ilustrasi/sampul/musik, serta konsistensi isi teks.',
            tujuan: 'Murid mampu <b>menilai hubungan sebab-akibat, ketepatan judul dan ilustrasi, serta konsistensi antarunsur dalam teks.</b>',
            konsepKunci: '<b>Kata Hubung Sebab-Akibat:</b>\n<ul class="ms-word-ul"><li>karena</li><li>sebab</li><li>sehingga</li><li>oleh karena itu</li><li>akibatnya</li><li>maka</li></ul>\n<b>Syarat Kesesuaian Unsur Teks:</b> Judul harus objektif & mewakili seluruh isi; ilustrasi/sampul/musik harus selaras dengan tokoh & suasana; teks ilmiah tidak boleh dicampur mitos.',
            uraianMateri: [
              {
                subjudul: 'Analisis Hubungan Sebab-Akibat',
                konten: '<b>2 Unsur Hubungan Kausalitas:</b>\n<ol class="ms-word-ol"><li><b>Sebab</b> (Alasan / Pemicu Terjadinya)</li><li><b>Akibat</b> (Hasil / Dampak Peristiwa)</li></ol>\n<b>Penjelasan:</b>\n<ul class="ms-word-ul"><li><b>Sebab:</b> Mengapa suatu peristiwa terjadi (alasan/pemicu, misal <i>hutan mangrove ditebang</i>).</li><li><b>Akibat:</b> Hasil atau konsekuensi dari peristiwa tersebut (misal <i>ombak mengikis pantai / abrasi</i>). Kadang ditulis tersirat tanpa kata "karena".</li></ul>',
                rumus: 'Konjungsi Kausalitas: karena, sebab, sehingga, oleh karena itu, akibatnya, maka'
              },
              {
                subjudul: 'Menilai Kesesuaian Judul, Ilustrasi & Konsistensi Isi Teks',
                konten: '<ul class="ms-word-ul"><li><b>Judul Objektif dan Tidak Bias:</b> Judul harus merangkum <b>keseluruhan isi teks</b> secara adil (jika teks membahas kelebihan sekaligus kendala jalur sepeda, judul tidak boleh hanya memuji sempurna atau hanya mencela total; dan tidak boleh menjanjikan hal yang tidak dibahas di isi!).</li><li><b>Kesesuaian Ilustrasi, Sampul & Musik Pengiring:</b> Sampul buku harus sesuai tokoh ceritanya (buku <i>"Kisah Kancil dan Buaya"</i> tidak cocok bergambar gajah dan singa); musik pengiring harus cocok dengan suasana adegan (puncak gunung yang megah ➔ musik agung/inspiratif).</li><li><b>Konsistensi Pendekatan Isi:</b> Teks ilmiah tentang proses alam (seperti pembiasan cahaya pelangi) menjadi <b>tidak konsisten</b> jika tiba-tiba dicampur cerita mitos/dongeng sebagai penyebab ilmiahnya.</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Karena tidak belajar semalam (sebab), nilai ulangan Budi menurun (akibat). Hubungan keduanya adalah...',
              penjelasan: 'Hubungan sebab-akibat yang logis dan konsisten.'
            },
            tipsJuara: 'Cari kata <b>penghubung</b> sebab-akibat seperti "<b>karena</b>", "<b>sebab</b>", "<b>sehingga</b>", "<b>maka</b>"! Untuk menilai judul atau ilustrasi, cocokkan setiap kata kuncinya dengan keseluruhan bacaan.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Hubungan yang tepat antara judul dan isi teks adalah...',
                pilihan: [
                  'Judul harus berbeda total dari isi teks',
                  'Judul mencerminkan pokok permasalahan yang dibahas dalam teks',
                  'Judul tidak perlu dibaca',
                  'Judul hanya hiasan semata'
                ],
                jawabanBenar: 1,
                hint: 'Judul yang baik merangkum topik utama bacaan.'
              },
              {
                id: 2,
                pertanyaan: '"Hutan ditebang secara liar sehingga lereng bukit longsor saat hujan lebat". Hubungan peristiwa tersebut adalah...',
                pilihan: ['Perbandingan', 'Sebab - akibat', 'Pertentangan', 'Urutan tempat'],
                jawabanBenar: 1,
                hint: 'Penebangan liar adalah penyebab, dan tanah longsor adalah akibatnya.'
              },
              {
                id: 3,
                pertanyaan: 'Tindakan tokoh yang suka menolong orang lain sesuai dengan watak tokoh yang...',
                pilihan: ['Kikir', 'Dermawan / Baik hati', 'Iri hati', 'Keras kepala'],
                jawabanBenar: 1,
                hint: 'Suka menolong menunjukkan watak baik hati atau dermawan.'
              }
            ]
          },
          {
            id: 'bi_21',
            no: 21,
            judul: 'Respons Emosional Terhadap Unsur Teks Fiksi',
            ringkasan: 'Memberikan empati, apresiasi estetis, evaluasi dilema moral, serta memahami respons emosional campuran (kompleks) terhadap cerita fiksi dan puisi.',
            tujuan: 'Murid mampu <b>mengungkapkan perasaan tunggal maupun campuran, mengapresiasi suasana & keindahan bahasa, serta menilai keputusan moral tokoh cerita.</b>',
            konsepKunci: '<b>Bentuk Tanggapan Kritis Pembaca:</b>\n<ol class="ms-word-ol"><li><b>Empati</b> (Peduli Nasib Tokoh)</li><li><b>Apresiasi</b> (Kagum atas Usaha Tokoh & Keindahan Bahasa)</li><li><b>Evaluasi</b> (Menolak Sikap Curang & Menghargai Kejujuran)</li><li><b>Emosi Campuran</b> (Dua Perasaan Muncul Bersamaan, misal Bahagia sekaligus Haru)</li></ol>',
            uraianMateri: [
              {
                subjudul: 'Bentuk Respons Emosional Siswa',
                konten: '<b>Ragam Respons Emosional:</b>\n<ol class="ms-word-ol"><li><b>Empati:</b> Ikut merasakan penderitaan, kesedihan, atau rasa kehilangan tokoh (misal kenangan terhadap hewan peliharaan yang hilang).</li><li><b>Apresiasi:</b> Mengagumi ketabahan tokoh yang bangkit dari kegagalan, serta mengagumi keindahan bahasa kiasan puisi (apresiasi estetis).</li><li><b>Evaluasi Kritis:</b> Menolak perilaku curang atau culas yang dilakukan tokoh antagonis.</li></ol>',
                rumus: 'Ragam Respons Emosional: <b>Empati</b> (Peduli), <b>Apresiasi</b> (Kagum/Terinspirasi), <b>Evaluasi Kritis</b> (Menilai Moral)'
              },
              {
                subjudul: 'Emosi Campuran (Kompleks), Suasana Cerita & Dilema Moral',
                konten: '<ul class="ms-word-ul"><li><b>Respons Emosional Campuran:</b> Satu adegan dapat membangkitkan dua perasaan sekaligus. Contoh: adegan perpisahan <i>"tertawa mengenang masa sekolah dengan mata berkaca-kaca"</i> memunculkan <b>bahagia sekaligus haru/sedih</b>; kapten tim yang tegas memilih pemain terbaik meski harus mencadangkan sahabatnya memunculkan <b>kagum atas sikap adil sekaligus simpati</b>.</li><li><b>Suasana Misteri & Adegan Heroik:</b> Deskripsi <i>pintu berderit, cahaya remang, suara aneh</i> membangun rasa <b>tegang dan penasaran</b>; adegan penyelamatan mengubah emosi pembaca dari <b>cemas/tegang ➔ lega dan kagum</b>.</li><li><b>Menilai Dilema Moral:</b> Ketika tokoh tergoda berbuat curang demi menang (misal menemukan kunci jawaban), keputusan memilih <b>kejujuran dan integritas</b> adalah sikap yang paling patut diapresiasi.</li></ul>'
              }
            ],
            contohSoal: {
              soal: 'Bagaimana perasaanmu saat membaca kisah Malin Kundang yang durhaka kepada ibunya?',
              penjelasan: 'Perasaan sedih dan kecewa atas kedurhakaan Malin Kundang, serta bertekad untuk selalu berbakti kepada orang tua.'
            },
            tipsJuara: 'Respons yang baik seharusnya mencerminkan sikap dan perilaku yang sesuai dengan nilai-nilai moral serta budi pekerti yang baik.',
            soalLatihan: [
              {
                id: 1,
                pertanyaan: 'Tanggapan yang bijak terhadap tokoh yang melakukan kecurangan saat ujian adalah...',
                pilihan: [
                  'Meniru perbuatannya karena menguntungkan',
                  'Merasa tidak setuju karena kejujuran jauh lebih penting daripada nilai',
                  'Memuji kecerdikannya',
                  'Mengajak teman lain berbuat curang'
                ],
                jawabanBenar: 1,
                hint: 'Sikap etis yang benar adalah menolak kecurangan.'
              },
              {
                id: 2,
                pertanyaan: 'Sikap empati pembaca saat tokoh cerita tertimpa musibah ditunjukkan dengan...',
                pilihan: ['Menertawakannya', 'Merasa iba dan terdorong untuk membantu', 'Bersikap cuek', 'Merasa senang'],
                jawabanBenar: 1,
                hint: 'Empati berarti merasakan kesedihan orang lain dan terdorong membantu.'
              },
              {
                id: 3,
                pertanyaan: 'Apresiasi terhadap tokoh cerita yang berjuang melawan kemiskinan dengan rajin belajar adalah...',
                pilihan: [
                  'Kagum atas kegigihannya dan terinspirasi untuk rajin belajar',
                  'Mengejek keadaannya',
                  'Mengabaikan perjuangannya',
                  'Menyuruhnya berhenti sekolah'
                ],
                jawabanBenar: 0,
                hint: 'Apresiasi adalah rasa kagum dan mengambil inspirasi positif.'
              }
            ]
          }
        ]
      }
    ]
  }
};
