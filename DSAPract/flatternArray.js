let arr = [61, 12, [31, 14], [35, [56, 77]], 81];

function flatternArray(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      let flattend = flatternArray(arr[i]);
      for (let j = 0; j < flattend.length; j++) {
        result[result.length] = flattend[j];
      }
    } else {
      result[result.length] = arr[i];
    }
  }
  return result;
}
console.log(flatternArray(arr));
