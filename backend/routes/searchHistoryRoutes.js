import express from 'express';
import { saveSearch, getSearchHistory, clearSearchHistory } from '../controllers/searchHistoryController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Todas as rotas são protegidas
router.use(protect);

// POST /api/search-history - Salvar busca
router.post('/', saveSearch);

// GET /api/search-history - Obter histórico
router.get('/', getSearchHistory);

// DELETE /api/search-history - Limpar histórico
router.delete('/', clearSearchHistory);

export default router;
