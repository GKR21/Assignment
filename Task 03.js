// Task 3.1: Creating and Accessing Objects
const student = {
  name: "Kavindu",
  age: 21,
  faculty: "Computing",
  subjects: ["Web Development", "Database Systems", "Programming"]
};

console.log("Student Name:", student.name);
console.log("Student Faculty:", student.faculty);

student.year = 2025;
console.log("Student with year:", student);

student.age = 22;
console.log("Student with new age:", student);

console.log("--- Student Subjects ---");
student.subjects.forEach(subject => {
  console.log(subject);
});

