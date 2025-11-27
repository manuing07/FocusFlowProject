const User = require('../models/User');
const jwt = require('jsonwebtoken');

//Funcion para registrar nuevos usuarios

const register = async (req, res) => {
    const { username, email, password } = req.body;
    //validar que todos los datos esten presentes
    if(!username || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Todos los campos son requeridos'
        })
    }
    //Verificar si el usuario ya existe
try {
    const existingUser = await User.findOne({ username });
    if(existingUser) {
        return res.status(400).json({
            success: false,
            message: 'El nombre de usuario ya existe'
        });
    }
    
    const existingEmail = await User.findOne({ email });
    if(existingEmail) {
        return res.status(400).json({
            success: false,
            message: 'El email ya está en uso'
        });
    }
    
    // Creacion de nuevo usuario
    
    const newUser = new User ({
        username,
        email,
        password
    })
    // Se guarda el nuevo usuario en la base de datos
    const savedUser = await newUser.save();
    return res.status(201).json ({
        success: true,
        message: 'Usuario registrado exitosamente',
        user: {
            id: savedUser.id,
            username: savedUser.username,
            email: savedUser.email,
            firstName: savedUser.firstName
        }
    })


    
} catch (error) {
    return res.status(500).json({
        success: false,
        message: 'Error al verificar usuario',
        error: error.message
    });
}
}

//Funcion para el login de los usuarios

const login = async (req, res) => {
    const { email, password} = req.body;
    //validar que los datos estén presentes
    if(!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Todos los campos son requeridos'
        })
    }
    //Verificar si el usuario existe
    try {
        const user =  await User.findOne({ email});
        //Si el usuario no existe
        if(!user) {
            return res.status(401).json({
                success: false,
                message: 'Usuario o contraseña incorrectos'
            })
        }
        // Verificar la contraseña
        const isPasswordValid = await user.comparePassword(password);
        if(!isPasswordValid) {
            return res.status(401).json({
                success:false,
                message: 'Usuario o contraseña incorrectos'
            })
        }

        //Generar el token JWT
        const token = jwt.sign(
            {
                userId: user._id,
                username: user.username,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d'} // Expira en 7 días
        )
        return res.status(200).json({
            success: true,
            message: 'Inicio de sesión existoso',
            token: token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                level: user.stats.level,
                streak: user.stats.streak
            }
        })


    } catch (error) {
        return res.status(500).json({
            success:false,
            message: 'Error en el servidor',
            error: error.message
        })
    }
  }

  // exportar las funciones del controlador
  module.exports = {
    register,
    login
  };

  

