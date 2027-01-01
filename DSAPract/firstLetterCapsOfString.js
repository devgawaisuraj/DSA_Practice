let str = "suraj samadhan gawai";
let result = str.split(" "); // ['suraj','samadhan','gawai']

function letterCaps(str) {
  str = str.split("");
  str[0] = str[0].toUpperCase();
  str = str.join("");
  return str;
}

for (let i = 0; i < result.length; i++) {
  result[i] = letterCaps(result[i]);
}
result = result.join(" ");
console.log(result);
