const { News, Announcement, Teacher, Gallery, User, Ppdb } = require('../../models');

exports.index = async (req, res) => {
  const [newsCount, announcementCount, teacherCount, galleryCount, userCount, ppdbCount, ppdbPending] = await Promise.all([
    News.count(),
    Announcement.count(),
    Teacher.count(),
    Gallery.count(),
    User.count(),
    Ppdb.count(),
    Ppdb.count({ where: { status: 'pending' } }),
  ]);

  res.render('admin/dashboard', {
    title: 'Dashboard Admin',
    layout: 'admin/layout',
    stats: { newsCount, announcementCount, teacherCount, galleryCount, userCount, ppdbCount, ppdbPending },
  });
};
