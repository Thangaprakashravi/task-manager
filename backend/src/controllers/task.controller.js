import { validationResult } from 'express-validator';
import Task from '../models/Task.js';

export const getTasks = async (req, res, next) => {
  try {
    const { status, sortBy } = req.query;
    const query = { user: req.user.id };
    if (status) query.status = status;
    let sort = { createdAt: -1 };
    if (sortBy === 'dueDate') sort = { dueDate: 1 };
    if (sortBy === 'createdAt') sort = { createdAt: -1 };
    const tasks = await Task.find(query).sort(sort);
    res.json(tasks);
  } catch (err) { next(err); }
};

export const createTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { title, description, status, dueDate } = req.body;
    const task = await Task.create({ user: req.user.id, title, description, status, dueDate });
    res.status(201).json(task);
  } catch (err) { next(err); }
};

export const updateTask = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { id } = req.params;
    const updates = req.body;
    const task = await Task.findOneAndUpdate({ _id: id, user: req.user.id }, updates, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) { next(err); }
};

export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.user.id });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) { next(err); }
};
