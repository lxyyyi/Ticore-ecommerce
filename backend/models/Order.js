const { DataTypes } = require('sequelize');

// 导出一个函数，用于在sequelize可用时创建模型
module.exports = (sequelize, User) => {
  if (!sequelize) {
    // 如果sequelize不可用，返回一个空对象
    return {};
  }
  
  const Order = sequelize.define('Order', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: 'id'
      }
    },
    orderId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    total: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending'
    },
    items: {
      type: DataTypes.JSON,
      allowNull: false
    },
    billingInfo: {
      type: DataTypes.JSON,
      allowNull: false
    },
    paymentMethod: {
      type: DataTypes.STRING,
      allowNull: false
    },
    currency: {
      type: DataTypes.STRING,
      defaultValue: 'USD'
    }
  }, {
    tableName: 'orders',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  });
  
  // 关联用户
  if (User) {
    Order.belongsTo(User, { foreignKey: 'user_id' });
  }
  
  return Order;
};