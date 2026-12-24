function CheckAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    console.log("not anagram");
    return;
  }

  let frequency = {};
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
    if (!frequency[char]) {
      console.log("Not anagram");
    } else {
      frequency[char]--;
    }
  }

  console.log("anagram");
}

CheckAnagram("silent", "lislten");
