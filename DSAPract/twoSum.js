let arr = [3, 8, 4, 6, 2, 9];
let target = 10;
let map = new Map();

for (let i = 0; i < arr.length; i++) {
  let complement = target - arr[i];

  if (map.has(complement)) {
    //console.log([map.get(complement), i]); // will give index of two element
    console.log([complement, arr[i]]); // it will show element value which sum is equal to target value
  }
  map.set(arr[i], i);
}
