import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// @desc    Middleware para proteger rotas
// @access  Privado
const protect = async (req, res, next) => {
  let token;

  // Verificar se o token existe no header Authorization
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Extrair o token do header
      token = req.headers.authorization.split(' ')[1];

      // Verificar o token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Buscar o usuário pelo ID do token
      const user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] }
      });

      if (!user) {
        return res.status(401).json({ message: 'Token inválido. Usuário não encontrado.' });
      }

      // Adicionar o usuário ao objeto req
      req.user = user;
      next();
    } catch (error) {
      console.error('Erro na verificação do token:', error);
      return res.status(401).json({ message: 'Token inválido.' });
    }
  } else {
    return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
  }
};

export { protect };
