const express = require("express");
const app = express();

app.use(express.json());

let students = [];

app.get("/", (req, res) => {
  res.send("Student Management API Running");
});

app.get("/students", (req, res) => {
  res.json(students);
});

app.post("/students", (req, res) => {
  const student = req.body;
  students.push(student);
  res.json({ message: "Student added", student });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
