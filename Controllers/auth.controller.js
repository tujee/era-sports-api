const authService = require('../Services/auth.services.js');

exports.login = async (req, res) => {
    try {
    const { email, password } = req.body;
    const token = await authService.authenticate(email, password);
    if (token) {
        res.status(200).json({ token });
    } else {
        res.status(401).json({ error: 'Error de Autenticacion' });
    }
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
};

exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await authService.register(email, password);

        // CORRECCIÓN: Si el usuario ya existe, el service devuelve null
        if (!user) {
            return res.status(400).json({ error: 'El usuario ya existe' });
        }

        // Si todo sale bien, enviamos el usuario creado
        res.status(201).json(user); 
    } catch (error) {
    console.error("DETALLE DEL ERROR:", error); // Esto te dirá la línea exacta en la consola
    res.status(500).json({error: error.message}); 
}
};
