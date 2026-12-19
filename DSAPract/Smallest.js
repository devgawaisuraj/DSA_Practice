let arr = [12, 56, 89, 34, 67, 17];

let smallest = arr[0];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < smallest) {
    smallest = arr[i];
  }
}
console.log(smallest);
