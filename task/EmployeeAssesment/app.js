const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3001;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public"))); // for css/js

// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// In-memory employee array
let employees = [];

// GET: Render form
app.get("/", (req, res) => {
  res.render("index");
});

// POST: Add employee
app.post("/add-employee", (req, res) => {
  const { name, age, department, designation, salary, location } = req.body;

  // push into array
  employees.push({
    name,
    age,
    department,
    designation,
    salary,
    location,
  });

  // redirect to employees page
  res.redirect("/employees");
});

// GET: Display employees
app.get("/employees", (req, res) => {
  res.render("employees", { employees });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
