const express=require('express')
const app= express()

const HOST ='127.0.0.1'
const PORT = 3001

//middleware
app.use(express.static('public/'))

app.use(express.urlencoded({extended:true}))

//json data parse
app.use(express.json())

//ejs

//app.set('view engine','ejs)

var url = require('url')

//import db connection

const conn = require('./config/db')

//import model
const products =require('./model/productSchema')

// Read Operation
app.get('/productdata', async (req, res) => {

    // res.send("Product Data Page")

    try {
        const result = await products.find()
        console.log(result)
        // res.send(result)



        // data travesing
        const obj = { data: result }
        res.render("productdata.ejs", obj)



    } catch (err) {
        console.log(err)
        res.status(500).send("Internal Server Error")

    }

})

//pst operation
app.post('/register', async (req, res) => {

    // CRUD - Create 

    try {
        const result = new products(req.body)
        await result.save()

        console.log("Data Inserted Successfully")
        // res.status(201).send("Data Inserted SUccessfully")

        res.redirect('/productdata')


    } catch (err) {

        console.log('Faild To Insert ', err)
        res.status(500).send("Data Faild To Insert")

    }


})
app.listen(PORT, HOST,()=>{
    console.log(`server is up on http://${HOST}:${PORT}`)
})