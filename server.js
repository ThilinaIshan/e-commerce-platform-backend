const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const userRoutes = require("./src/routes/userRoutes");

const app = express();
app.use(express.json());
app.use(cors());  

dotenv.config();

const PORT = process.env.PORT || 5000;

// connect to MongoDB
connectDB(); 

app.get("/", (req, res) => {
  res.send("WELCOME TO THE RABBIT API");
});

// API Routes 
app.use("/api/users", userRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
