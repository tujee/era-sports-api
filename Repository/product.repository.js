const Product = require('../Models/product.model.js');

exports.getAllProducts = async (name) => {
    if (!name || name.trim() === '') {
        return await Product.find();
    }
    return await Product.find(
        {
            $or: [
                { name: { $regex: '.*' + name + '.*', $options: 'i' } },
                { description: { $regex: '.*' + name + '.*', $options: 'i' } }
            ]
        }
    );
};

exports.createProduct = async (Data) => {
    const product = new Product(Data);
    return await product.save();
};

exports.updateProduct = async (id, Data) => {
    try {
        // 1. Limpieza de datos: Extraemos _id y __v para que MongoDB no 
        // intente sobreescribirlos (esto suele causar que la actualización falle)
        const { _id, __v, ...cleanData } = Data;

        // 2. Usamos $set para actualizar solo los campos presentes en cleanData
        // { new: true } devuelve el objeto ya modificado
        // { runValidators: true } asegura que se respeten las reglas del Schema (minlength, etc.)
        const updatedProduct = await Product.findByIdAndUpdate(
            id, 
            { $set: cleanData }, 
            { new: true, runValidators: true }
        );

        return updatedProduct;
    } catch (error) {
        // Lanzamos el error para que el controlador lo capture
        throw error;
    }
};

exports.deleteProduct = async (id) => {
    return await Product.findByIdAndDelete(id);
};