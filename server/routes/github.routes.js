import express from 'express';
import { getGitHubProfile } from '../controllers/github.controller.js';

const router = express.Router();

router.get('/', getGitHubProfile);
router.get('/:username', getGitHubProfile);

export default router;
