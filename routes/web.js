const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

const homeController = require('../controllers/homeController');
const newsController = require('../controllers/newsController');
const ppdbController = require('../controllers/ppdbController');
const authController = require('../controllers/authController');

// Public
router.get('/', homeController.index);
router.get('/tentang', homeController.about);
router.get('/keunggulan/:slug', homeController.showAdvantage);

router.get('/berita', newsController.index);
router.get('/berita/:slug', newsController.show);

router.get('/ppdb/daftar', ppdbController.showForm);
router.post('/ppdb/daftar', upload.fields([{ name: 'documentFile' }, { name: 'photoFile' }]), ppdbController.submit);
router.get('/ppdb/status', ppdbController.checkStatus);

// Auth
router.get('/login', authController.showLogin);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

module.exports = router;
