import { Sequelize } from 'sequelize';
import { logger } from '../utils/logger';

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DATABASE_PATH || './database.sqlite',
  logging: (msg) => logger.debug(msg),
  define: {
    timestamps: true,
    underscored: false
  }
});

export const connectDatabase = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    logger.info('SQLite database connected successfully');
    
    // Sync all models
    await sequelize.sync({ alter: false });
    logger.info('Database models synchronized');
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    throw error;
  }
};

export default sequelize;