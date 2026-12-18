import express from 'express';
import { getLeetCodeProfile } from '../controllers/leetcode.controller.js';

const router = express.Router();

// GET /api/leetcode?username=Bhuvan-warshe
router.get('/', getLeetCodeProfile);

// GET /api/leetcode/:username
router.get('/:username', getLeetCodeProfile);

export default router;
