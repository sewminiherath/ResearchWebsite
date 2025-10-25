import express from 'express';
import { z } from 'zod';
import path from 'path';
import fs from 'fs';
import { db } from '../database/config';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth';
import { uploadPresentation, getFileSize } from '../middleware/upload';

const router = express.Router();

// Validation schemas
const presentationSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  date: z.string().min(1, 'Date is required'),
  type: z.string().min(1, 'Type is required'),
  slides: z.union([z.string(), z.number()]).transform((val) => {
    const num = typeof val === 'string' ? parseInt(val) : val;
    if (isNaN(num) || num < 1) {
      throw new Error('Number of slides must be a valid number greater than 0');
    }
    return num;
  })
});

// Get all presentations
router.get('/', async (req, res) => {
  try {
    const presentations = await db('presentations')
      .orderBy('created_at', 'desc');

    res.json(presentations);
  } catch (error) {
    console.error('Error fetching presentations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single presentation
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const presentation = await db('presentations')
      .where({ id })
      .first();

    if (!presentation) {
      return res.status(404).json({ error: 'Presentation not found' });
    }

    res.json(presentation);
  } catch (error) {
    console.error('Error fetching presentation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Download presentation
router.get('/:id/download', async (req, res) => {
  try {
    const { id } = req.params;
    const presentation = await db('presentations')
      .where({ id })
      .first();

    if (!presentation) {
      return res.status(404).json({ error: 'Presentation not found' });
    }

    if (!presentation.file_path) {
      return res.status(404).json({ error: 'Presentation file not available' });
    }

    const filePath = path.join(__dirname, '../../', presentation.file_path);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on server' });
    }

    res.download(filePath, presentation.original_filename);
  } catch (error) {
    console.error('Error downloading presentation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Upload new presentation (admin only)
router.post('/upload', authenticateToken, requireAdmin, uploadPresentation.single('file'), async (req: AuthRequest, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { title, date, type, slides } = presentationSchema.parse(req.body);
    
    const fileSize = getFileSize(req.file.path);
    const filePath = `/uploads/presentations/${req.file.filename}`;

    const [newPresentation] = await db('presentations')
      .insert({
        title,
        date,
        type,
        slides,
        size: fileSize,
        file_path: filePath,
        original_filename: req.file.originalname
      })
      .returning('*');

    res.status(201).json(newPresentation);
  } catch (error) {
    // Clean up uploaded file if database operation fails
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error uploading presentation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update presentation (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const data = presentationSchema.parse(req.body);

    const [updatedPresentation] = await db('presentations')
      .where({ id })
      .update({
        ...data,
        updated_at: new Date()
      })
      .returning('*');

    if (!updatedPresentation) {
      return res.status(404).json({ error: 'Presentation not found' });
    }

    res.json(updatedPresentation);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error updating presentation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete presentation (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const presentation = await db('presentations')
      .where({ id })
      .first();

    if (!presentation) {
      return res.status(404).json({ error: 'Presentation not found' });
    }

    // Delete file from filesystem
    if (presentation.file_path) {
      const filePath = path.join(__dirname, '../../', presentation.file_path);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete thumbnail if exists
    if (presentation.thumbnail_path) {
      const thumbnailPath = path.join(__dirname, '../../', presentation.thumbnail_path);
      if (fs.existsSync(thumbnailPath)) {
        fs.unlinkSync(thumbnailPath);
      }
    }

    // Delete from database
    await db('presentations')
      .where({ id })
      .del();

    res.json({ message: 'Presentation deleted successfully' });
  } catch (error) {
    console.error('Error deleting presentation:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
