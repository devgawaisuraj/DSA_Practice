let arr = [112, 56, 891, 34, 67, 17];

let largest = arr[0];
let secLargest = null;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > largest) {
    secLargest = largest;
    largest = arr[i];
  } else if (arr[i] < largest && (secLargest === null || arr[i] > secLargest)) {
    secLargest = arr[i];
  }
}
console.log(largest);
console.log(secLargest);
