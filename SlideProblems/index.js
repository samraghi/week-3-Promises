const fs = require ("fs");

const contents = fs.readFileSync("a.txt", "utf-8");
console.log(contents);

const contacts2 = fs.readFileSync("b.txt", "utf-8");
console.log(contacts2)
