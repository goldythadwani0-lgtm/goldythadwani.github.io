const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

/* Middleware */
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

/* MySQL Connection */
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root@123456789",
  database: "portfolio"
});

db.connect(err => {
  if (err) {
    console.log("MySQL connection error:", err);
  } else {
    console.log("MySQL Connected Successfully");
  }
});

/* Default route */
app.get("/", (req, res) => {
  res.send("Portfolio Backend Running");
});

/* Save Contact Message */
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  db.query(
    "INSERT INTO contacts (name,email,message) VALUES (?,?,?)",
    [name, email, message],
    (err) => {
      if (err) {
        console.log(err);
        res.send("Database error");
      } else {
        res.send("Message Saved Successfully");
      }
    }
  );
});

/* Fetch Projects */
app.get("/projects", (req, res) => {
  db.query("SELECT * FROM projects", (err, result) => {
    if (err) {
      console.log("Project fetch error:", err);
      res.send("Database error");
    } else {
      console.log("Projects fetched:", result);
      res.json(result);
    }
  });
});

/* Fetch Contact Messages (Admin Panel) */
app.get("/messages", (req, res) => {
  db.query("SELECT * FROM contacts", (err, result) => {
    if (err) {
      console.log("Message fetch error:", err);
      res.send("Database error");
    } else {
      res.json(result);
    }
  });
});

/* Start Server */
app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});