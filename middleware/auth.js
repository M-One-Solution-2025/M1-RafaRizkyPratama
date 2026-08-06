// Middleware autentikasi & otorisasi (Role Based Access Control)

function isAuthenticated(req, res, next) {
  if (req.session && req.session.user) return next();
  req.flash('error', 'Silakan login terlebih dahulu.');
  return res.redirect('/login');
}

function hasRole(...roles) {
  return (req, res, next) => {
    if (!req.session.user) {
      req.flash('error', 'Silakan login terlebih dahulu.');
      return res.redirect('/login');
    }
    if (!roles.includes(req.session.user.role)) {
      return res.status(403).render('errors/403', { layout: false });
    }
    return next();
  };
}

// Membuat variabel user & flash message otomatis tersedia di semua view
function shareLocals(req, res, next) {
  res.locals.currentUser = req.session.user || null;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currentPath = req.path;
  next();
}

module.exports = { isAuthenticated, hasRole, shareLocals };
