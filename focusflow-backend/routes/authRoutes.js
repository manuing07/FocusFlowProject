// Creacion de rutas para autenticacion
const express = require('express'); // Importar express
const { register, login } = require('../controllers/authController'); // Importar funciones del controlador de autenticación
const auth = require('../middleware/auth'); // Importar middleware de autenticación

const router = express.Router(); // Crear un router de express

router.post('/register', register); // Ruta para registrar un nuevo usuario

router.post('/login', login); // Ruta para iniciar sesión

// @route   GET /api/auth/me
// @desc    Obtener perfil del usuario autenticado  
// @access  Private (requiere token)
router.get('/me', auth, async (req, res) => {
  try {
    // El middleware ya puso el usuario en req.user
    res.json({
      success: true,
      message: 'Usuario autenticado correctamente',
      user: {
        id: req.user._id,
        username: req.user.username,
        email: req.user.email,
        createdAt: req.user.createdAt
      }
    });
  } catch (error) {
    console.error('Error obteniendo perfil:', error);
    res.status(500).json({ 
      success: false,
      message: 'Error del servidor' 
    });
  }
});

module.exports = router; // Exportar las rutas de autenticación



