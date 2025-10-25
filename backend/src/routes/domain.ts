import express from 'express';
import { z } from 'zod';
import { db } from '../database/config';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Validation schemas
const domainSectionSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().min(1, 'Content is required'),
  order_index: z.number().int().min(0).optional()
});

// Get all domain sections
router.get('/', async (req, res) => {
  try {
    const sections = await db('domain_sections')
      .orderBy('order_index', 'asc');

    res.json(sections);
  } catch (error) {
    console.error('Error fetching domain sections:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single domain section
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const section = await db('domain_sections')
      .where({ id })
      .first();

    if (!section) {
      return res.status(404).json({ error: 'Domain section not found' });
    }

    res.json(section);
  } catch (error) {
    console.error('Error fetching domain section:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new domain section (admin only)
router.post('/', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const data = domainSectionSchema.parse(req.body);
    
    const [newSection] = await db('domain_sections')
      .insert({
        ...data,
        order_index: data.order_index || 0
      })
      .returning('*');

    res.status(201).json(newSection);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error creating domain section:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update domain section (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const data = domainSectionSchema.parse(req.body);

    const [updatedSection] = await db('domain_sections')
      .where({ id })
      .update({
        ...data,
        updated_at: new Date()
      })
      .returning('*');

    if (!updatedSection) {
      return res.status(404).json({ error: 'Domain section not found' });
    }

    res.json(updatedSection);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error updating domain section:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete domain section (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const deleted = await db('domain_sections')
      .where({ id })
      .del();

    if (!deleted) {
      return res.status(404).json({ error: 'Domain section not found' });
    }

    res.json({ message: 'Domain section deleted successfully' });
  } catch (error) {
    console.error('Error deleting domain section:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Reorder domain sections (admin only)
router.put('/reorder', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { sections } = req.body;

    if (!Array.isArray(sections)) {
      return res.status(400).json({ error: 'Sections must be an array' });
    }

    await db.transaction(async (trx) => {
      for (const section of sections) {
        await trx('domain_sections')
          .where({ id: section.id })
          .update({ order_index: section.order_index });
      }
    });

    res.json({ message: 'Sections reordered successfully' });
  } catch (error) {
    console.error('Error reordering sections:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
