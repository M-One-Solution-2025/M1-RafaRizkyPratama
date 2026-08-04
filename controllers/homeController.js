const { News, Major, Testimonial, IndustryPartner, Achievement, Setting } = require('../models');

exports.index = async (req, res) => {
  const [news, majors, testimonials, partners, achievements] = await Promise.all([
    News.findAll({ where: { status: 'published' }, order: [['publishedAt', 'DESC']], limit: 3 }),
    Major.findAll({ limit: 8 }),
    Testimonial.findAll({ limit: 6 }),
    IndustryPartner.findAll(),
    Achievement.findAll({ order: [['year', 'DESC']], limit: 6 }),
  ]);

  const settingsRows = await Setting.findAll();
  const settings = {};
  settingsRows.forEach(s => settings[s.key] = s.value);

  res.render('home', {
    title: 'Beranda',
    news, majors, testimonials, partners, achievements, settings,
  });
};

exports.about = (req, res) => res.render('about', { title: 'Tentang Sekolah' });
