import React, { useState } from 'react';
import { Box, TextField, Button, InputAdornment, Alert } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Limpar erro anterior
    
    if (city.trim()) {
      onSearch(city);
      // setCity(''); // Opcional: limpar o campo após a busca
    } else {
      setError('Por favor, digite o nome de uma cidade ou país');
    }
  };

  return (
    <Box sx={{ mb: 4 }}>
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <TextField
          id="city-search"
          label="Digite o nome da cidade ou país..."
          variant="outlined"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (error) setError(''); // Limpar erro quando usuário começar a digitar
          }}
          sx={{ width: '100%', maxWidth: 500, mr: 1 }}
          placeholder="Ex: São Paulo, Brasil, New York, France..."
          error={!!error}
          helperText={error}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <Button variant="contained" type="submit" sx={{ height: '56px' }}>
          Buscar
        </Button>
      </Box>
      
      {error && (
        <Alert severity="info" sx={{ mt: 2, maxWidth: 500, mx: 'auto' }}>
          {error}
        </Alert>
      )}
    </Box>
  );
};

export default SearchBar;
