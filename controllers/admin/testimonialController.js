const { Testimonial } = require('../../models');

exports.index = async (req, res) => {
  const items = await Testimonial.findAll({ order: [['graduationYear', 'DESC'], ['name', 'ASC']] });
  res.render('admin/testimonials/index', { title: 'Kelola Testimoni Alumni', layout: 'admin/layout', items });
};

exports.create = (req, res) => {
  res.render('admin/testimonials/form', { title: 'Tambah Testimoni', layout: 'admin/layout', item: null });
};

exports.store = async (req, res) => {
  try {
    const { name, job, company, message, graduationYear } = req.body;
    await Testimonial.create({
      name, job, company, message, graduationYear,
      photo: req.file ? req.file.filename : null,
    });
    req.flash('success', 'Testimoni berhasil ditambahkan.');
    res.redirect('/admin/testimonials');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal menambahkan testimoni.');
    res.redirect('/admin/testimonials/create');
  }
};

exports.edit = async (req, res) => {
  const item = await Testimonial.findByPk(req.params.id);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  res.render('admin/testimonials/form', { title: 'Edit Testimoni', layout: 'admin/layout', item });
};

exports.update = async (req, res) => {
  try {
    const item = await Testimonial.findByPk(req.params.id);
    if (!item) return res.status(404).render('errors/404', { layout: false });
    const { name, job, company, message, graduationYear } = req.body;
    await item.update({
      name, job, company, message, graduationYear,
      photo: req.file ? req.file.filename : item.photo,
    });
    req.flash('success', 'Testimoni berhasil diperbarui.');
    res.redirect('/admin/testimonials');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal memperbarui testimoni.');
    res.redirect('/admin/testimonials');
  }
};

exports.destroy = async (req, res) => {
  await Testimonial.destroy({ where: { id: req.params.id } });
  req.flash('success', 'Testimoni berhasil dihapus.');
  res.redirect('/admin/testimonials');
};
