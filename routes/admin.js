const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { isAuthenticated, hasRole } = require('../middleware/auth');

const dashboardController = require('../controllers/admin/dashboardController');
const newsController = require('../controllers/admin/newsController');
const announcementController = require('../controllers/admin/announcementController');
const ppdbController = require('../controllers/admin/ppdbController');

router.use(isAuthenticated);

router.get('/dashboard', dashboardController.index);

// Berita (admin, operator)
router.get('/news', hasRole('admin', 'operator'), newsController.index);
router.get('/news/create', hasRole('admin', 'operator'), newsController.create);
router.post('/news', hasRole('admin', 'operator'), upload.single('thumbnail'), newsController.store);
router.get('/news/:id/edit', hasRole('admin', 'operator'), newsController.edit);
router.put('/news/:id', hasRole('admin', 'operator'), upload.single('thumbnail'), newsController.update);
router.delete('/news/:id', hasRole('admin', 'operator'), newsController.destroy);

// Pengumuman
router.get('/announcements', hasRole('admin', 'operator'), announcementController.index);
router.get('/announcements/create', hasRole('admin', 'operator'), announcementController.create);
router.post('/announcements', hasRole('admin', 'operator'), upload.single('file'), announcementController.store);
router.get('/announcements/:id/edit', hasRole('admin', 'operator'), announcementController.edit);
router.put('/announcements/:id', hasRole('admin', 'operator'), upload.single('file'), announcementController.update);
router.delete('/announcements/:id', hasRole('admin', 'operator'), announcementController.destroy);

// PPDB (admin, operator, kepala_sekolah - hanya lihat & verifikasi)
router.get('/ppdb', hasRole('admin', 'operator', 'kepala_sekolah'), ppdbController.index);
router.put('/ppdb/:id/status', hasRole('admin', 'operator'), ppdbController.updateStatus);

module.exports = router;
