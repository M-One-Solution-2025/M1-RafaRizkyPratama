const { News, Category, User } = require('../models');
const { Op } = require('sequelize');

exports.index = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 9;
  const offset = (page - 1) * limit;
  const q = req.query.q || '';

  const where = { status: 'published' };
  if (q) where.title = { [Op.like]: `%${q}%` };

  const { rows: news, count } = await News.findAndCountAll({
    where, include: [Category, { model: User, as: 'author' }],
    order: [['publishedAt', 'DESC']], limit, offset,
  });

  res.render('news/index', {
    title: 'Berita', news, q,
    currentPage: page, totalPages: Math.ceil(count / limit),
  });
};

exports.show = async (req, res) => {
  const item = await News.findOne({
    where: { slug: req.params.slug, status: 'published' },
    include: [Category, { model: User, as: 'author' }],
  });
  if (!item) return res.status(404).render('errors/404', { layout: false });
  item.increment('views');

  const related = await News.findAll({
    where: { categoryId: item.categoryId, status: 'published', id: { [Op.ne]: item.id } },
    limit: 3,
  });

  res.render('news/show', { title: item.title, item, related });
};
