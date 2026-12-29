//Flatten a deeply nested array without using flat(Infinity).
let arr = [1, [10, 12], 2, 3, [4, 5, [6, 7, 8]]];
let result = [];
function flatArr(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      flatArr(arr[i]);
    } else {
      result[result.length] = arr[i];
    }
  }
  return result;
}
console.log(flatArr(arr));
