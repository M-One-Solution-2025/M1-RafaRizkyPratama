const { IndustryPartner } = require('../../models');

exports.index = async (req, res) => {
  const items = await IndustryPartner.findAll({ order: [['name', 'ASC']] });
  res.render('admin/partners/index', { title: 'Kelola Mitra Industri', layout: 'admin/layout', items });
};

exports.create = (req, res) => {
  res.render('admin/partners/form', { title: 'Tambah Mitra Industri', layout: 'admin/layout', item: null });
};

exports.store = async (req, res) => {
  try {
    const { name, website } = req.body;
    await IndustryPartner.create({
      name, website,
      logo: req.file ? req.file.filename : 'partner-placeholder.png',
    });
    req.flash('success', 'Mitra Industri berhasil ditambahkan.');
    res.redirect('/admin/partners');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal menambahkan mitra industri.');
    res.redirect('/admin/partners/create');
  }
};

exports.edit = async (req, res) => {
  const item = await IndustryPartner.findByPk(req.params.id);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  res.render('admin/partners/form', { title: 'Edit Mitra Industri', layout: 'admin/layout', item });
};

exports.update = async (req, res) => {
  try {
    const item = await IndustryPartner.findByPk(req.params.id);
    if (!item) return res.status(404).render('errors/404', { layout: false });
    const { name, website } = req.body;
    await item.update({
      name, website,
      logo: req.file ? req.file.filename : item.logo,
    });
    req.flash('success', 'Mitra Industri berhasil diperbarui.');
    res.redirect('/admin/partners');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal memperbarui mitra industri.');
    res.redirect('/admin/partners');
  }
};

exports.destroy = async (req, res) => {
  await IndustryPartner.destroy({ where: { id: req.params.id } });
  req.flash('success', 'Mitra Industri berhasil dihapus.');
  res.redirect('/admin/partners');
};
