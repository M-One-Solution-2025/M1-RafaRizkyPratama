const bcrypt = require('bcryptjs');
const { User, Role, ActivityLog } = require('../models');

exports.showLogin = (req, res) => {
  res.render('auth/login', { title: 'Login' });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email }, include: Role });
    if (!user || !user.isActive) {
      req.flash('error', 'Email atau password salah.');
      return res.redirect('/login');
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      req.flash('error', 'Email atau password salah.');
      return res.redirect('/login');
    }
    req.session.user = { id: user.id, name: user.name, email: user.email, role: user.Role.name };
    await ActivityLog.create({ userId: user.id, action: 'login', description: `${user.name} login ke sistem`, ipAddress: req.ip });
    req.flash('success', `Selamat datang kembali, ${user.name}!`);
    return res.redirect('/admin/dashboard');
  } catch (err) {
    console.error(err);
    req.flash('error', 'Terjadi kesalahan saat login.');
    return res.redirect('/login');
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.redirect('/'));
};
