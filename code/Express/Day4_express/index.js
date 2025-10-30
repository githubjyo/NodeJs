const express = require('express')
const app = express()

const menu = `

<ul>

    <li><a href='/'>Home</a> </li>
    <li><a href='/about'>About</a> </li>
    <li><a href='/contact'>Contact</a> </li>
    <li><a href='/services'>Services</a> </li>

</ul>

`

// routing
app.get('/', (req, res) => {
    // res.send(`<input type=''>`)
    res.send(menu + "<h1>Express JS Server Routing</h1>")
})

app.get('/about', (req, res) => {

    const obj = {
        id: 1,
        name: 'Jyoti',
        skill: 'React JS'
    }

    res.send(obj)
    // res.send(menu + "<h1>About Us Page 1</h1>")
})

app.get('/contact', (req, res) => {
    res.send(menu + "<h1>Contact Us Page</h1>")
})

// fallback routing
app.use((req, res) => {
    res.send("<h1>Page Not Found</h1>")
})

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running http://127.0.0.1:${PORT}`)
})


