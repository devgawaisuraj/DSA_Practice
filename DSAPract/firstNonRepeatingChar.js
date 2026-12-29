// Find the first non-repeating character in a string.
function firstNonRepeating(str1) {
  let frequency = {};
  for (let i = 0; i < str1.length; i++) {
    let char = str1[i];
    if (frequency[char]) {
      frequency[char]++;
    } else {
      frequency[char] = 1;
    }
  }
  for (let i = 0; i < str1.length; i++) {
    let char = str1[i];
    if (frequency[char] == 1) {
      console.log(char);
      return;
    }
  }
  console.log("No no repeating charater found");
}
firstNonRepeating("kkppsllmmt");
