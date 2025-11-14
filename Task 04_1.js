// Task 4.1: Array of Objects
const students = [
  { name: "Kavindu", age: 21, faculty: "Computing" },
  { name: "Nimesha", age: 22, faculty: "Engineering" },
  { name: "Dinuka", age: 23, faculty: "Business" }
];

console.log("--- All Student Names ---");
students.forEach(student => {
  console.log(student.name);
});

const studentsOver21 = students.filter(student => student.age > 21);
console.log("Students older than 21:", studentsOver21);

const facultyNames = students.map(student => student.faculty);
console.log("All faculties:", facultyNames);

