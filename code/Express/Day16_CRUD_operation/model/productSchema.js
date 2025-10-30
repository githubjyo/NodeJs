const mongoose = require('mongoose')


const productSchema = new mongoose.Schema({
    productName: String,
    productId: {
        type: Number,
        required: true,
        unique:true
    },
    category: String,
    price: Number,
    manufactureDate: String,
    description: String
})

// model create and export it
module.exports = mongoose.model('products', productSchema)


