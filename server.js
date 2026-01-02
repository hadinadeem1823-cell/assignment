const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const users = [
  { id: 1, name: "Abdul Hadi", age: 16, course: "Backend", Education: "Diploma Electrical Engineering" },
  { id: 2, name: "Muhammad Wasil", age: 16, course: "Backend", Education: "Matric 10th Class" },
  { id: 3, name: "Abdul Ahad", age: 15, course: "Mechanical Engineering", Education: "Ninth 9th Class" },
  { id: 1, name: "Abdul Hadi", age: 16, course: "Backend", Education: "Diploma Electrical Engineering" },
  { id: 2, name: "Muhammad Wasil", age: 16, course: "Backend", Education: "Matric 10th Class" },
  { id: 3, name: "Abdul Ahad", age: 15, course: "Mechanical Engineering", Education: "Ninth 9th Class" }
];

app.get("/api/users", (req, res) => {
  res.status(200).json(users);
});

app.listen(4000, () => {
  console.log("✅ Backend running on http://localhost:4000/api/users");
});
