import { Router } from 'express';
import { body, param } from 'express-validator';
import { auth } from '../middleware/auth.js';
import { getTasks, createTask, updateTask, deleteTask } from '../controllers/task.controller.js';

const router = Router();
router.use(auth);

router.get('/', getTasks);

router.post('/', [
  body('title').notEmpty().withMessage('Title is required'),
  body('status').optional().isIn(['Pending','In Progress','Completed']).withMessage('Invalid status'),
  body('dueDate').optional().isISO8601().toDate().withMessage('Invalid due date')
], createTask);

router.put('/:id', [
  param('id').isMongoId().withMessage('Invalid id'),
  body('title').optional().notEmpty().withMessage('Title cannot be empty'),
  body('status').optional().isIn(['Pending','In Progress','Completed']).withMessage('Invalid status'),
  body('dueDate').optional().isISO8601().toDate().withMessage('Invalid due date')
], updateTask);

router.delete('/:id', [
  param('id').isMongoId().withMessage('Invalid id')
], deleteTask);

export default router;
