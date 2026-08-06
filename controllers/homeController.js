const { News, Major, Testimonial, IndustryPartner, Achievement, Setting, Teacher } = require('../models');

exports.index = async (req, res) => {
  const [news, majors, testimonials, partners, achievements] = await Promise.all([
    News.findAll({ where: { status: 'published' }, order: [['publishedAt', 'DESC']], limit: 3 }),
    Major.findAll({ limit: 8 }),
    Testimonial.findAll({ limit: 6 }),
    IndustryPartner.findAll(),
    Achievement.findAll({ order: [['year', 'DESC']], limit: 6 }),
  ]);

  const settingsRows = await Setting.findAll();
  const settings = {};
  settingsRows.forEach(s => settings[s.key] = s.value);

  res.render('home', {
    title: 'Beranda',
    news, majors, testimonials, partners, achievements, settings,
  });
};

exports.about = async (req, res) => {
  const teachers = await Teacher.findAll({ include: Major, order: [['name', 'ASC']] });
  res.render('about', { title: 'Tentang Sekolah', teachers });
};

exports.showAdvantage = (req, res) => {
  const slug = req.params.slug;
  const advantages = {
    'akreditasi-a': {
      title: 'Akreditasi A',
      icon: 'award',
      image: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1200',
      description: 'Sekolah kami telah terakreditasi A (Unggul) oleh BAN-S/M secara konsisten. Hal ini membuktikan bahwa seluruh aspek pendidikan di sekolah kami—mulai dari kurikulum, kompetensi pengajar, sarana prasarana, hingga manajemen kelulusan—telah memenuhi standar tertinggi yang ditetapkan pemerintah.',
      details: [
        'Kurikulum standar industri nasional.',
        'Fasilitas pendukung pembelajaran kelas A.',
        'Sertifikat kelulusan yang diakui luas oleh dunia usaha dan industri.',
        'Penilaian mutu berkala untuk mempertahankan pelayanan terbaik.'
      ]
    },
    'teaching-factory': {
      title: 'Teaching Factory',
      icon: 'factory',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200',
      description: 'Konsep pembelajaran Teaching Factory (TEFA) mensimulasikan lingkungan kerja nyata industri ke dalam kelas. Siswa tidak hanya belajar teori, tetapi langsung mengerjakan pesanan riil dan proyek komersial dari mitra industri, sehingga melatih kompetensi teknis sekaligus etos kerja profesional.',
      details: [
        'Produksi software dan aplikasi riil oleh siswa RPL.',
        'Jasa perbaikan dan instalasi jaringan oleh siswa TKJ.',
        'Studio konten kreatif dan produksi video oleh siswa Multimedia.',
        'Pembimbingan langsung oleh praktisi industri.'
      ]
    },
    'laboratorium-modern': {
      title: 'Laboratorium Modern',
      icon: 'flask-conical',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200',
      description: 'Kami menyediakan laboratorium khusus untuk masing-masing jurusan dengan spesifikasi komputer dan perangkat pendukung standar industri terbaru. Setiap siswa dijamin memiliki rasio penggunaan 1 unit komputer per anak saat praktikum untuk memaksimalkan proses penyerapan materi.',
      details: [
        'Laboratorium RPL: Komputer berspesifikasi tinggi untuk coding dan kompilasi.',
        'Laboratorium TKJ: Perangkat Cisco/Mikrotik, routerboard, cabling, dan instalasi server.',
        'Laboratorium Multimedia: Studio foto, green screen, kamera DSLR, dan software editing berlisensi.',
        'Laboratorium Akuntansi: Perangkat komputer akuntansi lengkap dengan software akuntansi terstandar.'
      ]
    },
    'sertifikasi-bnsp': {
      title: 'Sertifikasi BNSP',
      icon: 'badge-check',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200',
      description: 'Sebagai Lembaga Sertifikasi Profesi Pihak Pertama (LSP-P1) resmi yang terlisensi oleh Badan Nasional Sertifikasi Profesi (BNSP), kami menyelenggarakan ujian kompetensi mandiri. Lulusan kami dibekali dengan Sertifikat Garuda BNSP yang diakui secara nasional di dunia kerja.',
      details: [
        'Penguji (asesor) internal dan eksternal bersertifikat BNSP.',
        'Tempat Uji Kompetensi (TUK) mandiri di sekolah.',
        'Sertifikat kompetensi keahlian resmi berlambang burung garuda.',
        'Meningkatkan daya saing lulusan secara instan di bursa kerja.'
      ]
    },
    'perpustakaan-digital': {
      title: 'Perpustakaan Digital',
      icon: 'book-open',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1200',
      description: 'Perpustakaan digital kami mempermudah siswa mengakses ribuan e-book, jurnal ilmiah, bahan ajar, dan literatur dari mana saja dan kapan saja. Dilengkapi area baca mandiri ber-AC dan komputer akses internet cepat di lingkungan perpustakaan fisik.',
      details: [
        'Akses 24/7 ke koleksi buku digital sekolah.',
        'Kerjasama dengan perpustakaan daerah dan perpustakaan nasional.',
        'Fasilitas e-reading tablet yang bisa dipinjam oleh siswa.',
        'Sistem pencarian buku digital modern berbasis katalog elektronik (OPAC).'
      ]
    },
    'wifi-area': {
      title: 'WiFi Area',
      icon: 'wifi',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200',
      description: 'Seluruh area kampus tercover oleh jaringan internet nirkabel (WiFi) berkecepatan tinggi dengan sistem bandwidth management yang adil. Akses internet difilter secara cerdas untuk keamanan dan hanya ditujukan untuk mendukung kebutuhan riset, pengerjaan tugas, dan praktikum pembelajaran.',
      details: [
        'Kecepatan internet fiber optic hingga ratusan Mbps.',
        'Sistem login siswa mandiri berbasis akun sekolah.',
        'Filter internet sehat demi keamanan browsing siswa.',
        'Coverage luas mencakup kelas, lab, taman, dan perpustakaan.'
      ]
    }
  };

  const item = advantages[slug];
  if (!item) return res.status(404).render('errors/404', { layout: false });

  res.render('keunggulan/show', { title: item.title, item });
};
