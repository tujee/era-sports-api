const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50,
        trim: true
    },
    price: {
        type: Number,
        required: true
    },
    stock: Number,
    image: String,
    // AGREGAMOS ESTE CAMPO:
    catalog: {
        type: String,
        trim: true
    },
    description: {
        type: String,
        maxlength: 500
    },
    version: {
        type: String,
    },
});

module.exports = mongoose.model('Product', productSchema);