// file-system.js
const fs = require("fs");

// create welcome.txt
fs.writeFileSync("welcome.txt", "Hello Node");

// read and print file content
const data = fs.readFileSync("welcome.txt", "utf-8");
console.log(data);
