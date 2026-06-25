const { DataTypes } = require('sequelize');

// 导出一个函数，用于在sequelize可用时创建模型
module.exports = (sequelize, User) => {
  if (!sequelize) {
    // 如果sequelize不可用，返回一个空对象
    return {};
  }
  
  const Cart = sequelize.define('Cart', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: User,
        key: 'id'
      }
    },
    items: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: []
    }
  }, {
    tableName: 'carts'
  });
  
  // 关联用户
  if (User) {
    Cart.belongsTo(User, { foreignKey: 'user_id' });
  }
  
  return Cart;
};