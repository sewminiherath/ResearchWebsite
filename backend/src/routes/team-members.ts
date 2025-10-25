import express from 'express';
import { z } from 'zod';
import path from 'path';
import fs from 'fs';
import { db } from '../database/config';
import { authenticateToken, requireAdmin, AuthRequest } from '../middleware/auth';
import { uploadMemberImage, getFileSize } from '../middleware/upload';

const router = express.Router();

// Validation schemas
const teamMemberSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  role: z.string().min(1, 'Role is required'),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional().or(z.literal('')),
  bio: z.string().optional().or(z.literal('')),
  order_index: z.number().int().min(0).optional(),
  is_active: z.boolean().optional()
});

// Get all team members
router.get('/', async (req, res) => {
  try {
    const members = await db('team_members')
      .orderBy('order_index', 'asc')
      .orderBy('name', 'asc');

    res.json(members);
  } catch (error) {
    console.error('Error fetching team members:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single team member
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const member = await db('team_members')
      .where({ id })
      .first();

    if (!member) {
      return res.status(404).json({ error: 'Team member not found' });
    }

    res.json(member);
  } catch (error) {
    console.error('Error fetching team member:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new team member
router.post('/', authenticateToken, requireAdmin, uploadMemberImage.single('image'), async (req: AuthRequest, res) => {
  try {
    const body = req.body;
    
    // Validate input
    const validatedData = teamMemberSchema.parse({
      name: body.name,
      role: body.role,
      email: body.email,
      phone: body.phone,
      bio: body.bio,
      order_index: body.order_index ? parseInt(body.order_index) : 0,
      is_active: body.is_active === 'true' || body.is_active === true
    });

    // Handle file upload
    let imagePath = null;
    let originalFilename = null;
    
    if (req.file) {
      imagePath = req.file.path;
      originalFilename = req.file.originalname;
    }

    const [memberId] = await db('team_members').insert({
      ...validatedData,
      image_path: imagePath,
      original_filename: originalFilename
    });

    const newMember = await db('team_members').where({ id: memberId }).first();
    res.status(201).json(newMember);
  } catch (error) {
    console.error('Error creating team member:', error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update team member
router.put('/:id', authenticateToken, requireAdmin, uploadMemberImage.single('image'), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const body = req.body;

    const member = await db('team_members').where({ id }).first();
    if (!member) {
      return res.status(404).json({ error: 'Team member not found' });
    }

    // Validate input
    const validatedData = teamMemberSchema.parse({
      name: body.name,
      role: body.role,
      email: body.email,
      phone: body.phone,
      bio: body.bio,
      order_index: body.order_index ? parseInt(body.order_index) : member.order_index,
      is_active: body.is_active === 'true' || body.is_active === true
    });

    // Handle file upload
    let imagePath = member.image_path;
    let originalFilename = member.original_filename;
    
    if (req.file) {
      // Delete old image if exists
      if (member.image_path && fs.existsSync(path.join(__dirname, '../../', member.image_path))) {
        fs.unlinkSync(path.join(__dirname, '../../', member.image_path));
      }
      
      imagePath = req.file.path;
      originalFilename = req.file.originalname;
    }

    await db('team_members').where({ id }).update({
      ...validatedData,
      image_path: imagePath,
      original_filename: originalFilename,
      updated_at: new Date().toISOString()
    });

    const updatedMember = await db('team_members').where({ id }).first();
    res.json(updatedMember);
  } catch (error) {
    console.error('Error updating team member:', error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Validation error', details: error.errors });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete team member
router.delete('/:id', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const member = await db('team_members').where({ id }).first();
    if (!member) {
      return res.status(404).json({ error: 'Team member not found' });
    }

    // Delete image file if exists
    if (member.image_path && fs.existsSync(path.join(__dirname, '../../', member.image_path))) {
      fs.unlinkSync(path.join(__dirname, '../../', member.image_path));
    }

    await db('team_members').where({ id }).del();
    res.json({ message: 'Team member deleted successfully' });
  } catch (error) {
    console.error('Error deleting team member:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Download member image
router.get('/:id/image', async (req, res) => {
  try {
    const { id } = req.params;
    const member = await db('team_members').where({ id }).first();

    if (!member) {
      return res.status(404).json({ error: 'Team member not found' });
    }

    if (!member.image_path) {
      return res.status(404).json({ error: 'No image found for this team member' });
    }

    const imagePath = path.join(__dirname, '../../', member.image_path);
    if (!fs.existsSync(imagePath)) {
      return res.status(404).json({ error: 'Image file not found' });
    }

    res.download(imagePath, member.original_filename);
  } catch (error) {
    console.error('Error downloading member image:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
