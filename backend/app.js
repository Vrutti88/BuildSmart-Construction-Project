const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const materialRoutes = require("./routes/materialRoutes");
const documentRoutes = require("./routes/documentRoutes");
const approvalRoutes = require("./routes/approvalRoutes");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

  res.json({
    message: "BuildSmart Backend Running"
  });

});

app.use("/api/auth", authRoutes);

app.use("/api/projects", projectRoutes);

app.use("/api/tasks", taskRoutes);

app.use("/api/materials", materialRoutes);

app.use("/api/documents", documentRoutes);

app.use("/api/approvals", approvalRoutes);

module.exports = app;