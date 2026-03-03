const fs = require("fs");

function afterReadFile(err,contents){
  console.log(contents);
}

fs.readfile ("a.txt","utf-8",afterReadFile);
