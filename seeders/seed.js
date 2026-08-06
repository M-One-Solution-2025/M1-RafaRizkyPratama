require('dotenv').config();
const bcrypt = require('bcryptjs');
const slugify = require('slugify');
const {
  sequelize, Role, User, Major, Category, News, Teacher,
  Testimonial, IndustryPartner, Achievement, Setting, Announcement,
} = require('../models');

async function seed() {
  await sequelize.sync({ force: true }); // WARNING: reset database setiap kali dijalankan
  console.log('Database disinkronkan (tabel dibuat ulang)...');

  // Roles
  const [admin, operator, guru, kepsek] = await Role.bulkCreate([
    { name: 'admin', label: 'Administrator' },
    { name: 'operator', label: 'Operator Sekolah' },
    { name: 'guru', label: 'Guru' },
    { name: 'kepala_sekolah', label: 'Kepala Sekolah' },
  ]);

  // Admin user
  const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin12345!', 10);
  await User.create({
    name: 'Administrator',
    email: process.env.ADMIN_EMAIL || 'admin@sekolah.sch.id',
    password: hashedPassword,
    roleId: admin.id,
  });

  // Majors (Jurusan)
  const majors = await Major.bulkCreate([
    { name: 'Rekayasa Perangkat Lunak', slug: 'rekayasa-perangkat-lunak', description: 'Kompetensi keahlian di bidang pengembangan software, web, mobile, dan database.', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600' },
    { name: 'Teknik Komputer dan Jaringan', slug: 'teknik-komputer-jaringan', description: 'Kompetensi keahlian di bidang jaringan komputer, server administration, dan infrastruktur IT.', image: 'https://images.unsplash.com/photo-1597852074816-d933c4d2b988?q=80&w=600' },
    { name: 'Multimedia', slug: 'multimedia', description: 'Kompetensi keahlian di bidang desain grafis, video editing, fotografi, dan animasi.', image: 'https://images.unsplash.com/photo-1504164996022-09080787b6b3?q=80&w=600' },
    { name: 'Akuntansi', slug: 'akuntansi', description: 'Kompetensi keahlian di bidang akuntansi keuangan, administrasi pajak, dan spreadsheet.', image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600' },
  ]);

  // Categories
  const [catAkademik, catKesiswaan, catPrestasi] = await Category.bulkCreate([
    { name: 'Akademik', slug: 'akademik' },
    { name: 'Kesiswaan', slug: 'kesiswaan' },
    { name: 'Prestasi', slug: 'prestasi' },
  ]);

  const adminUser = await User.findOne({ where: { roleId: admin.id } });

  // Sample news
  await News.bulkCreate([
    {
      categoryId: catAkademik.id, authorId: adminUser.id,
      title: 'Penerimaan Peserta Didik Baru Tahun Ajaran 2026/2027 Resmi Dibuka',
      slug: slugify('Penerimaan Peserta Didik Baru Tahun Ajaran 2026/2027', { lower: true, strict: true }) + '-' + Date.now(),
      excerpt: 'Sekolah membuka pendaftaran PPDB jalur prestasi dan reguler mulai bulan ini.',
      content: 'Sekolah dengan bangga mengumumkan bahwa pendaftaran peserta didik baru untuk tahun ajaran 2026/2027 telah resmi dibuka. Calon siswa dapat mendaftar melalui formulir online yang tersedia di website resmi sekolah.',
      status: 'published', publishedAt: new Date(),
      thumbnail: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600'
    },
    {
      categoryId: catPrestasi.id, authorId: adminUser.id,
      title: 'Tim Robotik Sekolah Raih Juara 1 Tingkat Provinsi',
      slug: slugify('Tim Robotik Sekolah Raih Juara 1 Tingkat Provinsi', { lower: true, strict: true }) + '-' + Date.now(),
      excerpt: 'Prestasi membanggakan dari tim ekstrakurikuler robotik dalam kompetisi tingkat provinsi.',
      content: 'Tim robotik sekolah berhasil meraih juara 1 dalam kompetisi robotik tingkat provinsi yang diselenggarakan pekan lalu. Prestasi ini menjadi bukti nyata kualitas pembinaan ekstrakurikuler di sekolah.',
      status: 'published', publishedAt: new Date(),
      thumbnail: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?q=80&w=600'
    },
    {
      categoryId: catKesiswaan.id, authorId: adminUser.id,
      title: 'Pelaksanaan Masa Pengenalan Lingkungan Sekolah (MPLS) 2026',
      slug: slugify('Pelaksanaan MPLS 2026', { lower: true, strict: true }) + '-' + Date.now(),
      excerpt: 'Kegiatan MPLS bagi siswa baru akan dilaksanakan dengan tema kolaborasi dan karakter.',
      content: 'Masa Pengenalan Lingkungan Sekolah (MPLS) untuk siswa baru tahun ajaran ini akan mengusung tema kolaborasi dan penguatan karakter, dilaksanakan selama tiga hari.',
      status: 'published', publishedAt: new Date(),
      thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=600'
    },
  ]);

  // Announcement
  await Announcement.create({
    title: 'Jadwal Ujian Tengah Semester Ganjil',
    content: 'Diberitahukan kepada seluruh siswa bahwa Ujian Tengah Semester Ganjil akan dilaksanakan sesuai jadwal yang telah ditentukan oleh masing-masing wali kelas.',
    publishedAt: new Date(),
  });

  // Teacher samples
  await Teacher.bulkCreate([
    {
      majorId: majors[0].id, name: 'Budi Santoso, S.Kom', nip: '198501012010011001',
      position: 'Kepala Sekolah', subject: 'Pemrograman Web',
      bio: 'Berpengalaman lebih dari 15 tahun di dunia pendidikan kejuruan.',
      photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600'
    },
    {
      majorId: majors[2].id, name: 'Siti Aminah, S.Pd', nip: '198703122011022002',
      position: 'Waka Kesiswaan', subject: 'Bahasa Inggris',
      bio: 'Mengajar Bahasa Inggris dengan metode interaktif dan menyenangkan.',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600'
    },
    {
      majorId: majors[0].id, name: 'Rahmat Hidayat, M.T', nip: '199008242015041003',
      position: 'Ketua Jurusan RPL', subject: 'Pemrograman Web & Mobile',
      bio: 'Praktisi industri software yang kini fokus mendidik generasi muda.',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600'
    }
  ]);

  // Testimonials
  await Testimonial.bulkCreate([
    { name: 'Rina Amelia', job: 'Software Engineer', company: 'PT Teknologi Nusantara', message: 'Bekal ilmu yang saya dapatkan di sekolah ini sangat membantu karier saya di dunia IT.', graduationYear: 2020, photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200' },
    { name: 'Dimas Prakoso', job: 'Network Engineer', company: 'PT Telco Indonesia', message: 'Fasilitas laboratorium jaringan yang modern membuat saya siap kerja setelah lulus.', graduationYear: 2021, photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200' },
  ]);

  // Industry partners
  await IndustryPartner.bulkCreate([
    { name: 'PT Teknologi Nusantara', logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200' },
    { name: 'PT Telco Indonesia', logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?q=80&w=200' },
  ]);

  // Achievements
  await Achievement.bulkCreate([
    { title: 'Juara 1 Lomba Kompetensi Siswa (LKS) Bidang IT', year: 2025, level: 'Provinsi', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600' },
    { title: 'Juara 2 Olimpiade Sains Nasional', year: 2024, level: 'Nasional', image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=600' },
  ]);

  // Settings
  await Setting.bulkCreate([
    { key: 'school_name', value: 'SMK Negeri Harapan Bangsa' },
    { key: 'address', value: 'Jl. Pendidikan No. 1, Yogyakarta' },
    { key: 'phone', value: '(0274) 123456' },
    { key: 'email', value: 'info@sekolah.sch.id' },
  ]);

  console.log('✓ Seeding selesai!');
  console.log(`  Login admin: ${process.env.ADMIN_EMAIL || 'admin@sekolah.sch.id'} / ${process.env.ADMIN_PASSWORD || 'Admin12345!'}`);
  process.exit(0);
}

seed().catch(err => {
  console.error('Seeding gagal:', err);
  process.exit(1);
});
