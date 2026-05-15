import { Request, Response } from 'express';
import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import path from 'path';
import { createTaskSchema, updateTaskSchema } from '../utils/validation';

const dbPath = path.join(__dirname, '../../tasks.db');

const getDb = async () => {
  return open({
    filename: dbPath,
    driver: sqlite3.Database,
  });
};

export const getTasks = async (req: Request, res: Response) => {
  try {
    const db = await getDb();
    const userId = req.user?.id;

    // Handle query parameters for filtering and searching
    const { search, priority, completed, sortBy } = req.query as {
      search?: string;
      priority?: string;
      completed?: string;
      sortBy?: string;
    };

    let query = 'SELECT * FROM tasks WHERE user_id = ?';
    const params: (string | number)[] = [userId as number];

    // Filter by priority
    if (priority && ['low', 'medium', 'high'].includes(priority)) {
      query += ' AND priority = ?';
      params.push(priority);
    }

    // Filter by completion status
    if (completed !== undefined) {
      query += ' AND completed = ?';
      params.push(completed === 'true' ? 1 : 0);
    }

    // Search in title and description
    if (search) {
      query += ' AND (title LIKE ? OR description LIKE ?)';
      params.push(`%${search}%`, `%${search}%`);
    }

    // Sorting
    const sortField = sortBy === 'priority' ? 'priority' : 'updated_at';
    const sortOrder = sortBy === 'priority' ? 'DESC' : 'DESC';
    query += ` ORDER BY ${sortField} ${sortOrder}, id DESC`;

    const tasks = await db.all(query, ...params);
    res.json({ tasks });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

export const getTaskById = async (req: Request, res: Response) => {
  try {
    const db = await getDb();
    const userId = req.user?.id;
    const taskId = req.params.id;

    const task = await db.get('SELECT * FROM tasks WHERE id = ? AND user_id = ?', [
      taskId,
      userId,
    ]);

    if (!task) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    res.json({ task });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ error: 'Failed to fetch task' });
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    const result = createTaskSchema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.errors.map((e) => e.message);
      res.status(400).json({ error: errors.join(', ') });
      return;
    }

    const db = await getDb();
    const userId = req.user?.id;
    const { title, description, priority } = result.data;

    const insertResult = await db.run(
      'INSERT INTO tasks (title, description, priority, user_id) VALUES (?, ?, ?, ?)',
      [title, description || null, priority, userId]
    );

    const task = await db.get('SELECT * FROM tasks WHERE id = ?', insertResult.lastID);

    res.status(201).json({
      message: 'Task created successfully',
      task,
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const result = updateTaskSchema.safeParse(req.body);

    if (!result.success) {
      const errors = result.error.errors.map((e) => e.message);
      res.status(400).json({ error: errors.join(', ') });
      return;
    }

    const db = await getDb();
    const userId = req.user?.id;
    const taskId = req.params.id;

    // Check if task exists and belongs to user
    const existingTask = await db.get(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [taskId, userId]
    );

    if (!existingTask) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    const { title, description, priority, completed } = result.data;
    const updates: string[] = [];
    const params: (string | number | null)[] = [];

    if (title !== undefined) {
      updates.push('title = ?');
      params.push(title);
    }
    if (description !== undefined) {
      updates.push('description = ?');
      params.push(description || null);
    }
    if (priority !== undefined) {
      updates.push('priority = ?');
      params.push(priority);
    }
    if (completed !== undefined) {
      updates.push('completed = ?');
      params.push(completed ? 1 : 0);
    }

    if (updates.length === 0) {
      res.status(400).json({ error: 'No fields to update' });
      return;
    }

    // Always update updated_at
    updates.push('updated_at = CURRENT_TIMESTAMP');

    params.push(taskId);
    params.push(userId);

    await db.run(
      `UPDATE tasks SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
      ...params
    );

    const task = await db.get('SELECT * FROM tasks WHERE id = ?', taskId);

    res.json({
      message: 'Task updated successfully',
      task,
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const db = await getDb();
    const userId = req.user?.id;
    const taskId = req.params.id;

    // Check if task exists and belongs to user
    const existingTask = await db.get(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [taskId, userId]
    );

    if (!existingTask) {
      res.status(404).json({ error: 'Task not found' });
      return;
    }

    await db.run('DELETE FROM tasks WHERE id = ? AND user_id = ?', [taskId, userId]);

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
};
