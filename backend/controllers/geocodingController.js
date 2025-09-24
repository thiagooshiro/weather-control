import geocodingService from '../services/geocodingService.js';

const getCityByCoordinates = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    
    if (!lat || !lon) {
      return res.status(400).json({ message: 'Latitude e longitude são obrigatórios' });
    }

    const location = await geocodingService.getCityByCoordinates(lat, lon);
    res.json(location);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Erro ao obter localização' });
  }
};

export { getCityByCoordinates };
