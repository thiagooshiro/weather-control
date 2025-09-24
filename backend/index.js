import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import weatherRoutes from './routes/weatherRoutes.js';
import authRoutes from './routes/authRoutes.js';
import searchHistoryRoutes from './routes/searchHistoryRoutes.js';
import geocodingRoutes from './routes/geocodingRoutes.js';
import testRoutes from './routes/testRoutes.js';

dotenv.config();

// Conectar ao banco de dados
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware de segurança
app.use(cors());
app.use(express.json());
app.use(generalLimiter);

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/search-history', searchHistoryRoutes);
app.use('/api/geocoding', geocodingRoutes);
app.use('/api/test', testRoutes);

app.get('/', (req, res) => {
  res.send('API do Weather Control está funcionando!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
