const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Importar rutas
const productRoutes = require('./Routes/product.routes.js');
const authRoutes = require('./Routes/auth.routes.js');

// Esta es la URL de tu MongoDB Compass local
// 'mi_tienda' será el nombre de la base de datos que se creará automáticamente
const mongoURI = 'mongodb://127.0.0.1:27017/mi_tienda';

mongoose.connect(mongoURI)
    .then(() => console.log("✅ ¡Conectado a MongoDB Local exitosamente!"))
    .catch((err) => console.error("❌ Error al conectar a MongoDB:", err));

// Usar las rutas
app.use('/api', productRoutes);
app.use('/api/auth', authRoutes);

// Ruta de prueba
app.get('/api/test', (req, res) => {
    res.json({ mensaje: "Conexión exitosa desde el Backend" });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});