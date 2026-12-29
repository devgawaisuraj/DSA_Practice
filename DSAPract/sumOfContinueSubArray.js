// Find the maximum sum of any continuous subarray.
let arr = [-1, 3, 2, -2, 5, -3];
let maxSum = arr[0];
let currentSum = 0;

for (let i = 0; i < arr.length; i++) {
  currentSum += arr[i];
  if (currentSum > maxSum) {
    maxSum = currentSum;
  }

  if (currentSum < 0) {
    currentSum = 0;
  }
}
console.log(maxSum);
