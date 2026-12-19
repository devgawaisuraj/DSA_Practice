let str = "Hello World";
let vowel = 0;
let consonent = 0;

for (let i = 0; i < str.length; i++) {
  let ch = str[i].toLowerCase();

  if (ch >= "a" && ch <= "z") {
    if (ch == "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
      vowel++;
    } else {
      consonent++;
    }
  }
}
console.log("Vowels :", vowel);
console.log("Consonent :", consonent);
