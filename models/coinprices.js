const DataTypes = require('sequelize');

const sequelize = require('../webServer/db/sequelize');

module.exports = sequelize.connect.define('coinprices', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
  },
  period: { // 间隔
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '1min',
  },
  symbol: { // 名称
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '',
  },
  open: { // 开盘，六位小数
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0,
  },
  close: { // 收盘，六位小数
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0,
  },
  high: { // 最高，六位小数
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0,
  },
  low: { // 最低，六位小数
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0,
  },
  vol: { // 交易量，六位小数
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0,
  },
  amount: { // 数量，六位小数
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0,
  },
  time: { // 当前时间戳
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0,
  },
  lowtime: { // 最低时间戳
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0,
  },
  tip: { // 备注
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '',
  },
}, {
  freezeTableName: true,
});
