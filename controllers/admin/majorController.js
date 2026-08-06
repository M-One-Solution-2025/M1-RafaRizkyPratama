const { Major } = require('../../models');
const slugify = require('slugify');

exports.index = async (req, res) => {
  const items = await Major.findAll({ order: [['name', 'ASC']] });
  res.render('admin/majors/index', { title: 'Kelola Jurusan', layout: 'admin/layout', items });
};

exports.create = (req, res) => {
  res.render('admin/majors/form', { title: 'Tambah Jurusan', layout: 'admin/layout', item: null });
};

exports.store = async (req, res) => {
  try {
    const { name, description } = req.body;
    await Major.create({
      name,
      slug: slugify(name, { lower: true, strict: true }),
      description,
      image: req.file ? req.file.filename : null,
    });
    req.flash('success', 'Jurusan berhasil ditambahkan.');
    res.redirect('/admin/majors');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal menambahkan jurusan.');
    res.redirect('/admin/majors/create');
  }
};

exports.edit = async (req, res) => {
  const item = await Major.findByPk(req.params.id);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  res.render('admin/majors/form', { title: 'Edit Jurusan', layout: 'admin/layout', item });
};

exports.update = async (req, res) => {
  try {
    const item = await Major.findByPk(req.params.id);
    if (!item) return res.status(404).render('errors/404', { layout: false });
    const { name, description } = req.body;
    await item.update({
      name,
      slug: slugify(name, { lower: true, strict: true }),
      description,
      image: req.file ? req.file.filename : item.image,
    });
    req.flash('success', 'Jurusan berhasil diperbarui.');
    res.redirect('/admin/majors');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal memperbarui jurusan.');
    res.redirect('/admin/majors');
  }
};

exports.destroy = async (req, res) => {
  await Major.destroy({ where: { id: req.params.id } });
  req.flash('success', 'Jurusan berhasil dihapus.');
  res.redirect('/admin/majors');
};
