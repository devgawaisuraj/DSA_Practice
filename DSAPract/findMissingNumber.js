let arr = [1, 2, 3, 5, 6]; // 1....n

let n = arr.length + 1;
let expSum = (n * (n + 1)) / 2;

let actSum = 0;

for (let i = 0; i < arr.length; i++) {
  actSum += arr[i];
}
let missing = expSum - actSum;
console.log(missing);
