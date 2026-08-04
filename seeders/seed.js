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
    { name: 'Rekayasa Perangkat Lunak', slug: 'rekayasa-perangkat-lunak', description: 'Kompetensi keahlian di bidang pengembangan software dan aplikasi.' },
    { name: 'Teknik Komputer dan Jaringan', slug: 'teknik-komputer-jaringan', description: 'Kompetensi keahlian di bidang jaringan komputer dan infrastruktur IT.' },
    { name: 'Multimedia', slug: 'multimedia', description: 'Kompetensi keahlian di bidang desain grafis, video, dan animasi.' },
    { name: 'Akuntansi', slug: 'akuntansi', description: 'Kompetensi keahlian di bidang akuntansi dan keuangan.' },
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
    },
    {
      categoryId: catPrestasi.id, authorId: adminUser.id,
      title: 'Tim Robotik Sekolah Raih Juara 1 Tingkat Provinsi',
      slug: slugify('Tim Robotik Sekolah Raih Juara 1 Tingkat Provinsi', { lower: true, strict: true }) + '-' + Date.now(),
      excerpt: 'Prestasi membanggakan dari tim ekstrakurikuler robotik dalam kompetisi tingkat provinsi.',
      content: 'Tim robotik sekolah berhasil meraih juara 1 dalam kompetisi robotik tingkat provinsi yang diselenggarakan pekan lalu. Prestasi ini menjadi bukti nyata kualitas pembinaan ekstrakurikuler di sekolah.',
      status: 'published', publishedAt: new Date(),
    },
    {
      categoryId: catKesiswaan.id, authorId: adminUser.id,
      title: 'Pelaksanaan Masa Pengenalan Lingkungan Sekolah (MPLS) 2026',
      slug: slugify('Pelaksanaan MPLS 2026', { lower: true, strict: true }) + '-' + Date.now(),
      excerpt: 'Kegiatan MPLS bagi siswa baru akan dilaksanakan dengan tema kolaborasi dan karakter.',
      content: 'Masa Pengenalan Lingkungan Sekolah (MPLS) untuk siswa baru tahun ajaran ini akan mengusung tema kolaborasi dan penguatan karakter, dilaksanakan selama tiga hari.',
      status: 'published', publishedAt: new Date(),
    },
  ]);

  // Announcement
  await Announcement.create({
    title: 'Jadwal Ujian Tengah Semester Ganjil',
    content: 'Diberitahukan kepada seluruh siswa bahwa Ujian Tengah Semester Ganjil akan dilaksanakan sesuai jadwal yang telah ditentukan oleh masing-masing wali kelas.',
    publishedAt: new Date(),
  });

  // Teacher sample
  await Teacher.create({
    majorId: majors[0].id, name: 'Budi Santoso, S.Kom', nip: '198501012010011001',
    position: 'Kepala Sekolah', subject: 'Pemrograman Web',
    bio: 'Berpengalaman lebih dari 15 tahun di dunia pendidikan kejuruan.',
  });

  // Testimonials
  await Testimonial.bulkCreate([
    { name: 'Rina Amelia', job: 'Software Engineer', company: 'PT Teknologi Nusantara', message: 'Bekal ilmu yang saya dapatkan di sekolah ini sangat membantu karier saya di dunia IT.', graduationYear: 2020 },
    { name: 'Dimas Prakoso', job: 'Network Engineer', company: 'PT Telco Indonesia', message: 'Fasilitas laboratorium jaringan yang modern membuat saya siap kerja setelah lulus.', graduationYear: 2021 },
  ]);

  // Industry partners
  await IndustryPartner.bulkCreate([
    { name: 'PT Teknologi Nusantara', logo: 'partner-placeholder.png' },
    { name: 'PT Telco Indonesia', logo: 'partner-placeholder.png' },
  ]);

  // Achievements
  await Achievement.bulkCreate([
    { title: 'Juara 1 Lomba Kompetensi Siswa (LKS) Bidang IT', year: 2025, level: 'Provinsi' },
    { title: 'Juara 2 Olimpiade Sains Nasional', year: 2024, level: 'Nasional' },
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
