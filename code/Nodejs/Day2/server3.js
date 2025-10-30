const http = require("http");

const server = http.createServer((req, res) => {
  // header set for html content

  const statusCode = 200;
  res.writeHead(statusCode, { "Content-type": "text/html" });

  //   res.write("<input type='email' placeholder='enter your email'>");
  //   res.write("Welcome To Node JS Server !!");

  for (let i = 0; i <= 500; i++) {
    res.write(
      //   `<div style="height:100px;width:100px;background-color:pink;float:left;margin:10px 10px"></div>`
      `<div style="height:${i}px;width:${i}px;background-color:pink;float:left;margin:10px 10px"></div>`
    );
  }
  res.write("Hello ")
  res.write("Hello ")
  res.write("Hello ")
  res.write("Hello ")

  res.end();
});

//
const PORT = 5000;
const HOST = "127.0.0.1";
server.listen(PORT, HOST, () => {
  console.log(`Server is running on http://${HOST}:${PORT}`);
});
