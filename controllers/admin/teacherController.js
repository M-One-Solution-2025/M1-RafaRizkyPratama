const { Teacher, Major } = require('../../models');

exports.index = async (req, res) => {
  const items = await Teacher.findAll({ include: Major, order: [['name', 'ASC']] });
  res.render('admin/teachers/index', { title: 'Kelola Guru & Staff', layout: 'admin/layout', items });
};

exports.create = async (req, res) => {
  const majors = await Major.findAll();
  res.render('admin/teachers/form', { title: 'Tambah Guru & Staff', layout: 'admin/layout', item: null, majors });
};

exports.store = async (req, res) => {
  try {
    const { name, nip, position, subject, bio, majorId } = req.body;
    await Teacher.create({
      name, nip, position, subject, bio,
      majorId: majorId || null,
      photo: req.file ? req.file.filename : null,
    });
    req.flash('success', 'Guru & Staff berhasil ditambahkan.');
    res.redirect('/admin/teachers');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal menambahkan Guru & Staff.');
    res.redirect('/admin/teachers/create');
  }
};

exports.edit = async (req, res) => {
  const [item, majors] = await Promise.all([
    Teacher.findByPk(req.params.id),
    Major.findAll(),
  ]);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  res.render('admin/teachers/form', { title: 'Edit Guru & Staff', layout: 'admin/layout', item, majors });
};

exports.update = async (req, res) => {
  try {
    const item = await Teacher.findByPk(req.params.id);
    if (!item) return res.status(404).render('errors/404', { layout: false });
    const { name, nip, position, subject, bio, majorId } = req.body;
    await item.update({
      name, nip, position, subject, bio,
      majorId: majorId || null,
      photo: req.file ? req.file.filename : item.photo,
    });
    req.flash('success', 'Guru & Staff berhasil diperbarui.');
    res.redirect('/admin/teachers');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal memperbarui Guru & Staff.');
    res.redirect('/admin/teachers');
  }
};

exports.destroy = async (req, res) => {
  await Teacher.destroy({ where: { id: req.params.id } });
  req.flash('success', 'Guru & Staff berhasil dihapus.');
  res.redirect('/admin/teachers');
};
