let arr = [3, 6, 15, 9, 8, 1, 3, 6];
let even = 0;
let odd = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 == 0) {
    even++;
  } else {
    odd++;
  }
}
console.log(even);
console.log(odd);
