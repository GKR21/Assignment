// Task 4.2: Object Containing an Array of Objects
const classroom = {
  className: "IT2025",
  teacher: "Mr. Perera",
  students: [
    { name: "Kavindu", age: 21 },
    { name: "Nimesha", age: 22 },
    { name: "Dinuka", age: 23 }
  ]
};

console.log("Teacher's name:", classroom.teacher);

const newStudent = { name: "Amara", age: 20 };
classroom.students.push(newStudent);
console.log("Classroom with new student:", classroom);

console.log("--- All Students in Classroom ---");
classroom.students.forEach(student => {
  console.log(student.name);
});

