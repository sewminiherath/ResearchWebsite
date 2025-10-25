import express from 'express';
import { z } from 'zod';
import { db } from '../database/config';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Validation schemas
const milestoneSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  date: z.string().min(1, 'Date is required'),
  marks: z.string().min(1, 'Marks is required'),
  status: z.enum(['completed', 'upcoming', 'in_progress']),
  description: z.string().min(1, 'Description is required'),
  order_index: z.number().int().min(0).optional()
});

// Get all milestones
router.get('/', async (req, res) => {
  try {
    const milestones = await db('milestones')
      .orderBy('order_index', 'asc');

    res.json(milestones);
  } catch (error) {
    console.error('Error fetching milestones:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single milestone
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const milestone = await db('milestones')
      .where({ id })
      .first();

    if (!milestone) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    res.json(milestone);
  } catch (error) {
    console.error('Error fetching milestone:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new milestone (admin only)
router.post('/', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const data = milestoneSchema.parse(req.body);
    
    const [newMilestone] = await db('milestones')
      .insert({
        ...data,
        order_index: data.order_index || 0
      })
      .returning('*');

    res.status(201).json(newMilestone);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error creating milestone:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update milestone (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const data = milestoneSchema.parse(req.body);

    const [updatedMilestone] = await db('milestones')
      .where({ id })
      .update({
        ...data,
        updated_at: new Date()
      })
      .returning('*');

    if (!updatedMilestone) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    res.json(updatedMilestone);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error updating milestone:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete milestone (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const deleted = await db('milestones')
      .where({ id })
      .del();

    if (!deleted) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    res.json({ message: 'Milestone deleted successfully' });
  } catch (error) {
    console.error('Error deleting milestone:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update milestone status (admin only)
router.patch('/:id/status', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['completed', 'upcoming', 'in_progress'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const [updatedMilestone] = await db('milestones')
      .where({ id })
      .update({
        status,
        updated_at: new Date()
      })
      .returning('*');

    if (!updatedMilestone) {
      return res.status(404).json({ error: 'Milestone not found' });
    }

    res.json(updatedMilestone);
  } catch (error) {
    console.error('Error updating milestone status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
