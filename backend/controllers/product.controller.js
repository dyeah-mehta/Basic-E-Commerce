const bcrypt= require('bcrypt');
const jwt= require('jsonwebtoken');
const {Product}= require('../model/Product');
const {User} = require('../model/User');

const product= async(req, res) => {
    try {
        const products = await Product.find({});
        
        return res.status(200).json({
            message: "ALL PRODUCTS",
            products: products
        })

    } catch (error){
        console.log(error);
        res.status(400).json({
            message: "internal server error"
        })
    }
}

const addProduct= async(req, res) => {
    try {
        let {name, image, brand, stock, price, description} = req.body;
        let {token} = req.headers;
        let decodedToken= jwt.verify(token, "supersecret");
        let user= await User.findOne({email: decodedToken.email});
        const product= await Product.create({
            name,
            price, 
            image,
            description,
            stock,
            brand,
            user: user._id

        })
        return res.status(200).json({
            message: "PRODUCT ADDED SUCCESSFULLY",
            product: product
        })

    } catch(error) {
        console.log(error);
        res.status(400).json({
            message: "internal server error"
        })
    }
}

const oneProduct= async(req, res) => {
    try{
        let {id}= req.params;
        if(!id) {
            return res.status(400).json({
                message: "id not found"
            })
        }
        let {token} = req.headers;
        const decodedToken= jwt.verify(token, "supersecret");
        const user= await User.findOne({email: decodedToken.email});
        if(user) {
            const product= await Product.findById(id);

            if(!product) {
                res.status(400).json({
                    message: "product not found"
                })
            }
            return res.status(200).json({
                message: "PRODUCT FOUND SUCCESSFULLY",
                product: product
            })
        }

    } catch(error) {
        console.log(error);
        res.status(400).json({
            message: "internal server error"
        })
    }
}

const updateProduct= async(req, res) => {
    try {

        let {id}= req.params;
        let {name, price, image, description, stock, brand} = req.body;
        let {token} = req.headers;

        let decodedToken= jwt.verify(token, "supersecret");
        let user= await User.findOne({email: decodedToken.email});

        if(user) {
            const productUpdated= await Product.findByIdAndUpdate(id, {
                name, 
                price, 
                image, 
                description, 
                stock, 
                brand
            }, { new: true, runValidators: true }
        );

            return res.status(200).json({
                message: "PRODUCT UPDATED SUCCESSFULLY",
               productUpdated
            })
        }

    } catch(error){
        console.log(error);
        res.status(400).json({
            message: "internal server error"
        })
    }
}

const deleteProduct= async(req, res) => {
    try {
        let {id} = req.params;
        let {token}= req.headers; 
        let decodedToken= jwt.verify(token, "supersecret");
        let user= await User.findOne({email: decodedToken.email});

        if(user) {
          await Product.findByIdAndDelete(id);

            res.status(200).json({
                message: "PRODUCT DELETED SUCCESSFULLY"
            })
        }

    } catch(error) {
        console.log(error);
        res.status(400).json({
            message: "internal server error"
        })
    }
}

module.exports = {product, addProduct, oneProduct, updateProduct, deleteProduct};