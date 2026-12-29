let str1 = "listen";
let str2 = "silent";
let frequency = {};

function CheckAnagram() {
  if (str1.length !== str2.length) {
    console.log("Not Anagram");
    return;
  }

  for (let i = 0; i < str1.length; i++) {
    let char = str1[i];
    if (frequency[char]) {
      frequency[char]++;
    } else {
      frequency[char] = 1;
    }
  }
  for (let i = 0; i < str2.length; i++) {
    let char = str2[i];
    if (!frequency[char] == 1) {
      console.log("Not Anagram");
    }
  }
  console.log("Anagram");
}
CheckAnagram(str1, str2);
