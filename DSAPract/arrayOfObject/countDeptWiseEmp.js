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

let result = departments.map((dept) => ({
  department: dept.department,
  count: dept.employees.length,
}));
console.log(result);
