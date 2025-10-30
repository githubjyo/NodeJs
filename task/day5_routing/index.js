const express = require('express')
const app = express()

const menu = `
    <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
    </ul>`

app.get('/', (req, res) => {
    res.send(`
        <h1>Express JS Routing</h1>
        <h1>Home Page</h1>
        ${menu}
    `)
})

app.get('/about', (req, res) => {
    res.send(`
        <h1>Node JS Routing</h1>
        <h1>About Page</h1>
        ${menu}
    `)
})

app.get('/contact', (req, res) => {
    res.send(`
        <h1>Node JS Routing</h1>
        <h1>Contact Page</h1>
        ${menu}
    `)
})

app.use((req, res) => {
    res.status(404).send(`
        <h1>404 - Page Not Found</h1>
        <h2><a href="/">Go to Home Page</a></h2>
    `)
})

const PORT = 3001
app.listen(PORT, () => {
    console.log(`Server is running on.. http://localhost:${PORT}`)
})