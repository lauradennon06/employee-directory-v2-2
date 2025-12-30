import express from "express";
const router = express.Router();

export default router;

import employees, {
  getEmployeeById,
  addEmployee,
  getRandomEmployee,
} from "./db/employees.js";

router.get("/", (req, res) => {
  res.send(employees);
});

router.post("/", (req, res) => {
  if (!req.body) return res.sendStatus(400).send("Request body is missing");

  const { name } = req.body;
  if (!name) return res.status(400).send("Employee name is required");

  const employee = addEmployee(name);
  res.status(201).send(employee);
});

router.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const employee = getEmployeeById(id);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});
