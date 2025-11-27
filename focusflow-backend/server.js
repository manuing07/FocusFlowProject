// server.js
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');

// Inicializar Express
const app = express();

// Conectar a MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Importar rutas de autenticacion
app.use('/api/auth', authRoutes);


// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'FocusFlow Backend funcionando correctamente!' });
});

// Puerto del servidor
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

// Prueba rápida del modelo Usuario
const User = require('./models/User');

async function pruebaModelo() {
  try {
    console.log('✅ Modelo de Usuario cargado correctamente');
    console.log('🔧 Esquema definido con campos:', Object.keys(User.schema.paths));
  } catch (error) {
    console.log('❌ Error:', error.message);
  }
}

pruebaModelo();