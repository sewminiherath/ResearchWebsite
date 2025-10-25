import express from 'express';
import { z } from 'zod';
import path from 'path';
import fs from 'fs';
import { db } from '../database/config';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth';
import { uploadDocument, getFileSize } from '../middleware/upload';

const router = express.Router();

// Validation schemas
const documentSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  date: z.string().min(1, 'Date is required'),
  type: z.string().min(1, 'Type is required')
});

// Get all documents
router.get('/', async (req, res) => {
  try {
    const documents = await db('documents')
      .orderBy('created_at', 'desc');

    res.json(documents);
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single document
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const document = await db('documents')
      .where({ id })
      .first();

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json(document);
  } catch (error) {
    console.error('Error fetching document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Download document
router.get('/:id/download', async (req, res) => {
  try {
    const { id } = req.params;
    const document = await db('documents')
      .where({ id })
      .first();

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    const filePath = path.join(__dirname, '../../', document.file_path);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on server' });
    }

    res.download(filePath, document.original_filename);
  } catch (error) {
    console.error('Error downloading document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Upload new document (admin only)
router.post('/upload', authenticateToken, requireAdmin, uploadDocument.single('file'), async (req: AuthRequest, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { title, date, type } = documentSchema.parse(req.body);
    
    const fileSize = getFileSize(req.file.path);
    const filePath = `/uploads/documents/${req.file.filename}`;

    const [newDocument] = await db('documents')
      .insert({
        title,
        date,
        size: fileSize,
        type,
        file_path: filePath,
        original_filename: req.file.originalname
      })
      .returning('*');

    res.status(201).json(newDocument);
  } catch (error) {
    // Clean up uploaded file if database operation fails
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error uploading document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update document (admin only)
router.put('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const data = documentSchema.parse(req.body);

    const [updatedDocument] = await db('documents')
      .where({ id })
      .update({
        ...data,
        updated_at: new Date()
      })
      .returning('*');

    if (!updatedDocument) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json(updatedDocument);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    console.error('Error updating document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete document (admin only)
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const document = await db('documents')
      .where({ id })
      .first();

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Delete file from filesystem
    const filePath = path.join(__dirname, '../../', document.file_path);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from database
    await db('documents')
      .where({ id })
      .del();

    res.json({ message: 'Document deleted successfully' });
  } catch (error) {
    console.error('Error deleting document:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
