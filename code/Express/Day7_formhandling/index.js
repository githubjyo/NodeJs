const express = require('express')
const app = express()


//to serve static files
app.use(express.static('public/'));

var url = require('url')



app.get('/', (req, res) => {
    // res.send("Server UP")
    res.render('home.ejs');
})


// get form-handling

app.get('/saveform', (req, res) => {

    var urldata = url.parse(req.url, true)
    // console.log(urldata)
    console.log(urldata.query)
    // res.send(urldata.query)

    // traversing to ejs
    // must be passed in obj as a enevelope
    const obj = { data: urldata.query }
    res.render('userdata.ejs', obj)

})

// http:- NP
// //127.0.0.1: - host
// 3000 - port
// 
// /saveform- pathname
// ?
// userName=Pratik+SabaleSf
// &userEmail=pratik23sabale%40gmail.com
// &userPass=ssdsa



const PORT = 3000;
const HOST = '127.0.0.1'

app.listen(PORT, HOST, () => {
    console.log(`Server is running on http://${HOST}:${PORT}`)
})