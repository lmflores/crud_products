CREATE DATABASE IF NOT EXISTS crud_products CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE crud_products;

CREATE TABLE IF NOT EXISTS products(
	id INT auto_increment PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    categoty VARCHAR(80) NOT NULL,
    description TINYTEXT NOT NULL,
    url_image VARCHAR(500),
    height SMALLINT NOT NULL,
    length SMALLINT NOT NULL,
    width SMALLINT NOT NULL,
    weigth SMALLINT NOT NULL,
    created_at DATE DEFAULT (CURRENT_DATE),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;