const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');

// 导出一个函数，用于在sequelize可用时创建模型
module.exports = (sequelize) => {
  if (!sequelize) {
    // 如果sequelize不可用，返回一个空对象
    return {};
  }
  
  const User = sequelize.define('User', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    phone: {
      type: DataTypes.STRING
    },
    addresses: {
      type: DataTypes.JSON,
      defaultValue: []
    }
  }, {
    tableName: 'users',
    hooks: {
      beforeCreate: async (user) => {
        if (user.password && !user.password.startsWith('$2')) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      },
      beforeUpdate: async (user) => {
        if (user.changed('password') && !user.password.startsWith('$2')) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      }
    }
  });
  
  // 实例方法：比较密码
  User.prototype.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password);
  };
  
  return User;
};