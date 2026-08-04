const { Ppdb, Major } = require('../../models');

exports.index = async (req, res) => {
  const registrations = await Ppdb.findAll({ include: Major, order: [['createdAt', 'DESC']] });
  res.render('admin/ppdb/index', { title: 'Kelola PPDB', layout: 'admin/layout', registrations });
};

exports.updateStatus = async (req, res) => {
  const item = await Ppdb.findByPk(req.params.id);
  if (!item) return res.status(404).render('errors/404', { layout: false });
  await item.update({ status: req.body.status });
  req.flash('success', `Status pendaftar ${item.fullName} diperbarui.`);
  res.redirect('/admin/ppdb');
};
