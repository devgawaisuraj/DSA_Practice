let str = "surajrajshuhas";
let frequency = {};

for (let i = 0; i < str.length; i++) {
  if (str[i] == " ") {
    // used for ignoring spaces in the string
    continue;
  }
  let char = str[i];
  if (frequency[char]) {
    frequency[char]++;
  } else {
    frequency[char] = 1;
  }
}
console.log(frequency);
