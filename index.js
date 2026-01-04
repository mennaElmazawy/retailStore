
// 1- Create the required tables for the retail store database based on the tables structure and relationships.

// create TABLE Products(
// ProductID INT PRIMARY KEY AUTO_INCREMENT,
//     ProductName TEXT,
//     Price DECIMAL,
//     StockQuantity INT,
//     SupplierID INT, 
//     CONSTRAINT FK_P_S FOREIGN KEY (SupplierID) REFERENCES Suppliers(SupplierID) 
// );

// CREATE TABLE Suppliers (
//     SupplierID INT PRIMARY KEY AUTO_INCREMENT,
//     SupplierName TEXT,
//     ContactNumber TEXT
// );

// CREATE TABLE Sales(
// SaleID INT PRIMARY KEY AUTO_INCREMENT,
//     ProductID INT,
//     QuantitySold INT,
//     SaleDate DATE,
//     CONSTRAINT FK_S_P FOREIGN KEY (ProductID) REFERENCES products(ProductID)
// );


////////////////////////////////////////////////////////////////////

//2- Add a column “Category” to the Products table.

// ALTER TABLE Products ADD Category TEXT

///////////////////////////////////////////////////////////////////

// 3-Remove the “Category” column from Products.

// ALTER TABLE Products DROP COLUMN Category

///////////////////////////////////////////////////////////////////

// 4-Change “ContactNumber” column in Suppliers to VARCHAR (15).

//  ALTER TABLE suppliers CHANGE ContactNumber ContactNumber VARCHAR (15)
// or =>  ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)

// 5- Add a NOT NULL constraint to ProductName.

// ALTER TABLE Products MODIFY ProductName TEXT NOT NULL
//or => ALTER TABLE products CHANGE ProductName ProductName TEXT NOT NULL;

///////////////////////////////////////////////////////////////////

// 6-Perform Basic Inserts:

//a. Add a supplier with the name 'FreshFoods' and contact number '01001234567'.
// INSERT INTO suppliers (SupplierName,ContactNumber) VALUES('FreshFoods','01001234567');

//b. Insert the following three products, all provided by 'FreshFoods':
// INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
//  VALUES ('Milk', 15.00, 50, 1), ('Bread', 10.00, 30, 1), ('Eggs', 20.00, 40, 1);

//c.Add a record for the sale of 2 units of 'Milk' made on '2025-05-20'.
// INSERT INTO sales (ProductID, QuantitySold, SaleDate) VALUES ('1','2','2025-05-20');

///////////////////////////////////////////////////////////////////

//7- Update the price of 'Bread' to 25.00.
//  UPDATE products SET Price='25.00' WHERE ProductName='Bread';

///////////////////////////////////////////////////////////////////

//8- Delete the product 'Eggs'.
//DELETE FROM products WHERE ProductName='Eggs';

///////////////////////////////////////////////////////////////////

//9-Retrieve the total quantity sold for each product.
// SELECT p.ProductName, SUM(s.QuantitySold) AS TotalSold
// FROM Products as p
// LEFT JOIN Sales as s 
// ON p.ProductID = s.ProductID
// GROUP BY p.ProductName;


///////////////////////////////////////////////////////////////////

//10-Get the product with the highest stock.
// SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1;

///////////////////////////////////////////////////////////////////

//11-Find suppliers with names starting with 'F'.
// SELECT * FROM suppliers WHERE SupplierName LIKE ('f%');

//12-Show all products that have never been sold.
// SELECT p.ProductName, SUM(s.QuantitySold) AS TotalSold
// FROM Products as p
// LEFT JOIN Sales AS s ON p.ProductID = s.ProductID
// GROUP BY p.ProductName
// HAVING TotalSold IS null;

// or=>  SELECT p.*
//       FROM Products as p
//       LEFT JOIN Sales as s
//       ON p.ProductID = s.ProductID
//       WHERE s.SaleID IS NULL;

///////////////////////////////////////////////////////////////////

//13-Get all sales along with product name and sale date.

//SELECT s.*, p.ProductName
// FROM Sales AS s
// JOIN Products AS p
// ON s.ProductID = p.ProductID;

///////////////////////////////////////////////////////////////////

//14-Create a user “store_manager” and give them SELECT, INSERT, and UPDATE permissions on all tables.
//CREATE USER 'store_manager'@'localhost'
// IDENTIFIED BY 'password';

// GRANT SELECT, INSERT, UPDATE
// ON *.*
// TO 'store_manager'@'localhost';

///////////////////////////////////////////////////////////////////

//15-Revoke UPDATE permission from “store_manager”.
//REVOKE UPDATE
// ON *.*
// FROM 'store_manager'@'localhost';

///////////////////////////////////////////////////////////////////

//16-Grant DELETE permission to “store_manager” only on the Sales table.
//GRANT DELETE
// ON Sales
// TO 'store_manager'@'localhost';


