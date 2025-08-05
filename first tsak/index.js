const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
  }

  const log = `User Called ${req.url} API at ${new Date().toISOString()}\n`;

  if (!req.url.includes("favicon.ico") && !req.url.includes("ws")) {
    fs.appendFile("logs.txt", log, "utf-8", (err) => {
      if (err) {
        console.log(err);
      }
    });
  }

  if (req.url === "/get-users") {
    const users = [
      { id: 1, name: "Vivek" },
      { id: 2, name: "Viral" },
    ];

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(users));
  }

  if (req.url === "/get-language") {
    const products = [
      { id: 1, lang: "Html" },
      { id: 2, lang: "Css" },
      { id: 3, lang: "Js" },
      { id: 4, lang: "react" },
    ];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(products));
  }

  if (req.url === "/get-insta_id") {
    const insta_id = [
      { id: 1, insta_id: "vivek_003" },
      { id: 2, insta_id: "viral_chapari" },
    ];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(insta_id));
  }
});

server.listen(8000, "localhost", () => {
  console.log("Server is running on port http://localhost:8000");
});
