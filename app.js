const mysql = require("mysql2");
 const express = require("express");

const connection = mysql.createConnection({
    host: "localhost",
    user: "myDBuser",
    password: "tsega123",
    database: "myDB"
});

connection.connect((err) => {
    if (err) {
        console.error("Error connecting to DB: " + err.stack);
        return;
    }
    console.log("Connected to DB");
});

 const app = express();

app.get('/create-table', (req, res) => {

 // Products Table
    let users_table = `
        CREATE TABLE IF NOT EXISTS users_table (
            user_id INT AUTO_INCREMENT,
            user_name VARCHAR(255) NOT NULL,
            user_password VARCHAR(255) UNIQUE,

            PRIMARY KEY (user_id)
        )
    `;


    // Products Table
   let products_table = `
CREATE TABLE IF NOT EXISTS products_table (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(255) NOT NULL,
    product_description TEXT,
    product_price DECIMAL(10,2),
    product_img VARCHAR(255),
    product_link VARCHAR(255),
    product_url VARCHAR(255)
)
`;


    // Product Description Table

    let products_description_table = `
        CREATE TABLE IF NOT EXISTS products_description_table (
            description_id INT AUTO_INCREMENT,
            product_id INT NOT NULL,
            product_brief_description VARCHAR(255) NOT NULL,
            product_description TEXT NOT NULL,
            product_img VARCHAR(255) NOT NULL,
            product_link VARCHAR(255) NOT NULL,

            PRIMARY KEY (description_id),
            FOREIGN KEY (product_id) REFERENCES products_table(product_id)
        )
    `;

    // Product Price Table
    let product_price_table = `
        CREATE TABLE IF NOT EXISTS product_price_table (
            price_id INT AUTO_INCREMENT,
            product_id INT NOT NULL,
            starting_price DECIMAL(10,2),
            price_range VARCHAR(255),


            PRIMARY KEY (price_id),
            FOREIGN KEY (product_id) REFERENCES products_table(product_id)
        )
    `;
    // Orders Table
    let orders_table = `
        CREATE TABLE IF NOT EXISTS orders_table (
            order_id INT AUTO_INCREMENT,
            product_id INT NOT NULL,
            user_id INT NOT NULL,

            PRIMARY KEY (order_id),
            FOREIGN KEY (product_id) REFERENCES products_table(product_id),
            FOREIGN KEY (user_id) REFERENCES users_table(user_id)
        )
    `;

    // Execute the queries in order
     connection.query(users_table, (err) => {
        if (err) console.log(`Error creating users table: ${err}`);
    });
    connection.query(products_table, (err) => {
        if (err) console.log(`Error creating products table: ${err}`);
    });

    connection.query(products_description_table, (err) => {
        if (err) console.log(`Error creating description table: ${err}`);
    });

    connection.query(product_price_table, (err) => {
        if (err) console.log(`Error creating price table: ${err}`);
    });

    connection.query(orders_table, (err) => {
        if (err) console.log(`Error creating orders table: ${err}`);
    });
res.send('<h2>All tables created successfully!</h2>');
});

app.listen(4000, (err) => {
    if (err) {
        console.error('Error listening to port 4000: ' + err.message);
        return;
    }
    console.log('Server running on http://localhost:4000');
});
