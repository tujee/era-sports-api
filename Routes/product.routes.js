const express = require('express');
const router = express.Router();
const productController = require('../Controllers/product.controller'); 
const authenticationToken = require('../middleware/autheticationToken');

router.get('/products', productController.getAllProducts);

// router.post('/products',authenticationToken , productController.createProduct);
router.post('/products', productController.createProduct);
router.put('/products/:id',authenticationToken , productController.updateProduct);
router.delete('/products/:id',authenticationToken , productController.deleteProduct);

module.exports = router;