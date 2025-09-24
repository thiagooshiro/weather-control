import express from 'express';
import weatherController from '../controllers/weatherController.js';
import { weatherLimiter } from '../middleware/rateLimiter.js';
import { weatherCache } from '../middleware/cache.js';

const router = express.Router();

// Aplicar rate limiting e cache
router.use(weatherLimiter);

// GET /api/weather/:city
router.get('/:city', weatherCache, weatherController.getWeatherByCity);

// GET /api/weather/forecast/:city
router.get('/forecast/:city', weatherCache, weatherController.getForecastByCity);

export default router;
