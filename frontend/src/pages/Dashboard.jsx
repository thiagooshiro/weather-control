import React, { useState, useEffect } from 'react';
import { Box, Typography, CircularProgress, Alert, Button } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useGeolocation } from '../hooks/useGeolocation';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import Forecast from '../components/Forecast';
import SearchHistory from '../components/SearchHistory';
import { getWeather, getForecast, getCityByCoordinates, saveSearchHistory, getSearchHistory } from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const { location, loading: geoLoading, error: geoError, getCurrentLocation } = useGeolocation();
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Carregar histórico de buscas ao montar o componente
  useEffect(() => {
    loadSearchHistory();
  }, []);

  // Buscar clima automaticamente pela localização
  useEffect(() => {
    if (location && !weatherData) {
      handleLocationSearch();
    }
  }, [location]);

  const loadSearchHistory = async () => {
    try {
      const response = await getSearchHistory();
      // Garantir que response.data é um array
      setSearchHistory(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Erro ao carregar histórico:', error);
      setSearchHistory([]); // Definir como array vazio em caso de erro
    }
  };

  const handleLocationSearch = async () => {
    if (!location) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // Obter nome da cidade pelas coordenadas
      const cityResponse = await getCityByCoordinates(location.latitude, location.longitude);
      const cityName = `${cityResponse.data.city}, ${cityResponse.data.country}`;
      
      // Buscar clima da cidade
      await handleSearch(cityName);
    } catch (err) {
      setError('Erro ao obter localização atual');
      setLoading(false);
    }
  };

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    setWeatherData(null);
    setForecastData([]);
    
    try {
      const weatherResponse = await getWeather(city);
      setWeatherData(weatherResponse.data);

      const forecastResponse = await getForecast(city);
      setForecastData(Array.isArray(forecastResponse.data) ? forecastResponse.data : []);

      // Salvar no histórico
      await saveSearchToHistory(weatherResponse.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Erro ao buscar dados do clima.');
    } finally {
      setLoading(false);
    }
  };

  const saveSearchToHistory = async (weatherData) => {
    try {
      const searchData = {
        city: weatherData.name,
        country: weatherData.sys.country,
        temperature: weatherData.main.temp,
        description: weatherData.weather[0].description,
        humidity: weatherData.main.humidity,
        windSpeed: weatherData.wind.speed,
        weatherData: weatherData,
      };

      await saveSearchHistory(searchData);
      loadSearchHistory(); // Recarregar histórico
    } catch (error) {
      console.error('Erro ao salvar no histórico:', error);
      // Não mostrar erro para o usuário, pois é funcionalidade secundária
    }
  };

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ mb: 4 }}>
        Bem-vindo, {user?.name}! 🌤️
      </Typography>
      
      {/* Status da geolocalização */}
      {geoLoading && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Obtendo sua localização...
        </Alert>
      )}
      
      {geoError && (
        <Alert 
          severity="warning" 
          sx={{ mb: 2 }}
          action={
            <Button color="inherit" size="small" onClick={getCurrentLocation}>
              Tentar novamente
            </Button>
          }
        >
          {geoError}
        </Alert>
      )}

      <SearchBar onSearch={handleSearch} />
      
      <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 2 }}>
        💡 Dica: Busque por cidades (ex: "São Paulo") ou países (ex: "Brasil")
      </Typography>
      
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      )}
      
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}
      
      {weatherData && forecastData && (
        <>
          <CurrentWeather data={weatherData} />
          <Forecast data={forecastData} />
        </>
      )}
      
      {/* Histórico de buscas */}
      {searchHistory.length > 0 && (
        <SearchHistory 
          history={searchHistory} 
          onSearch={handleSearch}
          onRefresh={loadSearchHistory}
        />
      )}
      
      {!loading && !error && !weatherData && !geoLoading && (
        <Typography variant="h6" align="center" color="text.secondary">
          {location ? 'Obtendo clima da sua localização...' : 'Digite o nome de uma cidade para começar a busca.'}
        </Typography>
      )}
    </Box>
  );
};

export default Dashboard;
