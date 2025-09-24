import weatherService from '../services/weatherService.js';

const getWeatherByCity = async (req, res) => {
  try {
    const { city } = req.params;
    if (!city) {
      return res.status(400).json({ message: 'O nome da cidade é obrigatório.' });
    }

    const weatherData = await weatherService.getWeatherData(city);
    res.json(weatherData);
  } catch (error) {
    // Trata o erro de "Cidade não encontrada" especificamente
    if (error.message === 'Cidade não encontrada.') {
      return res.status(404).json({ message: error.message });
    }
    // Outros erros
    res.status(500).json({ message: error.message || 'Erro interno do servidor.' });
  }
};

const getForecastByCity = async (req, res) => {
  try {
    const { city } = req.params;
    const forecastData = await weatherService.getForecastData(city);
    res.json(forecastData);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Erro ao buscar previsão.' });
  }
};

export default {
  getWeatherByCity,
  getForecastByCity,
};
