const os = require("os");
const path = require("path");

// console.log(__dirname);
// console.log(__filename);

// console.log(os.platform());
// console.log(os.arch());
// console.log(os.cpus());
// console.log(os.cpus().length);
// console.log("Total RAM:", (os.totalmem() / 1024 ** 3).toFixed(2), "GB");
// console.log("Free RAM:", (os.freemem() / 1024 ** 3).toFixed(2), "GB");
// console.log(os.hostname());
// console.log(os.homedir());
// console.log("Uptime:", (os.uptime() / 60).toFixed(1), "minutes");
// console.log(os.networkInterfaces());
// console.log(os.type());
// console.log(os.release());
// console.log(os.version());

// console.log(path.basename(__filename));
// console.log(path.dirname(__filename));
// console.log(path.extname(__filename));

const fs = require("fs");

const data = fs.readFileSync("name.txt", "utf-8");
console.log(data);

fs.writeFile("name.txt", "Hello Duniya", (err) => {
  if (err) {
    console.log(err);
  }
});

fs.appendFile(
  "name.txt",
  "\nHiii I am Rajan \n also i am in bca at atmiya university",
  "utf8",
  (err) => {
    if (err) {
      console.log("Error:", err);
    } else {
      console.log("Content appended successfully!");
    }
  }
);
