require('dotenv').config();
const { Sequelize } = require('sequelize');

// Database LOKAL menggunakan SQLite -> tersimpan sebagai file database.sqlite
// Tidak perlu install MySQL/PostgreSQL server terpisah, cocok untuk development
// maupun deployment skala kecil-menengah. Jika ingin pindah ke MySQL nanti,
// cukup ganti dialect & credential di bawah ini (Sequelize mendukung keduanya).
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_STORAGE || './database.sqlite',
  logging: false,
});

module.exports = sequelize;
