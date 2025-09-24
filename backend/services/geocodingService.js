import axios from 'axios';

const getCityByCoordinates = async (latitude, longitude) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  
  if (!apiKey) {
    throw new Error('Chave da API OpenWeatherMap não configurada');
  }

  const apiUrl = `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${apiKey}`;

  try {
    const response = await axios.get(apiUrl);
    
    if (response.data && response.data.length > 0) {
      const location = response.data[0];
      return {
        city: location.name,
        country: location.country,
        state: location.state,
      };
    } else {
      throw new Error('Cidade não encontrada para as coordenadas fornecidas');
    }
  } catch (error) {
    console.error('Erro ao buscar cidade por coordenadas:', error.message);
    throw new Error('Não foi possível obter a localização');
  }
};

export default {
  getCityByCoordinates,
};
