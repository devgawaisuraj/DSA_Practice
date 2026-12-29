let arr = [12, 67, 89, 25, 12, 89, 90, 67];

let frequncy = {};
let findDup = [];

for (let i = 0; i < arr.length; i++) {
  let num = arr[i];
  if (frequncy[num]) {
    if (frequncy[num] == 1) {
      findDup[findDup.length] = arr[i];
    }

    frequncy[num]++;
  } else {
    frequncy[num] = 1;
  }
}

console.log(findDup);
