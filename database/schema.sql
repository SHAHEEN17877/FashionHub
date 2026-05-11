CREATE DATABASE IF NOT EXISTS fashionhub_db;

USE fashionhub_db;

CREATE TABLE IF NOT EXISTS products (

    id BIGINT PRIMARY KEY AUTO_INCREMENT,

    name VARCHAR(255),

    description VARCHAR(1000),

    price DOUBLE,

    image_url VARCHAR(500)

);

INSERT INTO products(name, description, price, image_url)

VALUES

(
'ORANGE JACKET',
'Premium brutalist streetwear jacket',
3499,
'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200'
),

(
'MONO SNEAKERS',
'Urban monochrome sneakers',
4999,
'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200'
),

(
'UTILITY BAG',
'Compact city utility fashion bag',
2499,
'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200'
);