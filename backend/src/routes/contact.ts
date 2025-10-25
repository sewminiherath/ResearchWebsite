import express from 'express';
import { z } from 'zod';
import { db } from '../database/config';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth';

const router = express.Router();

// Validation schemas
const contactMessageSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(1, 'Message is required')
});

// Submit contact message (public)
router.post('/', async (req, res) => {
  try {
    const data = contactMessageSchema.parse(req.body);
    
    const [newMessage] = await db('contact_messages')
      .insert({
        ...data,
        status: 'unread'
      })
      .returning('*');

    res.status(201).json({ 
      message: 'Contact message submitted successfully',
      id: newMessage.id 
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error submitting contact message:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all contact messages (admin only)
router.get('/', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    let query = db('contact_messages');
    
    if (status) {
      query = query.where({ status });
    }
    
    const messages = await query
      .orderBy('created_at', 'desc')
      .limit(Number(limit))
      .offset((Number(page) - 1) * Number(limit));

    const total = await db('contact_messages').count('* as count').first();
    
    res.json({
      messages,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: total?.count || 0,
        pages: Math.ceil((total?.count || 0) / Number(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single contact message (admin only)
router.get('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const message = await db('contact_messages')
      .where({ id })
      .first();

    if (!message) {
      return res.status(404).json({ error: 'Contact message not found' });
    }

    res.json(message);
  } catch (error) {
    console.error('Error fetching contact message:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update message status (admin only)
router.patch('/:id/status', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['unread', 'read', 'replied'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const [updatedMessage] = await db('contact_messages')
      .where({ id })
      .update({ status })
      .returning('*');

    if (!updatedMessage) {
      return res.status(404).json({ error: 'Contact message not found' });
    }

    res.json(updatedMessage);
  } catch (error) {
    console.error('Error updating message status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete contact message (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const deleted = await db('contact_messages')
      .where({ id })
      .del();

    if (!deleted) {
      return res.status(404).json({ error: 'Contact message not found' });
    }

    res.json({ message: 'Contact message deleted successfully' });
  } catch (error) {
    console.error('Error deleting contact message:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get message statistics (admin only)
router.get('/stats/overview', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const stats = await db('contact_messages')
      .select('status')
      .count('* as count')
      .groupBy('status');

    const total = await db('contact_messages').count('* as count').first();
    
    const recentMessages = await db('contact_messages')
      .orderBy('created_at', 'desc')
      .limit(5);

    res.json({
      statusCounts: stats,
      total: total?.count || 0,
      recentMessages
    });
  } catch (error) {
    console.error('Error fetching message statistics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
