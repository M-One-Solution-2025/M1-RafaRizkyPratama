const { Announcement } = require('../../models');

exports.index = async (req, res) => {
  const items = await Announcement.findAll({ order: [['createdAt', 'DESC']] });
  res.render('admin/announcements/index', { title: 'Kelola Pengumuman', layout: 'admin/layout', items });
};

exports.create = (req, res) => {
  res.render('admin/announcements/form', { title: 'Tambah Pengumuman', layout: 'admin/layout', item: null });
};

exports.store = async (req, res) => {
  const { title, content } = req.body;
  await Announcement.create({
    title, content,
    file: req.file ? req.file.filename : null,
    publishedAt: new Date(),
  });
  req.flash('success', 'Pengumuman berhasil ditambahkan.');
  res.redirect('/admin/announcements');
};

exports.edit = async (req, res) => {
  const item = await Announcement.findByPk(req.params.id);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  res.render('admin/announcements/form', { title: 'Edit Pengumuman', layout: 'admin/layout', item });
};

exports.update = async (req, res) => {
  const item = await Announcement.findByPk(req.params.id);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  const { title, content, isActive } = req.body;
  await item.update({
    title, content, isActive: isActive === 'on',
    file: req.file ? req.file.filename : item.file,
  });
  req.flash('success', 'Pengumuman berhasil diperbarui.');
  res.redirect('/admin/announcements');
};

exports.destroy = async (req, res) => {
  await Announcement.destroy({ where: { id: req.params.id } });
  req.flash('success', 'Pengumuman berhasil dihapus.');
  res.redirect('/admin/announcements');
};
