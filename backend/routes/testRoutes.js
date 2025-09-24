import express from 'express';
import { testCountrySearch } from '../controllers/testController.js';

const router = express.Router();

// GET /api/test/country/:country - Testar busca por país
router.get('/country/:country', testCountrySearch);

export default router;
