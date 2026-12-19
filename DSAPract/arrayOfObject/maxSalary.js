const departments = [
  {
    department: "IT",
    employees: [
      { id: 1, name: "Rahul", salary: 100000 },
      { id: 2, name: "Amit", salary: 850000 },
    ],
  },
  {
    department: "HR",
    employees: [
      { id: 3, name: "Priya", salary: 50000 },
      { id: 4, name: "Sneha", salary: 174000 },
    ],
  },
  {
    department: "Finance",
    employees: [{ id: 5, name: "Vijay", salary: 65000 }],
  },
];
let highSal = {
  name: "",
  salary: 0,
};
let result = [];
departments.map((dept) => {
  dept.employees.map((emp) => {
    if (emp.salary > highSal.salary) {
      result.push(
        (highSal = {
          name: emp.name,
          salary: emp.salary,
        }),
      );
    }
  });
});
console.log(highSal);
