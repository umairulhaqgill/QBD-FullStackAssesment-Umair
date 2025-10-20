import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';
import User from './User';

interface TaskAttributes {
  id: number;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  assignedTo?: number | null;
  createdBy: number;
  dueDate?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface TaskCreationAttributes extends Optional<TaskAttributes, 'id' | 'status' | 'priority' | 'assignedTo' | 'dueDate' | 'createdAt' | 'updatedAt'> {}

class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes {
  public id!: number;
  public title!: string;
  public description!: string;
  public status!: 'pending' | 'in-progress' | 'completed';
  public priority!: 'low' | 'medium' | 'high';
  public assignedTo!: number | null;
  public createdBy!: number;
  public dueDate!: Date | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Title is required' },
        len: {
          args: [3, 100],
          msg: 'Title must be between 3 and 100 characters'
        }
      }
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Description is required' },
        len: {
          args: [1, 500],
          msg: 'Description cannot exceed 500 characters'
        }
      }
    },
    status: {
      type: DataTypes.ENUM('pending', 'in-progress', 'completed'),
      defaultValue: 'pending',
      validate: {
        isIn: {
          args: [['pending', 'in-progress', 'completed']],
          msg: 'Invalid status'
        }
      }
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      defaultValue: 'medium',
      validate: {
        isIn: {
          args: [['low', 'medium', 'high']],
          msg: 'Invalid priority'
        }
      }
    },
    assignedTo: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    createdBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      }
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true
    }
  },
  {
    sequelize,
    tableName: 'tasks',
    timestamps: true,
    indexes: [
      { fields: ['assignedTo'] },
      { fields: ['createdBy'] },
      { fields: ['status'] }
    ]
  }
);

// Define associations
Task.belongsTo(User, { foreignKey: 'assignedTo', as: 'assignedUser' });
Task.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

export default Task;