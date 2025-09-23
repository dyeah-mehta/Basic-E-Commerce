const express= require('express');
const router= express.Router();
const { product, addProduct, oneProduct, updateProduct, deleteProduct} = require('../controllers/product.controller');


//task 1 -> see all product
router.get('/all-products', product);

//task 2 -> add product
router.post('/add-product', addProduct)

//task 3 -> view one product
router.get('/product/:id', oneProduct);

//task 4 -> update product
router.put('/update/:id', updateProduct);

//task 5 -> delete product
router.delete('/delete/:id', deleteProduct);
 
module.exports= router;