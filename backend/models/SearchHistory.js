import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const SearchHistory = sequelize.define('SearchHistory', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id',
    },
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  country: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  temperature: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  humidity: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  windSpeed: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  weatherData: {
    type: DataTypes.JSON,
    allowNull: false,
  },
}, {
  timestamps: true,
});

export default SearchHistory;
