import { DataTypes } from 'sequelize';
import { db } from '../config/db.js';

export const Application = db.define('Application', {
  company: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  role: { type: DataTypes.STRING, allowNull: false, validate: { notEmpty: true } },
  status: { type: DataTypes.ENUM('Applied', 'Interview', 'Offer', 'Rejected'), defaultValue: 'Applied' },
  appliedDate: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
  notes: DataTypes.TEXT,
});