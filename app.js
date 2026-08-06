require('dotenv').config();
const express = require('express');
const session = require('express-session');
const SequelizeStore = require('connect-session-sequelize')(session.Store);
const flash = require('connect-flash');
const methodOverride = require('method-override');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');

const { sequelize } = require('./models');
const { shareLocals } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.use(expressLayouts);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'partials/layout');

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// Session tersimpan di database lokal (SQLite) agar login tetap tersimpan setelah restart
const sessionStore = new SequelizeStore({ db: sequelize });
app.use(session({
  secret: process.env.SESSION_SECRET || 'rahasia-sekolah',
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }, // 1 hari
}));
sessionStore.sync();

app.use(flash());
app.use(shareLocals);

// Global data untuk layout publik (nama sekolah dll)
app.use((req, res, next) => {
  res.locals.appName = process.env.APP_NAME || 'Website Resmi Sekolah';
  next();
});

// Routes
app.use('/', require('./routes/web'));
app.use('/admin', require('./routes/admin'));

// 404 handler
app.use((req, res) => {
  res.status(404).render('errors/404', { layout: false });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('errors/500', { layout: false, message: err.message });
});

// Jalankan server jika tidak dideploy di Vercel (serverless)
if (!process.env.VERCEL) {
  sequelize.sync().then(() => {
    app.listen(PORT, () => {
      console.log(`✓ Server berjalan di http://localhost:${PORT}`);
    });
  }).catch(err => console.error('Gagal konek database:', err));
} else {
  sequelize.sync().catch(err => console.error('Gagal konek database:', err));
}

module.exports = app;
