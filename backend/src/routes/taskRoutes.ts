import { Router } from 'express';
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} from '../controllers/taskController';
import { authenticate } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';
import { createTaskSchema, updateTaskSchema } from '../utils/validationSchemas';

const router = Router();

router.use(authenticate);

router.route('/')
  .get(getAllTasks)
  .post(validateRequest(createTaskSchema), createTask);

router.route('/:id')
  .get(getTaskById)
  .patch(validateRequest(updateTaskSchema), updateTask)
  .delete(deleteTask);

export default router;