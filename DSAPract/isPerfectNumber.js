let num = 28;
let sum = 0;

for (let i = 1; i < num; i++) {
  if (num % i === 0) {
    sum += i;
  }
}
if (num === sum) {
  console.log("number is perfect");
} else {
  console.log("number is not perfect");
}
