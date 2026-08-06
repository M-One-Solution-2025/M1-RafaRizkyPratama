const fs = require('fs');
const path = require('path');
const { Sequelize } = require('sequelize');

// Force Vercel to trace and bundle sqlite3 dialect
try {
  require('sqlite3');
} catch (err) {
  console.warn('sqlite3 dialect is not pre-loaded locally');
}

let storagePath = process.env.DB_STORAGE || './database.sqlite';

if (process.env.VERCEL) {
  storagePath = '/tmp/database.sqlite';
  const sourcePath = path.resolve(__dirname, '../database.sqlite');
  if (!fs.existsSync(storagePath) && fs.existsSync(sourcePath)) {
    try {
      fs.copyFileSync(sourcePath, storagePath);
    } catch (err) {
      console.error('Gagal menyalin database ke /tmp:', err);
    }
  }
}

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: storagePath,
  logging: false,
});

module.exports = sequelize;
