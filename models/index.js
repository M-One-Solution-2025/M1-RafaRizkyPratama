const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const Role = require('./Role')(sequelize, DataTypes);
const User = require('./User')(sequelize, DataTypes);
const Teacher = require('./Teacher')(sequelize, DataTypes);
const Student = require('./Student')(sequelize, DataTypes);
const Major = require('./Major')(sequelize, DataTypes);
const Category = require('./Category')(sequelize, DataTypes);
const News = require('./News')(sequelize, DataTypes);
const Announcement = require('./Announcement')(sequelize, DataTypes);
const Album = require('./Album')(sequelize, DataTypes);
const Gallery = require('./Gallery')(sequelize, DataTypes);
const Achievement = require('./Achievement')(sequelize, DataTypes);
const Event = require('./Event')(sequelize, DataTypes);
const Download = require('./Download')(sequelize, DataTypes);
const Ppdb = require('./Ppdb')(sequelize, DataTypes);
const Setting = require('./Setting')(sequelize, DataTypes);
const Contact = require('./Contact')(sequelize, DataTypes);
const Testimonial = require('./Testimonial')(sequelize, DataTypes);
const IndustryPartner = require('./IndustryPartner')(sequelize, DataTypes);
const ActivityLog = require('./ActivityLog')(sequelize, DataTypes);

// ===== Relasi (Associations) =====
Role.hasMany(User, { foreignKey: 'roleId' });
User.belongsTo(Role, { foreignKey: 'roleId' });

User.hasOne(Teacher, { foreignKey: 'userId' });
Teacher.belongsTo(User, { foreignKey: 'userId' });

Major.hasMany(Student, { foreignKey: 'majorId' });
Student.belongsTo(Major, { foreignKey: 'majorId' });

Major.hasMany(Teacher, { foreignKey: 'majorId' });
Teacher.belongsTo(Major, { foreignKey: 'majorId' });

Category.hasMany(News, { foreignKey: 'categoryId' });
News.belongsTo(Category, { foreignKey: 'categoryId' });

User.hasMany(News, { foreignKey: 'authorId' });
News.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

Album.hasMany(Gallery, { foreignKey: 'albumId' });
Gallery.belongsTo(Album, { foreignKey: 'albumId' });

Major.hasMany(Ppdb, { foreignKey: 'majorId' });
Ppdb.belongsTo(Major, { foreignKey: 'majorId' });

User.hasMany(ActivityLog, { foreignKey: 'userId' });
ActivityLog.belongsTo(User, { foreignKey: 'userId' });

module.exports = {
  sequelize,
  Role, User, Teacher, Student, Major, Category, News, Announcement,
  Album, Gallery, Achievement, Event, Download, Ppdb, Setting, Contact,
  Testimonial, IndustryPartner, ActivityLog,
};
