const http = require("http");
var url = require('url');

const app = http.createServer((req, res) => {

    res.writeHead(200,{'content type':'text/html'})
     const navbar = `
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
        </ul>`
    res.write("<h1>Node JS Routing</h1>")
     const result =url.parse(req.url, true)
     console.log(result)
     if (req.url === "/") {
        response.write("<h1>Home Page</h1>")
        response.write(navbar)

    } else if (req.url === "/about") {
        response.write("<h1>About Page</h1>")
        response.write(navbar)

    } else if (req.url === "/contact") {
        response.write("<h1>Contact Page</h1>")
        response.write(navbar)

    } else {
        response.write("<h1>404 - Page Not Found</h1>")
        response.write("<h2><a href='/'>Go to Home Page</a></h2>")

    }

    res.end()
});

const PORT=3000;
const HOST = "127.0.0.1"
app.listen(PORT, HOST, ()=>{
    console.log(`server is up on http://${HOST}:${PORT}`)
})