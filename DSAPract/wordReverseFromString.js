let str = "mera bharat mahan";

let result = str.split(" "); // it will convert the string of array, ["mera", "bharat", "mahan"]

function revString(str) {
  let rev = "";
  for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
  }
  return rev;
}

for (let i = 0; i < result.length; i++) {
  result[i] = revString(result[i]);
}

result = result.join(" "); // it will covert array to string
console.log(result);
