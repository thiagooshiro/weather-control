import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import WbSunnyIcon from '@mui/icons-material/WbSunny'; // Ícone de exemplo
import OpacityIcon from '@mui/icons-material/Opacity';
import AirIcon from '@mui/icons-material/Air';
import AccessTimeIcon from '@mui/icons-material/AccessTime'; // Ícone para hora

const CurrentWeather = ({ data }) => {
  if (!data) return null;

  const { name, main, weather, wind, sys, timezone } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  // Função para calcular a hora local da cidade
  const getLocalTime = (timezoneOffset) => {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const localTime = new Date(utc + (timezoneOffset * 1000));
    return localTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Card elevation={3} sx={{ mb: 4 }}>
      <CardContent>
        <Typography variant="h5" component="div" align="center" gutterBottom>
          {name}
        </Typography>
        <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 2 }}>
          {sys.country === 'BR' ? 'Brasil' : 
           sys.country === 'US' ? 'Estados Unidos' :
           sys.country === 'FR' ? 'França' :
           sys.country === 'GB' ? 'Reino Unido' :
           sys.country === 'DE' ? 'Alemanha' :
           sys.country === 'IT' ? 'Itália' :
           sys.country === 'ES' ? 'Espanha' :
           sys.country === 'CA' ? 'Canadá' :
           sys.country === 'AU' ? 'Austrália' :
           sys.country === 'JP' ? 'Japão' :
           sys.country === 'CN' ? 'China' :
           sys.country === 'IN' ? 'Índia' :
           sys.country === 'RU' ? 'Rússia' :
           sys.country === 'AR' ? 'Argentina' :
           sys.country === 'MX' ? 'México' :
           sys.country === 'CL' ? 'Chile' :
           sys.country === 'CO' ? 'Colômbia' :
           sys.country === 'PE' ? 'Peru' :
           sys.country === 'VE' ? 'Venezuela' :
           sys.country === 'UY' ? 'Uruguai' :
           sys.country === 'PY' ? 'Paraguai' :
           sys.country === 'BO' ? 'Bolívia' :
           sys.country === 'EC' ? 'Equador' :
           sys.country}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', my: 2 }}>
          <Box
            component="img"
            src={iconUrl}
            alt={weather[0].description}
            sx={{ width: 100, height: 100, mr: 2 }}
          />
          <Typography variant="h2" component="p">
            {Math.round(main.temp)}°C
          </Typography>
        </Box>
        <Typography variant="h6" align="center" color="text.secondary" gutterBottom sx={{ textTransform: 'capitalize' }}>
          {weather[0].description}
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <OpacityIcon sx={{ mr: 1, color: 'primary.main' }} />
            <Typography>
              <Box component="span" sx={{ fontWeight: 'bold' }}>Umidade:</Box> {main.humidity}%
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <AirIcon sx={{ mr: 1, color: 'text.secondary' }} />
            <Typography>
              <Box component="span" sx={{ fontWeight: 'bold' }}>Vento:</Box> {wind.speed.toFixed(1)} km/h
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <AccessTimeIcon sx={{ mr: 1, color: 'action.active' }} />
            <Typography>
              <Box component="span" sx={{ fontWeight: 'bold' }}>Hora Local:</Box> {getLocalTime(timezone)}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CurrentWeather;
