const express = require("express");
const jobRoutes = require("./routes/jobRoutes");
const app = express();
app.use(express.json());
app.use("/api/jobs", jobRoutes);
const PORT = 5000;

app.get("/", (req, res) => {
  res.send("AI Career Platform API is running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});