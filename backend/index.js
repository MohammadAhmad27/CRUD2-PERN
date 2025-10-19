import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import employeeRoute from "./routes/employee.js";

dotenv.config();
const app = express();
const port = process.env.PORT;

const corsOptions = {
  origin: "*",
};

app.use(cors(corsOptions));
app.use(bodyParser.json());

app.use("/api/employee", employeeRoute);

app.use(function (req, res) {
  res.status(404).json({ error: "Not Found!" });
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server error!";
  return res.status(statusCode).json({
    status: statusCode,
    message: message,
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}!`);
});
