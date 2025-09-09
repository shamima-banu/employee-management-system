const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",          
  database: "employee_management",
});

db.connect((err) => {
  if (err) {
    console.error("DB connection error:", err);
    return;
  }
  console.log("✅ Connected to MySQL database");
});

// GET all employees
app.get("/api/employees", (req, res) => {
  db.query("SELECT * FROM employees", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// GET single employee by ID
app.get("/api/employees/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM employees WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) return res.status(404).send({ error: "Employee not found" });
    res.json(results[0]);
  });
});

// POST add employee (manual employee_id)
app.post("/api/employees", (req, res) => {
  const { employee_id, name, department, designation, project, type, status, photo_url } = req.body;

  if (!employee_id || !name) {
    return res.status(400).send({ error: "Employee ID and Name are required" });
  }

  const query = `
    INSERT INTO employees 
    (employee_id, name, department, designation, project, type, status, photo_url) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(
    query,
    [employee_id, name, department, designation, project, type, status, photo_url || ""],
    (err, results) => {
      if (err) {
        console.error("Error inserting employee:", err);
        return res.status(500).send({ error: "Failed to add employee" });
      }
      res.status(201).send({ message: "Employee added successfully", id: results.insertId });
    }
  );
});

// PUT update employee (manual employee_id)
app.put("/api/employees/:id", (req, res) => {
  const { id } = req.params;
  const { employee_id, name, department, designation, project, type, status, photo_url } = req.body;

  if (!employee_id || !name) {
    return res.status(400).send({ error: "Employee ID and Name are required" });
  }

  const query = `
    UPDATE employees 
    SET employee_id=?, name=?, department=?, designation=?, project=?, type=?, status=?, photo_url=? 
    WHERE id=?`;

  db.query(
    query,
    [employee_id, name, department, designation, project, type, status, photo_url || "", id],
    (err, results) => {
      if (err) return res.status(500).send({ error: "Failed to update employee" });
      res.json({ message: "Employee updated successfully" });
    }
  );
});

// DELETE employee
app.delete("/api/employees/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM employees WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).send({ error: "Failed to delete employee" });
    res.json({ message: "Employee deleted successfully" });
  });
});

// Start server
app.listen(port, () => console.log(`🚀 Backend running at http://localhost:${port}`));
