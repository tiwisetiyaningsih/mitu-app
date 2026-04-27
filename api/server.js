const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// API test
app.get("/", (req, res) => {
  res.send("Backend jalan 🚀");
});

// contoh API
app.get("/api/data", (req, res) => {
  res.json({ message: "Hello dari backend!" });
});

setTimeout(() => {
  setStep(3);
}, 1600);


app.listen(3000, () => {
  console.log("Server running di http://localhost:3000");
});
