import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  LocationOn,
  Thermostat,
  Opacity,
  Air,
  Refresh,
} from '@mui/icons-material';

const SearchHistory = ({ history, onSearch, onRefresh }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleSearchClick = (searchItem) => {
    const cityName = `${searchItem.city}, ${searchItem.country}`;
    onSearch(cityName);
    
    // Scroll para o topo da página
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (!history || history.length === 0) {
    return null;
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="h6" component="h2">
          Histórico de Buscas
        </Typography>
        <Tooltip title="Atualizar histórico">
          <IconButton onClick={onRefresh} size="small">
            <Refresh />
          </IconButton>
        </Tooltip>
      </Box>

      <Grid container spacing={2}>
        {Array.isArray(history) && history.map((searchItem) => (
          <Grid item xs={12} sm={6} md={4} key={searchItem.id}>
            <Card 
              sx={{ 
                cursor: 'pointer',
                transition: 'all 0.2s',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: 4,
                }
              }}
              onClick={() => handleSearchClick(searchItem)}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <LocationOn color="primary" sx={{ mr: 1, fontSize: 20 }} />
                  <Typography variant="subtitle1" fontWeight="bold">
                    {searchItem.city}
                  </Typography>
                </Box>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {searchItem.country} • {formatDate(searchItem.createdAt)}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Thermostat color="error" sx={{ mr: 1, fontSize: 16 }} />
                  <Typography variant="body2">
                    {Math.round(searchItem.temperature)}°C
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Opacity color="primary" sx={{ mr: 1, fontSize: 16 }} />
                  <Typography variant="body2">
                    {searchItem.humidity}%
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Air color="action" sx={{ mr: 1, fontSize: 16 }} />
                  <Typography variant="body2">
                    {searchItem.windSpeed.toFixed(1)} km/h
                  </Typography>
                </Box>

                <Chip 
                  label={searchItem.description}
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ textTransform: 'capitalize' }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SearchHistory;
