import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const db = new pg.Pool({
  host: process.env.PG_HOST,
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
  port: process.env.PG_PORT,
});
db.connect()
  .then(() => console.log("Connected to DB!"))
  .catch((err) => {
    console.log("Error connecting to DB!", err);
    process.exit(1);
  });

db.on("error", (err) => {
  console.error("Database error!", err);
  process.exit(1);
});

export const query = (text, params) => db.query(text, params);
