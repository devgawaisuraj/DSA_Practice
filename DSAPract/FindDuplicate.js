let arr = [23, 45, 78, 90, 12, 23, 90, 90, 90, 78];
let dup = [];
for (let i = 0; i < arr.length; i++) {
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[i] === arr[j] && !dup.includes(arr[i])) {
      //   console.log(arr[i]); either you can use this OR create dup array
      dup.push(arr[i]);
    }
  }
}
console.log(dup);
