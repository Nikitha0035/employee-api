import express from "express";
import dotenv from "dotenv";

import connectMongo from "./config/mongo.js";
import sequelize from "./config/mysql.js";

import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";

dotenv.config();
const app = express();
app.use(express.json());

connectMongo();

sequelize.authenticate()
  .then(() => {
    console.log("MySQL connected");
    return sequelize.sync();
  })
  .then(() => console.log("MySQL tables synced"))
  .catch(err => console.error("MySQL error:", err));

app.use("/api/auth", authRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/company", companyRoutes);
app.get("/", (req, res) => {
  res.json({ message: "API running" });
});
app.listen(process.env.PORT, () => {
  console.log(`Server started on http://localhost:${process.env.PORT}`);
});
