//Remove duplicates from an array of objects by ID.

let arr = [
  { id: 1, name: "Suraj" },
  { id: 2, name: "Rahul" },
  { id: 1, name: "Suraj" },
  { id: 3, name: "Amit" },
  { id: 2, name: "Rahul" },
];

let result = arr.filter(
  (obj, index) => index === arr.findIndex((item) => item.id === obj.id),
);
console.log(result);
