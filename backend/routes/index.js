const express= require('express');
const router= express.Router();
const userRoute= require('./user');     //for import user.js file
const productRoute= require('./product');   //for import product.js file
const cartRoute= require('./cart');


router.use('/user', userRoute); //for user.js file
router.use('/userProduct', productRoute);   //for view product.js file (in routes folder) 
router.use('/cart', cartRoute);


module.exports= router; 