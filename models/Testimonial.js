module.exports = (sequelize, DataTypes) => sequelize.define('Testimonial', {
  name: { type: DataTypes.STRING, allowNull: false },
  job: { type: DataTypes.STRING },
  company: { type: DataTypes.STRING },
  photo: { type: DataTypes.STRING },
  message: { type: DataTypes.TEXT, allowNull: false },
  graduationYear: { type: DataTypes.INTEGER },
}, { tableName: 'testimonials' });
