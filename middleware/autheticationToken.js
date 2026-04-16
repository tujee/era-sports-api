const jwt = require('jsonwebtoken');
const secretKey = 'Morajanayciro';

module.exports = (req, res, next) => {
    // 1. Obtenemos el header
    const authHeader = req.headers['authorization'];
    
    // 2. Verificamos si existe el header
    if (!authHeader) return res.status(401).json({ error: 'Token no proporcionado' });

    // 3. Extraemos solo el token (quitando "Bearer ")
    // Split divide el string en un array: ["Bearer", "TOKEN_AQUÍ"]
    const token = authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'Formato de token incorrecto' });

    jwt.verify(token, secretKey, (err, user) => {
        if (err) return res.status(403).json({ error: 'Token inválido' });
        req.user = user;
        next();
    });
};