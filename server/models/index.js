import { User } from './User.js';
import { Application } from './Application.js';

User.hasMany(Application, { foreignKey: { name: 'userId', allowNull: false }, onDelete: 'CASCADE' });
Application.belongsTo(User, { foreignKey: 'userId' });

export { User, Application };