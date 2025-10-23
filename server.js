// Import required modules
const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const port = 3000;

// Middleware
app.use(express.static(__dirname));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());


// Serve the HTML form
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "myDBuser",
  password: "tsega123",
  database: "myDB"
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("Connected to MySQL database (myDB)");
});

// POST route to insert a product
app.post("/add-product", (req, res) => {

  const {
    product_name,
    product_description,
    product_price,
    product_img,
    product_link,
    product_url
  } = req.body;

  // SQL query to insert all fields into products_table
  const sql = `
    INSERT INTO products_table
    (product_name, product_description, product_price, product_img, product_link, product_url)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  const values = [
    product_name,
    product_description,
    product_price,
    product_img,
    product_link,
    product_url
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("Error inserting data:", err);
      res.status(500).send("Error adding product.");
      return;
    }
    console.log("Product added successfully!");
    res.send("<h2>Product added successfully!</h2><a href='/'>Add Another</a>");
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
