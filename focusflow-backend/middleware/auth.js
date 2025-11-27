// server/middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    // PASO 1: ¿Tiene pulsera? (¿hay token?)
    const token = req.header('Authorization');
    
    if (!token) {
      return res.status(401).json({ 
        message: 'No token, acceso denegado' 
      });
    }
    
    // PASO 2: Limpiar y verificar la pulsera
    const actualToken = token.startsWith('Bearer ') 
      ? token.slice(7) 
      : token;
    
    // Verificar si el token es válido
    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
    
    // PASO 3: ¿El usuario todavía existe?
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ 
        message: 'Usuario no encontrado' 
      });
    }
    
    // PASO 4: Todo está bien - DEJAR PASAR
    req.user = user;  // Agregamos el usuario al request
    next();           // Dejamos pasar al área VIP
    
  } catch (error) {
    // El token está roto o es falso - RECHAZAR
    console.error('Error en middleware de autenticación:', error.message);
    return res.status(401).json({ 
      message: 'Token no válido' 
    });
  }
};

module.exports = auth;