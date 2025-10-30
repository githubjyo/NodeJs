const http = require("http");
const server = http.createServer((req, res) => {
  // header set to defined content- text / html
  // i.e set header to write html code

  res.writeHead(200, { "content-type": "text/html" });

  //   res.write("<h1>Before Node JS Server Running.....🎉</h1>");

  // *************************************************************

  //   normal JS code

  //   for (let i = 0; i < 100; i++) {
  //     res.write(" I = " + i+ "<br>");
  //   }

  // *************************************************************

  for (let i = 0; i <= 500; i++) {
    res.write(`<input type="text" placeholder='enter Your name' />`);
  }

  // *************************************************************

  res.end();
});

// must to pass
const PORT = 3000;
const HOST = "127.0.0.1";

server.listen(PORT, HOST, () => {
  console.log(`Server Is Up on http://${HOST}:${PORT}`);
});
