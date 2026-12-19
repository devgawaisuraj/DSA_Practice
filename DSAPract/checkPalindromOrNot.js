let str = "nitinp";
let rev = "";

for (let i = str.length - 1; i >= 0; i--) {
  rev += str[i];
}
if (str === rev) {
  console.log("Palidrom");
} else {
  console.log("Not Palidrom");
}
