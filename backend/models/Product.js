const { DataTypes } = require('sequelize');

// 导出一个函数，用于在sequelize可用时创建模型
module.exports = (sequelize) => {
  if (!sequelize) {
    // 如果sequelize不可用，返回一个空对象
    return {};
  }
  
  const Product = sequelize.define('Product', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    image: {
      type: DataTypes.STRING,
      allowNull: false
    },
    series: {
      type: DataTypes.STRING,
      allowNull: false
    },
    capacity: {
      type: DataTypes.STRING,
      allowNull: false
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT
    },
    stock: {
      type: DataTypes.INTEGER,
      defaultValue: 100
    }
  }, {
    tableName: 'products'
  });
  
  return Product;
};