import express from "express";
import bodyParser from "body-parser";
import userRoutes from "./routes/user.routes";

const app = express();

// Middlewares
app.use(bodyParser.json());

// Routes
app.use("/api/users", userRoutes);

// Root endpoint (optional)
app.get("/", (_req, res) => {
  res.send("User API is running 🚀");
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:3000`);
});
