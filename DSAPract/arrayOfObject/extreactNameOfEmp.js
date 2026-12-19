const departments = [
  {
    department: "IT",
    employees: [
      { name: "Rahul", salary: 100000 },
      { name: "Amit", salary: 850000 },
    ],
  },
];
let result = [];

departments.map((dept) => {
  dept.employees.map((emp) => {
    result.push(emp.name);
  });
});
console.log(result);
