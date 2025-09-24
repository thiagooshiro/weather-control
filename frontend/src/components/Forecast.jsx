import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';

const Forecast = ({ data }) => {
  if (!data || data.length === 0) return null;

  const getDayOfWeek = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', { weekday: 'long' });
  };

  return (
    <Box>
      <Typography variant="h6" component="h3" gutterBottom align="center">
        Previsão para os Próximos Dias
      </Typography>
      <Grid container spacing={2} justifyContent="center">
        {Array.isArray(data) && data.map((item) => (
          <Grid item key={item.dt} xs={6} sm={4} md={2.4}>
            <Paper
              elevation={2}
              sx={{
                padding: 2,
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1
              }}
            >
              <Typography variant="subtitle1" fontWeight="bold">
                {getDayOfWeek(item.dt_txt)}
              </Typography>
              <Box
                component="img"
                src={`http://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt={item.weather[0].description}
                sx={{ width: 64, height: 64 }}
              />
              <Typography variant="h6">{Math.round(item.main.temp)}°C</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Forecast;
