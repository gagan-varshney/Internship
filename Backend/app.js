const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(cors({
  origin: "https://internship-git-main-gv1678087-gmailcoms-projects.vercel.app",
  credentials: true
}));

app.post("/register", (req, res) => {
  console.log("Register API HIT");
  res.send("Working");
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

module.exports = app;