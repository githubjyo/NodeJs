const http = require('http'); 

const app = http.createServer((req, res) => {
res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end("Server is running <br/> My name is : Jyoti Avhad")
});



// we need to pass port number compulsory to listen server incoming request using app.listen() method

//port number between - 0 65535

app.listen(1000, () => {
  console.log('Server is running at http://localhost:1000');
});