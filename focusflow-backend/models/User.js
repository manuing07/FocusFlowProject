const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Definir el esquema del Usuario
const userSchema = new mongoose.Schema({
  // Aquí iremos agregando los campos paso a paso
  //Informacion basica del usuario
  username: {
    type: String,
    required: [true, 'El nombre de usuario es requerido'],
    unique: true,
    minlength: [5, ' El nombre de usuario debe tener al menos 5 caracteres'],
    maxlength: [20, 'El nombre de usuario no puede exceder los 20 caracteres'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'El correo electrónico es requerido'],
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
        validator: function(email) {
            return /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email);
        },  
        message: 'Formato de correo electrónico inválido'
    }
  },
  password: {
    type: String,
    required: [true, 'La contraseña es requerida'],
    minlength: [8, 'La contraseña debe tener al menos 8 caracteres'],
    validate: {
        validator: function(password) {
            let tieneMayuscula = /[A-Z]/.test(password);
            let tieneEspecial = /[!@#$%^&*]/.test(password);
            return tieneMayuscula && tieneEspecial;
        },
        message: 'La contraseña debe contener al menos una mayúscula y un caracter especial'
    }
  },
  profile: {
    firstName: {
        type: String,
        trim: true,
        maxlength: [50, 'El nombre no puede exceder los 50 caracteres']
    },
    lastName: {
        type: String,
        trim: true,
        maxlength: [50, 'El apellido no puede exceder los 50 caracteres']
    },
    avatar: {
        type: String,
        default: null // URL del avatar
    },
  },
  stats: {
        totalTasks: {
            type: Number,
            default: 0
        },
        completedTasks: {
            type: Number,
            default: 0
        },
        totalPoints: {
            type: Number,
            default: 0
        },
        level: {
            type: String,
            default: 'Principiante' //Nivel del usuario.
        },
        streak: {
            type: Number,
            default: 0 // Racha de tareas completadas
        },
        lastActive: {
            type: Date,
            default: Date.now // Fecha de la ultima actividad
        }
    }
}, { // Cierra el objeto de los campos.
    timestamps: true // Agrega createdAt y updatedAt
});

//Midleware para encriptar la contraseña antes de guardar el usuario
userSchema.pre('save', async function(next) {
    //Solo encriptar si la contraseña ha sido modificada o es nueva
    if(!this.isModified('password')) return next();

    try {
        //Encriptar la contraseña
        const saltRounds = 12;
        this.password = await bcrypt.hash(this.password, saltRounds);
        next();
    }catch (error) {
        next(error);
    }
})

// Metodo para comparar la contraseña ingresada con la almacenada
userSchema.methods.comparePassword = async function (candidatePassword) {
    try {
        return await bcrypt.compare(candidatePassword, this.password);
    } catch (error) {
        throw error;
    }
}
// Exportar el modelo
module.exports = mongoose.model('User', userSchema);