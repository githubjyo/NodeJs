const express =require('express');
const app =express()


//middleware

//statis files serve
app.use(express.static('public/'))

//post method data
app.use(express.urlencoded({extended:true}))

// url
var url = require('url')

//import connection
const connection = require('./config/connection')

const user = require('./model/userSchema')


app.get('/',(req,res)=>{
    //res.send("Welcome to Express Server")
    res.render('registration.ejs')
})
// post method data handling
app.post('/saveform', async(req,res)=>{
    const result = new user(req.body)
    const data = await result.save()
    res.send(data)

})

const PORT= 3000;
const HOST ='127.0.0.1'

app.listen(PORT, HOST,()=>{
    console.log(`server is up on http://${HOST}:${PORT}`)
})