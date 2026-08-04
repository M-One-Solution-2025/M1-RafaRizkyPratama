const { Ppdb, Major } = require('../models');

function generateRegNumber() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `PPDB-${year}-${rand}`;
}

exports.showForm = async (req, res) => {
  const majors = await Major.findAll();
  res.render('ppdb/form', { title: 'Formulir PPDB Online', majors });
};

exports.submit = async (req, res) => {
  try {
    const registrationNumber = generateRegNumber();
    const payload = {
      registrationNumber,
      majorId: req.body.majorId,
      fullName: req.body.fullName,
      nisn: req.body.nisn,
      birthPlace: req.body.birthPlace,
      birthDate: req.body.birthDate,
      gender: req.body.gender,
      address: req.body.address,
      phone: req.body.phone,
      parentName: req.body.parentName,
      previousSchool: req.body.previousSchool,
      documentFile: req.files?.documentFile?.[0]?.filename || null,
      photoFile: req.files?.photoFile?.[0]?.filename || null,
    };
    const record = await Ppdb.create(payload);
    res.render('ppdb/success', { title: 'Pendaftaran Berhasil', record });
  } catch (err) {
    console.error(err);
    req.flash('error', 'Gagal mengirim formulir. Periksa kembali data Anda.');
    res.redirect('/ppdb/daftar');
  }
};

exports.checkStatus = async (req, res) => {
  let record = null;
  if (req.query.no) {
    record = await Ppdb.findOne({ where: { registrationNumber: req.query.no }, include: Major });
  }
  res.render('ppdb/status', { title: 'Status Pendaftaran', record, query: req.query.no || '' });
};
