const bcrypt = require('bcrypt');   
const jwt = require('jsonwebtoken');
const secretKey = 'Morajanayciro';
const User = require('../Models/users.model.js');

exports.authenticate = async (email, password) => { 
    try{
        const user = await User.findOne({ email });  
        if (!user) {
        return null;
    }
        const validPassword = await bcrypt.compare(password, user.password);
        if(!validPassword) {
        return null;
    }
        const token = jwt.sign({ id: user._id, email: user.email }, secretKey);
        return token;
} catch (error) {
        throw error;
}};


exports.register = async (email, password) => {
    try {
        const existingUser = await User.findOne({ email }); 
        if (existingUser) {
            return null; // Este null es el que causa tu problema en Postman
        }

        const handlePassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            email,
            password: handlePassword
        });

        await newUser.save();
        
        // CORRECCIÓN: Retorna un objeto plano de JS (sin métodos de Mongoose)
        return newUser.toObject(); 
    } catch (error) {
        throw error;
    }
};
