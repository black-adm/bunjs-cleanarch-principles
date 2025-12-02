DROP TABLE product CASCADE;

CREATE TABLE product (
    product_id INTEGER,
    description TEXT,
    price NUMERIC
);

INSERT INTO product (product_id, description, price) VALUES (1, 'A', 10);
INSERT INTO product (product_id, description, price) VALUES (2, 'B', 50);
INSERT INTO product (product_id, description, price) VALUES (3, 'C', 300);
INSERT INTO product (product_id, description, price) VALUES (4, 'D', 1000);
