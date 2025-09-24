import express from 'express';
import { getCityByCoordinates } from '../controllers/geocodingController.js';
import { geocodingLimiter } from '../middleware/rateLimiter.js';
import { geocodingCache } from '../middleware/cache.js';

const router = express.Router();

// Aplicar rate limiting e cache
router.use(geocodingLimiter);

// GET /api/geocoding/reverse - Obter cidade por coordenadas
router.get('/reverse', geocodingCache, getCityByCoordinates);

export default router;
