let arr = [4, 0, 1, 3, 0, 5, 0, 4, 0];

let zeros = [];
let nonZeros = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] == 0) {
    zeros[zeros.length] = arr[i];
    // arr.push(zeros)
  } else {
    nonZeros[nonZeros.length] = arr[i];
    // nonZeros.push(arr[i]);
  }
}
console.log(zeros);
console.log(nonZeros);
