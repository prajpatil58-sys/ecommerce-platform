-- E-Commerce Platform Database Schema
-- PostgreSQL initialization script

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INTEGER DEFAULT 0,
    category VARCHAR(100),
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Carts table
CREATE TABLE IF NOT EXISTS carts (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cart items table
CREATE TABLE IF NOT EXISTS cart_items (
    id SERIAL PRIMARY KEY,
    cart_id INTEGER REFERENCES carts(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(cart_id, product_id)
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    total DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered')),
    shipping_address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id),
    product_name VARCHAR(255),
    quantity INTEGER NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_carts_user ON carts(user_id);

-- Seed products (15+)
INSERT INTO products (name, description, price, stock, category, image_url) VALUES
('Wireless Bluetooth Headphones', 'Premium noise-canceling headphones with 30hr battery', 2499, 50, 'Electronics', 'https://placehold.co/400x300/eee/666?text=Headphones'),
('Smart Fitness Band', 'Track steps, heart rate, sleep and notifications', 1999, 80, 'Electronics', 'https://placehold.co/400x300/eee/666?text=FitnessBand'),
('Mechanical Gaming Keyboard', 'RGB backlit mechanical keyboard with blue switches', 4999, 30, 'Electronics', 'https://placehold.co/400x300/eee/666?text=Keyboard'),
('Wireless Mouse', 'Ergonomic wireless mouse 1600 DPI', 699, 100, 'Electronics', 'https://placehold.co/400x300/eee/666?text=Mouse'),
('USB-C Hub 7-in-1', 'Adapter with HDMI, USB 3.0, SD card reader', 1899, 60, 'Electronics', 'https://placehold.co/400x300/eee/666?text=USBHub'),
('Cotton Casual T-Shirt', '100% cotton crew neck t-shirt, multiple colors', 599, 200, 'Fashion', 'https://placehold.co/400x300/eee/666?text=TShirt'),
('Denim Slim Fit Jeans', 'Classic blue denim slim fit jeans', 1499, 75, 'Fashion', 'https://placehold.co/400x300/eee/666?text=Jeans'),
('Running Shoes', 'Lightweight breathable running shoes with cushioned sole', 2999, 45, 'Sports', 'https://placehold.co/400x300/eee/666?text=RunningShoes'),
('Yoga Mat', 'Non-slip exercise yoga mat 6mm thick', 899, 90, 'Sports', 'https://placehold.co/400x300/eee/666?text=YogaMat'),
('Ceramic Coffee Mug Set', 'Set of 4 ceramic mugs 350ml each', 599, 120, 'Home', 'https://placehold.co/400x300/eee/666?text=MugSet'),
('LED Desk Lamp', 'Adjustable LED desk lamp with USB charging', 1299, 55, 'Home', 'https://placehold.co/400x300/eee/666?text=DeskLamp'),
('Bluetooth Speaker', 'Portable waterproof Bluetooth speaker 10W', 1999, 70, 'Electronics', 'https://placehold.co/400x300/eee/666?text=Speaker'),
('The Great Novel - Paperback', 'Bestselling fiction novel by award-winning author', 399, 150, 'Books', 'https://placehold.co/400x300/eee/666?text=Book'),
('Puzzle Game Set', '300 piece jigsaw puzzle for family fun', 449, 85, 'Toys', 'https://placehold.co/400x300/eee/666?text=Puzzle'),
('Leather Wallet', 'Genuine leather bifold wallet with card slots', 799, 65, 'Fashion', 'https://placehold.co/400x300/eee/666?text=Wallet'),
('Power Bank 20000mAh', 'Fast charging power bank with dual USB', 1299, 95, 'Electronics', 'https://placehold.co/400x300/eee/666?text=PowerBank');
