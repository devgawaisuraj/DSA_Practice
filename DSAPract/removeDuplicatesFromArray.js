let arr = [5, 2, 7, 9, 4, 2, 5, 9, 12];
let map = new Map();
let removeDup = [];

for (let i = 0; i < arr.length; i++) {
  if (!map.has(arr[i])) {
    map.set(arr[i], true);
    removeDup[removeDup.length] = arr[i];
  }
}
console.log(removeDup);
