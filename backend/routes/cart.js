const express= require('express');
const router= express.Router();
const { cart, addCart, updateCart, payment, updateQuantity } = require('../controllers/cart.controller');


//route to get cart
router.get('/userCart', cart);

router.post('/add', addCart);


router.put('/update', updateCart);
router.put("/update/quantity", updateQuantity);

router.post('/payment', payment);

module.exports= router;