const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { isAuthenticated, hasRole } = require('../middleware/auth');

const dashboardController = require('../controllers/admin/dashboardController');
const newsController = require('../controllers/admin/newsController');
const announcementController = require('../controllers/admin/announcementController');
const ppdbController = require('../controllers/admin/ppdbController');
const majorController = require('../controllers/admin/majorController');
const teacherController = require('../controllers/admin/teacherController');
const achievementController = require('../controllers/admin/achievementController');
const testimonialController = require('../controllers/admin/testimonialController');
const partnerController = require('../controllers/admin/partnerController');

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

// Jurusan (Majors)
router.get('/majors', hasRole('admin', 'operator'), majorController.index);
router.get('/majors/create', hasRole('admin', 'operator'), majorController.create);
router.post('/majors', hasRole('admin', 'operator'), upload.single('image'), majorController.store);
router.get('/majors/:id/edit', hasRole('admin', 'operator'), majorController.edit);
router.put('/majors/:id', hasRole('admin', 'operator'), upload.single('image'), majorController.update);
router.delete('/majors/:id', hasRole('admin', 'operator'), majorController.destroy);

// Guru (Teachers)
router.get('/teachers', hasRole('admin', 'operator'), teacherController.index);
router.get('/teachers/create', hasRole('admin', 'operator'), teacherController.create);
router.post('/teachers', hasRole('admin', 'operator'), upload.single('photo'), teacherController.store);
router.get('/teachers/:id/edit', hasRole('admin', 'operator'), teacherController.edit);
router.put('/teachers/:id', hasRole('admin', 'operator'), upload.single('photo'), teacherController.update);
router.delete('/teachers/:id', hasRole('admin', 'operator'), teacherController.destroy);

// Prestasi (Achievements)
router.get('/achievements', hasRole('admin', 'operator'), achievementController.index);
router.get('/achievements/create', hasRole('admin', 'operator'), achievementController.create);
router.post('/achievements', hasRole('admin', 'operator'), upload.single('image'), achievementController.store);
router.get('/achievements/:id/edit', hasRole('admin', 'operator'), achievementController.edit);
router.put('/achievements/:id', hasRole('admin', 'operator'), upload.single('image'), achievementController.update);
router.delete('/achievements/:id', hasRole('admin', 'operator'), achievementController.destroy);

// Testimoni (Testimonials)
router.get('/testimonials', hasRole('admin', 'operator'), testimonialController.index);
router.get('/testimonials/create', hasRole('admin', 'operator'), testimonialController.create);
router.post('/testimonials', hasRole('admin', 'operator'), upload.single('photo'), testimonialController.store);
router.get('/testimonials/:id/edit', hasRole('admin', 'operator'), testimonialController.edit);
router.put('/testimonials/:id', hasRole('admin', 'operator'), upload.single('photo'), testimonialController.update);
router.delete('/testimonials/:id', hasRole('admin', 'operator'), testimonialController.destroy);

// Mitra Industri (Partners)
router.get('/partners', hasRole('admin', 'operator'), partnerController.index);
router.get('/partners/create', hasRole('admin', 'operator'), partnerController.create);
router.post('/partners', hasRole('admin', 'operator'), upload.single('logo'), partnerController.store);
router.get('/partners/:id/edit', hasRole('admin', 'operator'), partnerController.edit);
router.put('/partners/:id', hasRole('admin', 'operator'), upload.single('logo'), partnerController.update);
router.delete('/partners/:id', hasRole('admin', 'operator'), partnerController.destroy);

module.exports = router;
