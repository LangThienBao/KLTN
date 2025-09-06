// models/brands.js

const { sequelize } = require('../config/db.js'); // Đảm bảo đường dẫn đúng đến file cấu hình Sequelize của bạn
const { DataTypes } = require('sequelize');

// Kiểm tra kết nối Sequelize
if (!sequelize || typeof sequelize.define !== 'function') {
  throw new Error('Sequelize instance is not properly configured in db.js');
}

// Định nghĩa model Brand
const Brand = sequelize.define('Brand', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  thumbnail: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'brands', // Tên bảng trong cơ sở dữ liệu
  timestamps: false // Không sử dụng cột createdAt và updatedAt
});

module.exports = { Brand };