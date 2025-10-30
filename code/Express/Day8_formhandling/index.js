const express = require('express')
const app = express()

var url = require('url')


// static data serve
app.use(express.static('public/'))


// POST method middleware
app.use(express.urlencoded({ extended: true }))



// parse json data
app.use(express.json())


// ******************************************************

// app.set('view engine','ejs')

app.get('/', (req, res) => {
    res.render('home.ejs')
})


// GET method Form handling

app.get('/saveform', (req, res) => {

    var result = url.parse(req.url, true);
    console.log(result.query)
    // res.send('<h2>Form Submitted</h2>')

    //must be wrap in a object
    const obj = { data: result.query }
    res.render('product_data.ejs', obj)
})

// *********************************************************************


// POST method

app.post('/saveform', (req, res) => {

    // used to fetch data of POST method via req.body i.e hidden data
    console.log(req.body)
    // res.send("Form Is Submitted Using POST method ")


    const obj = { data: req.body }
    res.render('product_data.ejs', obj)
})

const PORT = 3003;
const HOST = '127.0.0.1';

app.listen(PORT, HOST, () => {
    console.log(`Server is runnning...... http://${HOST}:${PORT}`)
})