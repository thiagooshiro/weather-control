import axios from 'axios';

const getWeatherData = async (city) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey) {
    throw new Error('A chave da API do OpenWeatherMap não foi definida.');
  }

  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

  try {
    const response = await axios.get(apiUrl);
    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error('Cidade não encontrada.');
    }
    console.error('Erro ao buscar dados do clima:', error.message);
    throw new Error('Não foi possível obter os dados do clima.');
  }
};

const getForecastData = async (city) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  const apiUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`;

  try {
    const response = await axios.get(apiUrl);
    // Filtra a lista para pegar a previsão de um horário específico (ex: 12:00) para os próximos 5 dias.
    const dailyData = response.data.list.filter(item => 
      item.dt_txt.includes("12:00:00")
    );
    return dailyData;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      throw new Error('Cidade não encontrada para a previsão.');
    }
    console.error('Erro ao buscar dados da previsão:', error.message);
    throw new Error('Não foi possível obter os dados da previsão.');
  }
};

export default {
  getWeatherData,
  getForecastData,
};
