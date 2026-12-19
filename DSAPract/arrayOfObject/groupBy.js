const employees = [
  { name: "Rahul", department: "IT", salary: 100000 },
  { name: "Priya", department: "HR", salary: 50000 },
  { name: "Amit", department: "IT", salary: 850000 },
  { name: "Sneha", department: "HR", salary: 74000 },
  { name: "Vijay", department: "Finance", salary: 65000 },
];

//
let result = {};

for (let i = 0; i < employees.length; i++) {
  let dept = employees[i].department;
  let nm = employees[i].name;

  if (!result[dept]) {
    result[dept] = [];
  }
  result[dept].push(nm);
}
console.log(result);

//Best approach for interview

// let result = employees.reduce((acc, emp) => {
//   let dept = emp.department;

//   if (!acc[dept]) {
//     acc[dept] = [];
//   }
//   acc[dept].push(emp.name);
//   return acc;
// }, {});
// console.log(result);
