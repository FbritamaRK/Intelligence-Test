/**
 * Bank soal original (43 soal bawaan aplikasi) untuk Tes Kemampuan Verbal.
 * Diekstrak dari app.js agar dapat digabungkan dan dideduplikasi secara bersih
 * bersama dataset hasil generator (data/generated-questions.json).
 */

export const OriginalQuestionBank = {
  // 1. Analogi Kata (15 Soal Original)
  analogi: [
    {
      id: 'orig-analogi-001',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Mobil - Bensin',
      part2: 'Pelari - ....',
      prompt: 'Mobil - Bensin = Pelari - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Mobil - Bensin</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Pelari - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Makanan', 'Sepatu', 'Kaos', 'Lintasan'],
      answerIndex: 0,
      answer: 'Makanan',
      explanation: 'Hubungan bahan bakar/sumber energi: Mobil memerlukan bensin untuk bergerak, pelari memerlukan makanan sebagai sumber energi tubuh.',
      source: 'original'
    },
    {
      id: 'orig-analogi-002',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Dingin - Selimut',
      part2: 'Hujan - ....',
      prompt: 'Dingin - Selimut = Hujan - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Dingin - Selimut</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Hujan - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Air', 'Payung', 'Dingin', 'Basah'],
      answerIndex: 1,
      answer: 'Payung',
      explanation: 'Hubungan perlindungan dari kondisi alam: Selimut digunakan untuk melindungi dari rasa dingin, payung digunakan untuk melindungi dari hujan.',
      source: 'original'
    },
    {
      id: 'orig-analogi-003',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Semir - Sepatu',
      part2: 'Sikat - ....',
      prompt: 'Semir - Sepatu = Sikat - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Semir - Sepatu</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Sikat - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Kuku', 'Rambut', 'Televisi', 'Gigi'],
      answerIndex: 3,
      answer: 'Gigi',
      explanation: 'Hubungan alat pembersih dengan objek yang dibersihkan/dirawat: Semir untuk sepatu, sikat (gigi) untuk gigi.',
      source: 'original'
    },
    {
      id: 'orig-analogi-004',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Kepala - Pusing',
      part2: 'Perut - ....',
      prompt: 'Kepala - Pusing = Perut - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Kepala - Pusing</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Perut - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Batuk', 'Pilek', 'Mules', 'Gemuk'],
      answerIndex: 2,
      answer: 'Mules',
      explanation: 'Hubungan bagian tubuh dan keluhan/gangguan: Kepala mengalami keluhan pusing, perut mengalami keluhan mules.',
      source: 'original'
    },
    {
      id: 'orig-analogi-005',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Bugil - Pakaian',
      part2: 'Gundul - ....',
      prompt: 'Bugil - Pakaian = Gundul - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Bugil - Pakaian</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Gundul - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Botak', 'Kepala', 'Cukur', 'Rambut'],
      answerIndex: 3,
      answer: 'Rambut',
      explanation: 'Hubungan ketiadaan sesuatu: Bugil adalah keadaan tanpa pakaian, gundul adalah keadaan kepala tanpa rambut.',
      source: 'original'
    },
    {
      id: 'orig-analogi-006',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Kayu - Pohon',
      part2: 'Emas - ....',
      prompt: 'Kayu - Pohon = Emas - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Kayu - Pohon</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Emas - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Tambang', 'Perhiasan', 'Mahal', 'Logam'],
      answerIndex: 0,
      answer: 'Tambang',
      explanation: 'Hubungan material dan sumber/tempat asalnya: Kayu diperoleh dari pohon, emas diperoleh dari tambang.',
      source: 'original'
    },
    {
      id: 'orig-analogi-007',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Saya - Kami',
      part2: 'Dia - ....',
      prompt: 'Saya - Kami = Dia - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Saya - Kami</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Dia - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Kamu', 'Mereka', 'Anda', 'Kita'],
      answerIndex: 1,
      answer: 'Mereka',
      explanation: 'Hubungan bentuk tunggal ke jamak: Saya (orang pertama tunggal) menjadi Kami (jamak). Dia (orang ketiga tunggal) menjadi Mereka (jamak).',
      source: 'original'
    },
    {
      id: 'orig-analogi-008',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Kumis - Kucing',
      part2: 'Belalai - ....',
      prompt: 'Kumis - Kucing = Belalai - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Kumis - Kucing</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Belalai - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Ular', 'Harimau', 'Gajah', 'Hidung'],
      answerIndex: 2,
      answer: 'Gajah',
      explanation: 'Hubungan ciri fisik khas hewan: Kumis merupakan ciri khas kucing, belalai merupakan ciri khas gajah.',
      source: 'original'
    },
    {
      id: 'orig-analogi-009',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Apoteker - Obat',
      part2: 'Koki - ....',
      prompt: 'Apoteker - Obat = Koki - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Apoteker - Obat</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Koki - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Masakan', 'Dapur', 'Bumbu', 'Restoran'],
      answerIndex: 0,
      answer: 'Masakan',
      explanation: 'Hubungan profesi dan produk yang diolah/dihasilkan: Apoteker meracik obat, koki mengolah masakan.',
      source: 'original'
    },
    {
      id: 'orig-analogi-010',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Nelayan - Perahu',
      part2: 'Petani - ....',
      prompt: 'Nelayan - Perahu = Petani - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Nelayan - Perahu</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Petani - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Traktor', 'Sawah', 'Padi', 'Lumpur'],
      answerIndex: 0,
      answer: 'Traktor',
      explanation: 'Hubungan profesi dan sarana/alat kerja utama: Nelayan bekerja menggunakan perahu, petani membajak menggunakan traktor.',
      source: 'original'
    },
    {
      id: 'orig-analogi-011',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Bus - Terminal',
      part2: 'Kereta Api - ....',
      prompt: 'Bus - Terminal = Kereta Api - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Bus - Terminal</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Kereta Api - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Stasiun', 'Rel', 'Gerbong', 'Masinis'],
      answerIndex: 0,
      answer: 'Stasiun',
      explanation: 'Hubungan moda transportasi dan tempat pemberhentiannya: Bus singgah di terminal, kereta api singgah di stasiun.',
      source: 'original'
    },
    {
      id: 'orig-analogi-012',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Kertas - Pena',
      part2: 'Dinding - ....',
      prompt: 'Kertas - Pena = Dinding - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Kertas - Pena</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Dinding - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Kuas', 'Paku', 'Semen', 'Batu'],
      answerIndex: 0,
      answer: 'Kuas',
      explanation: 'Hubungan media dan alat poles/tulisnya: Kertas ditulis menggunakan pena, dinding diwarnai menggunakan kuas.',
      source: 'original'
    },
    {
      id: 'orig-analogi-013',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Suara - Telinga',
      part2: 'Bau - ....',
      prompt: 'Suara - Telinga = Bau - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Suara - Telinga</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Bau - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Hidung', 'Parfum', 'Bunga', 'Udara'],
      answerIndex: 0,
      answer: 'Hidung',
      explanation: 'Hubungan stimulus sensori dan organ penangkapnya: Suara ditangkap oleh telinga, bau ditangkap oleh hidung.',
      source: 'original'
    },
    {
      id: 'orig-analogi-014',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Air - Menguap',
      part2: 'Es - ....',
      prompt: 'Air - Menguap = Es - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Air - Menguap</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Es - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Mencair', 'Membeku', 'Dingin', 'Kering'],
      answerIndex: 0,
      answer: 'Mencair',
      explanation: 'Hubungan perubahan wujud zat saat terkena panas: Air dipanaskan menguap, es dipanaskan mencair.',
      source: 'original'
    },
    {
      id: 'orig-analogi-015',
      type: 'analogi',
      tag: 'Analogi Hubungan Kata',
      part1: 'Janji - Bukti',
      part2: 'Ucapan - ....',
      prompt: 'Janji - Bukti = Ucapan - ....',
      promptHtml: `
        <div class="analogy-row">
          <span class="analogy-part">Janji - Bukti</span>
          <span class="analogy-eq">=</span>
          <span class="analogy-part">Ucapan - <span class="analogy-blank">....</span></span>
        </div>
      `,
      options: ['Tindakan', 'Pikiran', 'Kata', 'Tulisan'],
      answerIndex: 0,
      answer: 'Tindakan',
      explanation: 'Hubungan pemenuhan: Janji membutuhkan bukti, ucapan membutuhkan tindakan nyata.',
      source: 'original'
    }
  ],

  // 2. Sinonim (12 Soal Original)
  sinonim: [
    {
      id: 'orig-sinonim-001',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'EVOLUSI',
      prompt: 'Sinonim: EVOLUSI',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">EVOLUSI = ....</span>
        </div>
      `,
      options: ['Perubahan bertahap', 'Kemunduran drastis', 'Pertumbuhan kilat', 'Revolusi instan'],
      answerIndex: 0,
      answer: 'Perubahan bertahap',
      explanation: 'Evolusi adalah proses perubahan yang berlangsung secara perlahan dan bertahap.',
      source: 'original'
    },
    {
      id: 'orig-sinonim-002',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'ABSAH',
      prompt: 'Sinonim: ABSAH',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">ABSAH = ....</span>
        </div>
      `,
      options: ['Resmi / Sah', 'Ragu-ragu', 'Batal / Gugur', 'Ilegal'],
      answerIndex: 0,
      answer: 'Resmi / Sah',
      explanation: 'Absah berarti sah atau resmi menurut ketentuan/hukum yang berlaku.',
      source: 'original'
    },
    {
      id: 'orig-sinonim-003',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'RANCU',
      prompt: 'Sinonim: RANCU',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">RANCU = ....</span>
        </div>
      `,
      options: ['Kacau / Tercampur', 'Rapi tersusun', 'Tepat sasaran', 'Jelas dipahami'],
      answerIndex: 0,
      answer: 'Kacau / Tercampur',
      explanation: 'Rancu berarti campur aduk tidak beraturan, kacau (tentang susunan bahasa, pemikiran).',
      source: 'original'
    },
    {
      id: 'orig-sinonim-004',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'NISBI',
      prompt: 'Sinonim: NISBI',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">NISBI = ....</span>
        </div>
      `,
      options: ['Relatif', 'Mutlak', 'Pasti', 'Abadi'],
      answerIndex: 0,
      answer: 'Relatif',
      explanation: 'Nisbi bermakna hanya terlihat atau berlaku jika dibandingkan dengan yang lain; relatif.',
      source: 'original'
    },
    {
      id: 'orig-sinonim-005',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'TANGKAL',
      prompt: 'Sinonim: TANGKAL',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">TANGKAL = ....</span>
        </div>
      `,
      options: ['Cegah / Tolak', 'Biarkan mengalir', 'Serang balik', 'Ikat erat'],
      answerIndex: 0,
      answer: 'Cegah / Tolak',
      explanation: 'Tangkal bermakna menolak, mencegah (bahaya, penyakit, guna-guna).',
      source: 'original'
    },
    {
      id: 'orig-sinonim-006',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'DEFISIT',
      prompt: 'Sinonim: DEFISIT',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">DEFISIT = ....</span>
        </div>
      `,
      options: ['Kekurangan', 'Kelebihan laba', 'Keseimbangan', 'Tabungan'],
      answerIndex: 0,
      answer: 'Kekurangan',
      explanation: 'Defisit berarti kekurangan dalam kas/anggaran belanja (pengeluaran lebih banyak dari pemasukan).',
      source: 'original'
    },
    {
      id: 'orig-sinonim-007',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'KREDIBEL',
      prompt: 'Sinonim: KREDIBEL',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">KREDIBEL = ....</span>
        </div>
      `,
      options: ['Dapat dipercaya', 'Meragukan', 'Mudah goyah', 'Sukar dinilai'],
      answerIndex: 0,
      answer: 'Dapat dipercaya',
      explanation: 'Kredibel berarti dapat dipercaya dan andal integritasnya.',
      source: 'original'
    },
    {
      id: 'orig-sinonim-008',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'INSINUASI',
      prompt: 'Sinonim: INSINUASI',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">INSINUASI = ....</span>
        </div>
      `,
      options: ['Sindiran halus', 'Pujian terbuka', 'Ajakan damai', 'Perintah tegas'],
      answerIndex: 0,
      answer: 'Sindiran halus',
      explanation: 'Insinuasi berarti sindiran tersembunyi atau tidak langsung yang bertujuan menuduh.',
      source: 'original'
    },
    {
      id: 'orig-sinonim-009',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'ANULIR',
      prompt: 'Sinonim: ANULIR',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">ANULIR = ....</span>
        </div>
      `,
      options: ['Membatalkan', 'Mengesahkan', 'Menambahkan', 'Memperbaiki'],
      answerIndex: 0,
      answer: 'Membatalkan',
      explanation: 'Menganulir berarti membatalkan atau menyatakan tidak sah suatu keputusan/gol.',
      source: 'original'
    },
    {
      id: 'orig-sinonim-010',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'VIRTUAL',
      prompt: 'Sinonim: VIRTUAL',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">VIRTUAL = ....</span>
        </div>
      `,
      options: ['Maya / Simulasi', 'Fisik nyata', 'Kuno', 'Abadi'],
      answerIndex: 0,
      answer: 'Maya / Simulasi',
      explanation: 'Virtual bermakna tampil nyata dalam wujud simulasi komputer atau maya.',
      source: 'original'
    },
    {
      id: 'orig-sinonim-011',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'MUTAKHIR',
      prompt: 'Sinonim: MUTAKHIR',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">MUTAKHIR = ....</span>
        </div>
      `,
      options: ['Paling modern', 'Ketinggalan zaman', 'Sederhana', 'Terselubung'],
      answerIndex: 0,
      answer: 'Paling modern',
      explanation: 'Mutakhir berarti terakhir, terbaru, atau paling modern (canggih).',
      source: 'original'
    },
    {
      id: 'orig-sinonim-012',
      type: 'sinonim',
      tag: 'Sinonim (Persamaan Kata)',
      word: 'KLIMAKS',
      prompt: 'Sinonim: KLIMAKS',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah kata yang bersinonim dengan:</span>
          <span class="vocab-target">KLIMAKS = ....</span>
        </div>
      `,
      options: ['Titik puncak', 'Awal mula', 'Jalan buntu', 'Penurunan'],
      answerIndex: 0,
      answer: 'Titik puncak',
      explanation: 'Klimaks berarti puncak dari suatu hal, kejadian, atau alur cerita.',
      source: 'original'
    }
  ],

  // 3. Antonim (11 Soal Original)
  antonim: [
    {
      id: 'orig-antonim-001',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'KONVEKS',
      prompt: 'Antonim: KONVEKS',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">KONVEKS &ne; ....</span>
        </div>
      `,
      options: ['Cekung (Konkaf)', 'Cembung', 'Datar rata', 'Meruncing'],
      answerIndex: 0,
      answer: 'Cekung (Konkaf)',
      explanation: 'Konveks berarti cembung, lawan katanya adalah konkaf atau cekung.',
      source: 'original'
    },
    {
      id: 'orig-antonim-002',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'MAYA',
      prompt: 'Antonim: MAYA',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">MAYA &ne; ....</span>
        </div>
      `,
      options: ['Nyata', 'Semu', 'Khayalan', 'Bayangan'],
      answerIndex: 0,
      answer: 'Nyata',
      explanation: 'Maya berarti semu atau hanya ada dalam angan-angan, lawannya adalah nyata.',
      source: 'original'
    },
    {
      id: 'orig-antonim-003',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'PROGRESIF',
      prompt: 'Antonim: PROGRESIF',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">PROGRESIF &ne; ....</span>
        </div>
      `,
      options: ['Statis / Regresif', 'Maju berkembang', 'Dinamis', 'Aktif bergerak'],
      answerIndex: 0,
      answer: 'Statis / Regresif',
      explanation: 'Progresif berarti ke arah kemajuan, lawan katanya adalah statis (jalan di tempat) atau regresif (mundur).',
      source: 'original'
    },
    {
      id: 'orig-antonim-004',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'NOMADEN',
      prompt: 'Antonim: NOMADEN',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">NOMADEN &ne; ....</span>
        </div>
      `,
      options: ['Menetap', 'Berpindah-pindah', 'Mengembara', 'Berkelana'],
      answerIndex: 0,
      answer: 'Menetap',
      explanation: 'Nomaden berarti berpindah-pindah dari satu tempat ke tempat lain, lawan katanya adalah menetap.',
      source: 'original'
    },
    {
      id: 'orig-antonim-005',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'PARADOKSAL',
      prompt: 'Antonim: PARADOKSAL',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">PARADOKSAL &ne; ....</span>
        </div>
      `,
      options: ['Selaras / Sejalan', 'Bertentangan', 'Aneh / Ganjil', 'Kontradiktif'],
      answerIndex: 0,
      answer: 'Selaras / Sejalan',
      explanation: 'Paradoksal berarti seolah-olah bertentangan dengan kebenaran umum, lawannya adalah selaras atau sejalan.',
      source: 'original'
    },
    {
      id: 'orig-antonim-006',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'SPORADIS',
      prompt: 'Antonim: SPORADIS',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">SPORADIS &ne; ....</span>
        </div>
      `,
      options: ['Teratur / Rutin', 'Jarang sekali', 'Kadang-kadang', 'Acak'],
      answerIndex: 0,
      answer: 'Teratur / Rutin',
      explanation: 'Sporadis bermakna keadaan yang tidak menentu atau sesekali, lawannya adalah teratur, rutin, atau kontinu.',
      source: 'original'
    },
    {
      id: 'orig-antonim-007',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'AMATIR',
      prompt: 'Antonim: AMATIR',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">AMATIR &ne; ....</span>
        </div>
      `,
      options: ['Profesional', 'Pemula', 'Peminat biasa', 'Awam'],
      answerIndex: 0,
      answer: 'Profesional',
      explanation: 'Amatir berarti kegiatan yang dilakukan atas dasar kegemaran/bukan mata pencaharian, lawannya adalah profesional.',
      source: 'original'
    },
    {
      id: 'orig-antonim-008',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'ANTAGONIS',
      prompt: 'Antonim: ANTAGONIS',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">ANTAGONIS &ne; ....</span>
        </div>
      `,
      options: ['Protagonis', 'Musuh', 'Penentang', 'Pemberontak'],
      answerIndex: 0,
      answer: 'Protagonis',
      explanation: 'Antagonis berarti pihak yang menentang atau tokoh jahat, lawannya adalah protagonis.',
      source: 'original'
    },
    {
      id: 'orig-antonim-009',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'PASIF',
      prompt: 'Antonim: PASIF',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">PASIF &ne; ....</span>
        </div>
      `,
      options: ['Aktif', 'Diam', 'Lesu', 'Tenang'],
      answerIndex: 0,
      answer: 'Aktif',
      explanation: 'Pasif berarti tidak aktif atau menerima saja, lawan katanya adalah aktif/proaktif.',
      source: 'original'
    },
    {
      id: 'orig-antonim-010',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'MONOTON',
      prompt: 'Antonim: MONOTON',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">MONOTON &ne; ....</span>
        </div>
      `,
      options: ['Bervariasi', 'Seragam', 'Membosankan', 'Datar'],
      answerIndex: 0,
      answer: 'Bervariasi',
      explanation: 'Monoton berarti berulang-ulang tanpa variasi, lawan katanya adalah bervariasi atau dinamis.',
      source: 'original'
    },
    {
      id: 'orig-antonim-011',
      type: 'antonim',
      tag: 'Antonim (Lawan Kata)',
      word: 'PLURAL',
      prompt: 'Antonim: PLURAL',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pilihlah lawan kata (antonim) dari:</span>
          <span class="vocab-target antonim-target">PLURAL &ne; ....</span>
        </div>
      `,
      options: ['Tunggal', 'Majemuk', 'Banyak', 'Kompleks'],
      answerIndex: 0,
      answer: 'Tunggal',
      explanation: 'Plural berarti majemuk atau lebih dari satu (jamak), lawannya adalah tunggal (singular).',
      source: 'original'
    }
  ],

  // 4. Korelasi Makna & Pengelompokan Kata (5 Soal Original)
  korelasi: [
    {
      id: 'orig-korelasi-001',
      type: 'korelasi',
      tag: 'Korelasi Makna & Pengelompokan',
      prompt: 'Manakah kata yang TIDAK termasuk dalam kelompoknya? (Elang, Gagak, Burung Hantu, Harimau)',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pengelompokan Kata:</span>
          <span style="font-size:1.15rem; font-weight:800; color:#0f172a;">Manakah kata yang TIDAK termasuk dalam kelompoknya?</span>
        </div>
      `,
      options: ['Elang', 'Gagak', 'Burung Hantu', 'Harimau'],
      answerIndex: 3,
      answer: 'Harimau',
      explanation: 'Elang, Gagak, dan Burung Hantu adalah unggas/burung, sedangkan Harimau adalah binatang mamalia darat.',
      source: 'original'
    },
    {
      id: 'orig-korelasi-002',
      type: 'korelasi',
      tag: 'Korelasi Makna & Pengelompokan',
      prompt: 'Manakah alat musik yang TIDAK sekelompok berdasarkan cara memainkannya? (Gitar, Biola, Cello, Terompet)',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pengelompokan Kata:</span>
          <span style="font-size:1.15rem; font-weight:800; color:#0f172a;">Manakah alat musik yang TIDAK sekelompok berdasarkan cara memainkannya?</span>
        </div>
      `,
      options: ['Gitar', 'Biola', 'Cello', 'Terompet'],
      answerIndex: 3,
      answer: 'Terompet',
      explanation: 'Gitar, Biola, dan Cello dimainkan dengan cara dipetik/digesek (alat musik dawai), sedangkan Terompet adalah alat musik tiup.',
      source: 'original'
    },
    {
      id: 'orig-korelasi-003',
      type: 'korelasi',
      tag: 'Korelasi Makna & Pengelompokan',
      prompt: 'Manakah benda yang TIDAK termasuk dalam kelompoknya? (Bumi, Mars, Jupiter, Matahari)',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pengelompokan Kata:</span>
          <span style="font-size:1.15rem; font-weight:800; color:#0f172a;">Manakah benda yang TIDAK termasuk dalam kelompoknya?</span>
        </div>
      `,
      options: ['Bumi', 'Mars', 'Jupiter', 'Matahari'],
      answerIndex: 3,
      answer: 'Matahari',
      explanation: 'Bumi, Mars, dan Jupiter adalah planet, sedangkan Matahari adalah bintang induk di pusat tata surya.',
      source: 'original'
    },
    {
      id: 'orig-korelasi-004',
      type: 'korelasi',
      tag: 'Korelasi Makna & Pengelompokan',
      prompt: 'Manakah perkakas yang TIDAK sekelompok berdasarkan fungsi utamanya? (Sendok, Garpu, Sumpit, Panci)',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pengelompokan Kata:</span>
          <span style="font-size:1.15rem; font-weight:800; color:#0f172a;">Manakah perkakas yang TIDAK sekelompok berdasarkan fungsi utamanya?</span>
        </div>
      `,
      options: ['Sendok', 'Garpu', 'Sumpit', 'Panci'],
      answerIndex: 3,
      answer: 'Panci',
      explanation: 'Sendok, Garpu, dan Sumpit adalah alat makan, sedangkan Panci adalah alat memasak/peralatan dapur.',
      source: 'original'
    },
    {
      id: 'orig-korelasi-005',
      type: 'korelasi',
      tag: 'Korelasi Makna & Pengelompokan',
      prompt: 'Manakah istilah yang TIDAK sekelompok dalam kategori mata uang? (Rupiah, Ringgit, Dolar, Saham)',
      promptHtml: `
        <div class="vocab-prompt-block">
          <span class="vocab-label">Pengelompokan Kata:</span>
          <span style="font-size:1.15rem; font-weight:800; color:#0f172a;">Manakah istilah yang TIDAK sekelompok dalam kategori mata uang?</span>
        </div>
      `,
      options: ['Rupiah', 'Ringgit', 'Dolar', 'Saham'],
      answerIndex: 3,
      answer: 'Saham',
      explanation: 'Rupiah, Ringgit, dan Dolar adalah mata uang resmi negara (currency), sedangkan Saham adalah surat berharga/instrumen investasi.',
      source: 'original'
    }
  ],

  // Kategori baru (diisi oleh generator)
  logika: [],
  deret: []
};

export function flattenQuestionBank(bank) {
  return Object.values(bank).flat();
}

// --- Bank Data Original: Tes Ketelitian Data ---
export const OriginalRealDataPool = {
  names: [
    'Muhammad Fadhil Ramadhan',
    'Bambang Soeprapto, S.T.',
    'Dr. Hj. Siti Nurjanah, M.Pd.',
    'PT. Bank Central Asia Tbk.',
    'PT. Telkom Indonesia (Persero)',
    'Kementerian Keuangan RI',
    'Raden Mas Suryokusumo',
    'Anindya Putri Maharani',
    'Ir. H. Achmad Zulkarnaen',
    'CV. Mitra Mandiri Sejahtera'
  ],
  addresses: [
    'Jl. Sudirman No. 45 Kav. 12',
    'Komp. Bintaro Jaya Sektor 9',
    'Graha Niaga Lt. 18 Suite 2',
    'RT 004 / RW 012 Kebayoran',
    'Gedung Wisma 46 Lt. 24',
    'Jl. MH Thamrin Blok A-3/7'
  ],
  lookalikePairs: [
    ['0', '8'], ['0', 'O'], ['8', 'B'], ['1', 'I'], ['1', 'l'], ['1', '7'],
    ['3', '8'], ['5', 'S'], ['6', 'b'], ['9', 'q'], ['2', 'Z'], ['V', 'U'],
    ['D', 'O'], ['C', 'G'], ['E', 'F'], ['P', 'R'], ['M', 'N'], ['K', 'X']
  ]
};

// --- Bank Data Original: Psikotes Hafalan Kata (IST ME) ---
export const OriginalMemoryDataSets = {
  set1: {
    id: 'set1',
    title: 'Set 1: Standar IST (Bunga, Perkakas, Burung, Kesenian, Binatang)',
    categories: [
      { name: 'BUNGA', icon: '🌸', words: ['Dahlia', 'Flamboyan', 'Laret', 'Soka', 'Yasmin'] },
      { name: 'PERKAKAS', icon: '🔨', words: ['Cangkul', 'Jarum', 'Kikir', 'Palu', 'Wajan'] },
      { name: 'BURUNG', icon: '🦅', words: ['Elang', 'Itik', 'Tekukur', 'Nuri', 'Walet'] },
      { name: 'KESENIAN', icon: '🎭', words: ['Arca', 'Gamelan', 'Opera', 'Quintet', 'Ukiran'] },
      { name: 'BINATANG', icon: '🐯', words: ['Beruang', 'Harimau', 'Rusa', 'Zebra', 'Musang'] }
    ]
  },
  set2: {
    id: 'set2',
    title: 'Set 2: IST Alternatif (Buah, Kendaraan, Profesi, Kota, Alat Musik)',
    categories: [
      { name: 'BUAH', icon: '🍎', words: ['Apel', 'Blewah', 'Cempedak', 'Delima', 'Mangga'] },
      { name: 'KENDARAAN', icon: '🚗', words: ['Fuso', 'Gondola', 'Helikopter', 'Jeep', 'Kapal'] },
      { name: 'PROFESI', icon: '💼', words: ['Nelayan', 'Operator', 'Pilot', 'Satpam', 'Tentara'] },
      { name: 'KOTA', icon: '🏙️', words: ['Bandung', 'Jakarta', 'Kupang', 'Medan', 'Surabaya'] },
      { name: 'ALAT MUSIK', icon: '🎸', words: ['Angklung', 'Biola', 'Cello', 'Gitar', 'Kendang'] }
    ]
  }
};
