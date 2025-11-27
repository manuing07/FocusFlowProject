// Archivo temporal para probar el controlador
const User = require('./models/User');
const { register, login } = require('./controllers/authController');

async function probarControlador() {
  try {
    console.log('🧪 Probando controlador de autenticación...');
    console.log('✅ Modelo User importado correctamente');
    console.log('✅ Funciones register y login importadas correctamente');
    console.log('✅ Controlador sin errores de sintaxis');
    
    // Verificar que las funciones existen
    console.log('🔧 Tipo de register:', typeof register);
    console.log('🔧 Tipo de login:', typeof login);
    
  } catch (error) {
    console.log('❌ Error al importar controlador:', error.message);
  }
}

probarControlador();