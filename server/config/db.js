import 'dotenv/config';
import { Sequelize } from 'sequelize';

export const db = new Sequelize(process.env.DATABASE_URL, {
  logging: false,
  dialectOptions: process.env.DB_SSL === 'true' ? { ssl: { require: true } } : {},
});