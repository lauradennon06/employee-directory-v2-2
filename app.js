import express from "express";
const app = express();
export default app;

import employeesRouter from "/api/employees.js";

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Employees!");
});

app.use("/api/employees", employeesRouter);

app.use((req, res, next) => {
  res.status(500).send("Sorry, something went wrong!");
});
