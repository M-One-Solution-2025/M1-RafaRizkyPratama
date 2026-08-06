const { Achievement } = require('../../models');

exports.index = async (req, res) => {
  const items = await Achievement.findAll({ order: [['year', 'DESC'], ['title', 'ASC']] });
  res.render('admin/achievements/index', { title: 'Kelola Prestasi', layout: 'admin/layout', items });
};

exports.create = (req, res) => {
  res.render('admin/achievements/form', { title: 'Tambah Prestasi', layout: 'admin/layout', item: null });
};

exports.store = async (req, res) => {
  try {
    const { title, year, level } = req.body;
    await Achievement.create({
      title, year, level,
      image: req.file ? req.file.filename : null,
    });
    req.flash('success', 'Prestasi berhasil ditambahkan.');
    res.redirect('/admin/achievements');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal menambahkan prestasi.');
    res.redirect('/admin/achievements/create');
  }
};

exports.edit = async (req, res) => {
  const item = await Achievement.findByPk(req.params.id);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  res.render('admin/achievements/form', { title: 'Edit Prestasi', layout: 'admin/layout', item });
};

exports.update = async (req, res) => {
  try {
    const item = await Achievement.findByPk(req.params.id);
    if (!item) return res.status(404).render('errors/404', { layout: false });
    const { title, year, level } = req.body;
    await item.update({
      title, year, level,
      image: req.file ? req.file.filename : item.image,
    });
    req.flash('success', 'Prestasi berhasil diperbarui.');
    res.redirect('/admin/achievements');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal memperbarui prestasi.');
    res.redirect('/admin/achievements');
  }
};

exports.destroy = async (req, res) => {
  await Achievement.destroy({ where: { id: req.params.id } });
  req.flash('success', 'Prestasi berhasil dihapus.');
  res.redirect('/admin/achievements');
};
