// Cache simples em memória
const cache = new Map();
const CACHE_DURATION = 10 * 60 * 1000; // 10 minutos

// @desc    Middleware de cache para requisições de clima
// @access  Público
const weatherCache = (req, res, next) => {
  const { city } = req.params;
  const cacheKey = `weather_${city}`;
  
  // Verificar se existe no cache
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    console.log(`📦 Cache hit para: ${city}`);
    return res.json(cached.data);
  }
  
  // Interceptar a resposta para salvar no cache
  const originalSend = res.json;
  res.json = function(data) {
    // Salvar no cache apenas se a resposta for bem-sucedida
    if (res.statusCode === 200) {
      cache.set(cacheKey, {
        data: data,
        timestamp: Date.now()
      });
      console.log(`💾 Cache salvo para: ${city}`);
    }
    return originalSend.call(this, data);
  };
  
  next();
};

// @desc    Middleware de cache para geocoding
// @access  Público
const geocodingCache = (req, res, next) => {
  const { lat, lon } = req.query;
  const cacheKey = `geocoding_${lat}_${lon}`;
  
  // Verificar se existe no cache
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    console.log(`📦 Cache hit para geocoding: ${lat}, ${lon}`);
    return res.json(cached.data);
  }
  
  // Interceptar a resposta para salvar no cache
  const originalSend = res.json;
  res.json = function(data) {
    // Salvar no cache apenas se a resposta for bem-sucedida
    if (res.statusCode === 200) {
      cache.set(cacheKey, {
        data: data,
        timestamp: Date.now()
      });
      console.log(`💾 Cache salvo para geocoding: ${lat}, ${lon}`);
    }
    return originalSend.call(this, data);
  };
  
  next();
};

// @desc    Limpar cache expirado
// @access  Público
const cleanExpiredCache = () => {
  const now = Date.now();
  for (const [key, value] of cache.entries()) {
    if (now - value.timestamp > CACHE_DURATION) {
      cache.delete(key);
      console.log(`🗑️ Cache expirado removido: ${key}`);
    }
  }
};

// Limpar cache a cada 5 minutos
setInterval(cleanExpiredCache, 5 * 60 * 1000);

export { weatherCache, geocodingCache };
