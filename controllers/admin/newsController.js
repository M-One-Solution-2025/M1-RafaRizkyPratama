const { News, Category } = require('../../models');
const slugify = require('slugify');

exports.index = async (req, res) => {
  const news = await News.findAll({ include: Category, order: [['createdAt', 'DESC']] });
  res.render('admin/news/index', { title: 'Kelola Berita', layout: 'admin/layout', news });
};

exports.create = async (req, res) => {
  const categories = await Category.findAll();
  res.render('admin/news/form', { title: 'Tambah Berita', layout: 'admin/layout', item: null, categories });
};

exports.store = async (req, res) => {
  try {
    const { title, categoryId, excerpt, content, status } = req.body;
    await News.create({
      title,
      slug: slugify(title, { lower: true, strict: true }) + '-' + Date.now(),
      categoryId, excerpt, content, status,
      thumbnail: req.file ? req.file.filename : null,
      authorId: req.session.user.id,
      publishedAt: status === 'published' ? new Date() : null,
    });
    req.flash('success', 'Berita berhasil ditambahkan.');
    res.redirect('/admin/news');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal menambahkan berita.');
    res.redirect('/admin/news/create');
  }
};

exports.edit = async (req, res) => {
  const [item, categories] = await Promise.all([
    News.findByPk(req.params.id),
    Category.findAll(),
  ]);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  res.render('admin/news/form', { title: 'Edit Berita', layout: 'admin/layout', item, categories });
};

exports.update = async (req, res) => {
  try {
    const item = await News.findByPk(req.params.id);
    if (!item) return res.status(404).render('errors/404', { layout: false });
    const { title, categoryId, excerpt, content, status } = req.body;
    await item.update({
      title, categoryId, excerpt, content, status,
      thumbnail: req.file ? req.file.filename : item.thumbnail,
      publishedAt: status === 'published' && !item.publishedAt ? new Date() : item.publishedAt,
    });
    req.flash('success', 'Berita berhasil diperbarui.');
    res.redirect('/admin/news');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal memperbarui berita.');
    res.redirect('/admin/news');
  }
};

exports.destroy = async (req, res) => {
  await News.destroy({ where: { id: req.params.id } });
  req.flash('success', 'Berita berhasil dihapus.');
  res.redirect('/admin/news');
};
