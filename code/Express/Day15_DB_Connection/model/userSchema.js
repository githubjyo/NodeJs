const mongoose = require('mongoose')

//Schema- structure of document
const userSchema = new mongoose.Schema({
    fullname:String,
    email: String,
    password: String
})

// create a model and export it

module.exports = mongoose.model("users", userSchema)
