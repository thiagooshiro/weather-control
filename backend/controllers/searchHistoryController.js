import SearchHistory from '../models/SearchHistory.js';
import User from '../models/User.js';

// @desc    Salvar busca no histórico
// @route   POST /api/search-history
// @access  Privado
const saveSearch = async (req, res) => {
  try {
    const { city, country, temperature, description, humidity, windSpeed, weatherData } = req.body;
    const userId = req.user.id;

    // Verificar se já existe uma busca para esta cidade/country
    const existingSearch = await SearchHistory.findOne({
      where: { 
        userId,
        city,
        country
      }
    });

    if (existingSearch) {
      // Se já existe, atualizar a busca existente com novos dados
      await existingSearch.update({
        temperature,
        description,
        humidity,
        windSpeed,
        weatherData,
        updatedAt: new Date()
      });
      
      return res.status(200).json(existingSearch);
    }

    // Verificar se já existem 5 buscas para este usuário
    const existingSearches = await SearchHistory.count({
      where: { userId }
    });

    // Se já tem 5, remover a mais antiga
    if (existingSearches >= 5) {
      const oldestSearch = await SearchHistory.findOne({
        where: { userId },
        order: [['createdAt', 'ASC']]
      });
      
      if (oldestSearch) {
        await oldestSearch.destroy();
      }
    }

    // Criar nova busca
    const searchHistory = await SearchHistory.create({
      userId,
      city,
      country,
      temperature,
      description,
      humidity,
      windSpeed,
      weatherData,
    });

    res.status(201).json(searchHistory);
  } catch (error) {
    res.status(500).json({ message: `Erro ao salvar busca: ${error.message}` });
  }
};

// @desc    Obter histórico de buscas do usuário
// @route   GET /api/search-history
// @access  Privado
const getSearchHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const searchHistory = await SearchHistory.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
      limit: 5,
    });

    res.json(searchHistory);
  } catch (error) {
    res.status(500).json({ message: `Erro ao buscar histórico: ${error.message}` });
  }
};

// @desc    Limpar histórico de buscas do usuário
// @route   DELETE /api/search-history
// @access  Privado
const clearSearchHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    await SearchHistory.destroy({
      where: { userId }
    });

    res.json({ message: 'Histórico de buscas limpo com sucesso' });
  } catch (error) {
    res.status(500).json({ message: `Erro ao limpar histórico: ${error.message}` });
  }
};

export { saveSearch, getSearchHistory, clearSearchHistory };
