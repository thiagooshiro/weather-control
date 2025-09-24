import weatherService from '../services/weatherService.js';

// @desc    Testar busca por país
// @route   GET /api/test/country/:country
// @access  Público
const testCountrySearch = async (req, res) => {
  try {
    const { country } = req.params;
    
    console.log(`🔍 Testando busca por país: ${country}`);
    
    const weatherData = await weatherService.getWeatherData(country);
    
    const result = {
      searchTerm: country,
      returnedCity: weatherData.name,
      country: weatherData.sys.country,
      coordinates: {
        lat: weatherData.coord.lat,
        lon: weatherData.coord.lon
      },
      temperature: weatherData.main.temp,
      description: weatherData.weather[0].description,
      fullData: weatherData
    };
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ 
      message: `Erro ao testar busca por país: ${error.message}`,
      searchTerm: req.params.country
    });
  }
};

export { testCountrySearch };
