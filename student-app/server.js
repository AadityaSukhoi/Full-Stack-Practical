const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

app.set("view engine", "ejs");

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Student = require("./models/Student");

const studentRoutes = require("./routes/students");
app.use("/api/students", studentRoutes);

app.get("/", async (req, res) => {
  const students = await Student.find();
  res.render("index", { students });
});

app.post("/students", async (req, res) => {
  try {
    await Student.create(req.body);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.send("Error adding student");
  }
});

app.get("/students/:id/edit", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.render("edit", { student });
});

app.put("/students/:id", async (req, res) => {
  try {
    await Student.findByIdAndUpdate(req.params.id, req.body);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.send("Error updating student");
  }
});

app.delete("/students/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.send("Error deleting student");
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});