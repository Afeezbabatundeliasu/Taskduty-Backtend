import { Request, Response } from 'express';
import Task, { ITaskDocument } from '../models/Task';

export const createTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
};

export const getTasks = async (_req: Request, res: Response): Promise<void> => {
  const tasks = await Task.find();
  res.json(tasks);
};

export const updateTask = async (req: Request, res: Response): Promise<void> => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json(task);
};

export const deleteTask = async (req: Request, res: Response): Promise<void> => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    res.status(404).json({ error: 'Task not found' });
    return;
  }
  res.json({ message: 'Task deleted' });
};