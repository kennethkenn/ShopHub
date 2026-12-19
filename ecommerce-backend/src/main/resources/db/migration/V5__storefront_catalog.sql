-- Replace placeholder image URLs with local product illustrations and clear demo copy.

UPDATE products SET name = 'Smartphone 128 GB', description = 'Dual-SIM smartphone with a 6.1-inch OLED display, dual rear camera and 128 GB of storage.', price = 699.00 WHERE id = 1;
UPDATE products SET name = 'Android Smartphone 256 GB', description = '6.5-inch Android smartphone with a triple camera setup, 5000 mAh battery and 256 GB of storage.', price = 749.00 WHERE id = 2;
UPDATE products SET name = '14-inch Laptop 512 GB', description = 'Compact 14-inch laptop with a 16 GB memory, 512 GB SSD and an all-day battery.', price = 1499.00 WHERE id = 3;
UPDATE products SET name = '15-inch Laptop 1 TB', description = '15-inch laptop with a 16 GB memory, 1 TB SSD and a full-size backlit keyboard.', price = 1299.00 WHERE id = 4;
UPDATE products SET name = 'Cotton Crew-Neck T-Shirt', description = 'Regular-fit cotton jersey T-shirt with a ribbed crew neck. Available in white.', price = 24.00 WHERE id = 5;
UPDATE products SET name = 'Linen Blend Summer Dress', description = 'Sleeveless linen-blend midi dress with adjustable straps and a belted waist.', price = 54.00 WHERE id = 6;
UPDATE products SET name = 'Road Running Shoes', description = 'Lightweight road running shoes with a cushioned midsole and breathable mesh upper.', price = 89.00 WHERE id = 7;
UPDATE products SET name = 'Non-Slip Yoga Mat', description = '6 mm non-slip yoga mat with a carrying strap, suitable for home workouts and studio sessions.', price = 32.00 WHERE id = 8;

UPDATE product_images SET image_url = '/products/smartphone.svg' WHERE product_id = 1;
UPDATE product_images SET image_url = '/products/android-phone.svg' WHERE product_id = 2;
UPDATE product_images SET image_url = '/products/laptop-14.svg' WHERE product_id = 3;
UPDATE product_images SET image_url = '/products/laptop-15.svg' WHERE product_id = 4;
UPDATE product_images SET image_url = '/products/tshirt.svg' WHERE product_id = 5;
UPDATE product_images SET image_url = '/products/dress.svg' WHERE product_id = 6;
UPDATE product_images SET image_url = '/products/shoes.svg' WHERE product_id = 7;
UPDATE product_images SET image_url = '/products/yoga-mat.svg' WHERE product_id = 8;
