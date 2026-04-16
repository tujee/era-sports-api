const productRepository = require ('../Repository/product.repository');

exports.getAllProducts = async (req, res) => {
        try {
                const name = req.query.name;
                const products = await productRepository.getAllProducts(name);
                res.status(200).json(products);
        } catch (error) {
                res.status(500).json({message: 'Error imprevisto' + error });
        } 
};

exports.createProduct = async (req, res) => {
        try {
                console.log('Body recibido:', req.body);
                const product = await productRepository.createProduct(req.body);
                console.log('Producto guardado:', product);
                res.status(201).json(product);
        } catch (error) {
                console.error('Error al crear producto:', error);
                res.status(500).json({message: 'Error imprevisto: ' + error.message });
        } 
};

exports.updateProduct = async (req, res) => {
        try {
                const productId = req.params.id;
                const product = await productRepository.updateProduct(productId, req.body);
                res.status(200).json(product);
        } catch (error) {
                res.status(500).json({message: 'Error imprevisto' + error });
        } 
};

exports.deleteProduct = async (req, res) => {
        try {
                const productId = req.params.id;        
                const product = await productRepository.deleteProduct(productId);
                res.status(204).json(mensage='Producto elminado');
        } catch (error) {
                res.status(500).json({message: 'Error imprevisto' + error });
        } 
};
