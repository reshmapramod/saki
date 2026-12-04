-- ============================================================================
-- SAKI SUPERMARKET — Realistic Packaged Grocery Seed Data
-- Run AFTER schema.sql
-- ============================================================================

USE saki_supermarket;

-- ----------------------------------------------------------------------------
-- 1. Sample Admin & Demo Customer (passwords hashed with bcrypt cost 10)
--    Admin login:    admin@sakisupermarket.local / Admin@123
--    Customer login: priya@example.com           / Customer@123
-- ----------------------------------------------------------------------------
INSERT INTO admins (name, email, password_hash, role, is_active) VALUES
('Saki Store Admin', 'admin@sakisupermarket.local', '$2b$10$R2cmdZOGu5bvoDcKQ6JpDOeMzf65i6QouPjgh8.GTyCDLmiNijeR2', 'super_admin', 1)
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO users (full_name, email, phone, password_hash, is_active) VALUES
('Priya Sharma', 'priya@example.com', '9876543210', '$2b$10$sk4Qx4wRRCBWBA9PEewuSuOmHPO6pp59fKLwEk.wFUfzDK/q7CnJO', 1)
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

INSERT INTO addresses (user_id, label, recipient_name, phone, address_line1, address_line2, landmark, city, state, pincode, is_default)
SELECT id, 'Home', 'Priya Sharma', '9876543210', 'Flat 402, Green Valley Apartments', 'MG Road', 'Near Central Park', 'Bengaluru', 'Karnataka', '560001', 1
FROM users WHERE email = 'priya@example.com'
LIMIT 1;

-- ----------------------------------------------------------------------------
-- 2. Categories (Packaged Supermarket Aisles)
-- ----------------------------------------------------------------------------
INSERT INTO categories (name, slug, description, display_order, is_active) VALUES
('Rice & Dhals', 'rice-and-dhals', 'Packaged basmati rice, sona masoori, toor dhal, moong dhal, and grains', 1, 1),
('Biscuits & Cookies', 'biscuits-and-cookies', 'Cream biscuits, digestive packs, Marie, butter cookies, and rusks', 2, 1),
('Chocolates & Sweets', 'chocolates-and-sweets', 'Dairy chocolates, wafer bars, dark chocolates, and packaged mithai', 3, 1),
('Snacks & Namkeen', 'snacks-and-namkeen', 'Bhujia, mixtures, potato chips, roasted peanuts, and instant noodles', 4, 1),
('Cooking Essentials', 'cooking-essentials', 'Refined oils, pure ghee, atta, salt, sugar, and spice powders', 5, 1),
('Beverages', 'beverages', 'Tea powder, filter coffee, instant coffee, fruit juices, and health drinks', 6, 1),
('Personal Care', 'personal-care', 'Bath soaps, shampoos, toothpaste, handwash, and daily hygiene', 7, 1),
('Household & Cleaning', 'household-and-cleaning', 'Washing detergents, dishwash gels, floor cleaners, and tissues', 8, 1)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ----------------------------------------------------------------------------
-- 3. Brands
-- ----------------------------------------------------------------------------
INSERT INTO brands (name, slug, is_active) VALUES
('India Gate', 'india-gate', 1),
('Tata Sampann', 'tata-sampann', 1),
('Britannia', 'britannia', 1),
('Parle', 'parle', 1),
('Cadbury', 'cadbury', 1),
('Haldiram''s', 'haldirams', 1),
('Lay''s', 'lays', 1),
('Maggi', 'maggi', 1),
('Fortune', 'fortune', 1),
('Aashirvaad', 'aashirvaad', 1),
('Red Label', 'red-label', 1),
('Nescafe', 'nescafe', 1),
('Dove', 'dove', 1),
('Colgate', 'colgate', 1),
('Surf Excel', 'surf-excel', 1),
('Vim', 'vim', 1)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ----------------------------------------------------------------------------
-- 4. Packaged Products (32 realistic daily-use items across 8 categories)
-- ----------------------------------------------------------------------------
INSERT INTO products (category_id, brand_id, sku, name, slug, pack_size, description, mrp, discount_price, stock_quantity, low_stock_threshold, is_featured, is_active, units_sold) VALUES
-- Rice & Dhals
((SELECT id FROM categories WHERE slug='rice-and-dhals'), (SELECT id FROM brands WHERE slug='india-gate'), 'SAKI-RIC-001', 'India Gate Classic Basmati Rice', 'india-gate-classic-basmati-rice-5kg', '5 kg', 'Aged long-grain basmati rice for everyday biryani and pulao.', 699.00, 589.00, 45, 10, 1, 1, 128),
((SELECT id FROM categories WHERE slug='rice-and-dhals'), (SELECT id FROM brands WHERE slug='india-gate'), 'SAKI-RIC-002', 'India Gate Sona Masoori Rice', 'india-gate-sona-masoori-rice-5kg', '5 kg', 'Lightweight aromatic daily-cooking rice.', 420.00, 365.00, 60, 12, 0, 1, 95),
((SELECT id FROM categories WHERE slug='rice-and-dhals'), (SELECT id FROM brands WHERE slug='tata-sampann'), 'SAKI-DHL-003', 'Tata Sampann Unpolished Toor Dal', 'tata-sampann-unpolished-toor-dal-1kg', '1 kg', 'Naturally protein-rich unpolished arhar/toor dal.', 195.00, 169.00, 80, 15, 1, 1, 140),
((SELECT id FROM categories WHERE slug='rice-and-dhals'), (SELECT id FROM brands WHERE slug='tata-sampann'), 'SAKI-DHL-004', 'Tata Sampann Moong Dal', 'tata-sampann-moong-dal-1kg', '1 kg', 'Unpolished split yellow moong dal in hygienic sealed pack.', 185.00, 159.00, 55, 10, 0, 1, 74),

-- Biscuits & Cookies
((SELECT id FROM categories WHERE slug='biscuits-and-cookies'), (SELECT id FROM brands WHERE slug='britannia'), 'SAKI-BIS-005', 'Britannia Good Day Cashew Cookies', 'britannia-good-day-cashew-600g', '600 g', 'Rich butter and cashew family pack cookies.', 140.00, 118.00, 90, 15, 1, 1, 210),
((SELECT id FROM categories WHERE slug='biscuits-and-cookies'), (SELECT id FROM brands WHERE slug='britannia'), 'SAKI-BIS-006', 'Britannia Marie Gold Biscuits', 'britannia-marie-gold-250g', '250 g', 'Crisp tea-time Marie biscuits with zero trans fat.', 40.00, 36.00, 120, 20, 0, 1, 310),
((SELECT id FROM categories WHERE slug='biscuits-and-cookies'), (SELECT id FROM brands WHERE slug='parle'), 'SAKI-BIS-007', 'Parle-G Original Gluco Biscuits', 'parle-g-original-800g', '800 g', 'Classic family value pack glucose biscuits.', 95.00, 85.00, 150, 20, 1, 1, 412),
((SELECT id FROM categories WHERE slug='biscuits-and-cookies'), (SELECT id FROM brands WHERE slug='parle'), 'SAKI-BIS-008', 'Parle Hide & Seek Chocolate Chip Cookies', 'parle-hide-seek-200g', '200 g', 'Molded choco-chip cookies made with rich cocoa.', 60.00, 52.00, 65, 10, 0, 1, 145),

-- Chocolates & Sweets
((SELECT id FROM categories WHERE slug='chocolates-and-sweets'), (SELECT id FROM brands WHERE slug='cadbury'), 'SAKI-CHO-009', 'Cadbury Dairy Milk Silk Chocolate Bar', 'cadbury-dairy-milk-silk-150g', '150 g', 'Smooth creamy milk chocolate bar.', 190.00, 172.00, 70, 10, 1, 1, 189),
((SELECT id FROM categories WHERE slug='chocolates-and-sweets'), (SELECT id FROM brands WHERE slug='cadbury'), 'SAKI-CHO-010', 'Cadbury Celebrations Assorted Gift Pack', 'cadbury-celebrations-131g', '131.6 g', 'Assorted Dairy Milk, 5 Star, and Gems pack.', 150.00, 135.00, 40, 8, 0, 1, 88),
((SELECT id FROM categories WHERE slug='chocolates-and-sweets'), (SELECT id FROM brands WHERE slug='cadbury'), 'SAKI-CHO-011', 'Cadbury 5 Star Multipack', 'cadbury-5-star-multipack-5x40g', 'Pack of 5 (200 g)', 'Caramel and nougat chocolate bars multipack.', 100.00, 89.00, 85, 12, 0, 1, 120),
((SELECT id FROM categories WHERE slug='chocolates-and-sweets'), (SELECT id FROM brands WHERE slug='cadbury'), 'SAKI-CHO-012', 'Cadbury Bournville Rich Cocoa 70% Dark', 'cadbury-bournville-dark-80g', '80 g', 'Intense dark chocolate crafted with fine cocoa.', 120.00, 108.00, 35, 10, 0, 1, 64),

-- Snacks & Namkeen
((SELECT id FROM categories WHERE slug='snacks-and-namkeen'), (SELECT id FROM brands WHERE slug='haldirams'), 'SAKI-SNK-013', 'Haldiram''s Aloo Bhujia', 'haldirams-aloo-bhujia-400g', '400 g', 'Crispy spiced potato and gram flour sev.', 110.00, 95.00, 95, 15, 1, 1, 260),
((SELECT id FROM categories WHERE slug='snacks-and-namkeen'), (SELECT id FROM brands WHERE slug='haldirams'), 'SAKI-SNK-014', 'Haldiram''s Khatta Meetha Mixture', 'haldirams-khatta-meetha-400g', '400 g', 'Sweet and tangy crunchy Indian namkeen blend.', 105.00, 92.00, 75, 12, 0, 1, 154),
((SELECT id FROM categories WHERE slug='snacks-and-namkeen'), (SELECT id FROM brands WHERE slug='lays'), 'SAKI-SNK-015', 'Lay''s India''s Magic Masala Chips', 'lays-magic-masala-90g', '90 g', 'Classic spicy masala potato chips party pack.', 50.00, 45.00, 110, 20, 0, 1, 290),
((SELECT id FROM categories WHERE slug='snacks-and-namkeen'), (SELECT id FROM brands WHERE slug='maggi'), 'SAKI-SNK-016', 'Maggi 2-Minute Masala Instant Noodles', 'maggi-masala-noodles-pack-8', '560 g (Pack of 8)', 'Family pack instant noodles with signature masala tastemaker.', 112.00, 99.00, 130, 20, 1, 1, 380),

-- Cooking Essentials
((SELECT id FROM categories WHERE slug='cooking-essentials'), (SELECT id FROM brands WHERE slug='fortune'), 'SAKI-CKG-017', 'Fortune Sunlite Refined Sunflower Oil', 'fortune-sunlite-sunflower-oil-1l', '1 L Pouch', 'Light and healthy refined sunflower cooking oil.', 165.00, 145.00, 85, 15, 1, 1, 240),
((SELECT id FROM categories WHERE slug='cooking-essentials'), (SELECT id FROM brands WHERE slug='aashirvaad'), 'SAKI-CKG-018', 'Aashirvaad Superior MP Whole Wheat Atta', 'aashirvaad-whole-wheat-atta-5kg', '5 kg', '100% whole wheat chakki atta for soft rotis.', 295.00, 259.00, 50, 10, 1, 1, 215),
((SELECT id FROM categories WHERE slug='cooking-essentials'), (SELECT id FROM brands WHERE slug='tata-sampann'), 'SAKI-CKG-019', 'Tata Sampann Turmeric Powder', 'tata-sampann-turmeric-powder-200g', '200 g', 'Natural high-curcumin haldi powder.', 85.00, 74.00, 90, 15, 0, 1, 118),
((SELECT id FROM categories WHERE slug='cooking-essentials'), (SELECT id FROM brands WHERE slug='tata-sampann'), 'SAKI-CKG-020', 'Tata Sampann Chilli Powder', 'tata-sampann-chilli-powder-200g', '200 g', 'Rich natural red chilli powder without artificial colors.', 115.00, 99.00, 80, 15, 0, 1, 105),

-- Beverages
((SELECT id FROM categories WHERE slug='beverages'), (SELECT id FROM brands WHERE slug='red-label'), 'SAKI-BEV-021', 'Brooke Bond Red Label Tea', 'red-label-tea-500g', '500 g', 'Rich flavourful Assam tea blend for strong morning chai.', 285.00, 249.00, 70, 12, 1, 1, 175),
((SELECT id FROM categories WHERE slug='beverages'), (SELECT id FROM brands WHERE slug='nescafe'), 'SAKI-BEV-022', 'Nescafe Classic Instant Coffee Jar', 'nescafe-classic-coffee-90g', '90 g Glass Jar', '100% pure instant coffee with rich aroma.', 360.00, 315.00, 45, 10, 1, 1, 132),
((SELECT id FROM categories WHERE slug='beverages'), (SELECT id FROM brands WHERE slug='red-label'), 'SAKI-BEV-023', 'Red Label Natural Care Tea', 'red-label-natural-care-500g', '500 g', 'Tea infused with ginger, tulsi, cardamom, mulethi, and ashwagandha.', 325.00, 289.00, 40, 10, 0, 1, 86),
((SELECT id FROM categories WHERE slug='beverages'), (SELECT id FROM brands WHERE slug='nescafe'), 'SAKI-BEV-024', 'Nescafe Sunrise Instant Coffee-Chicory', 'nescafe-sunrise-100g', '100 g Pouch', 'Granulated coffee and chicory mix for smooth filter-style taste.', 210.00, 185.00, 50, 10, 0, 1, 92),

-- Personal Care
((SELECT id FROM categories WHERE slug='personal-care'), (SELECT id FROM brands WHERE slug='dove'), 'SAKI-PER-025', 'Dove Cream Beauty Bathing Bar (Pack of 4)', 'dove-cream-bathing-bar-4x100g', '4 x 100 g', 'Moisturizing cream bathing bar for soft smooth skin.', 270.00, 229.00, 65, 10, 1, 1, 168),
((SELECT id FROM categories WHERE slug='personal-care'), (SELECT id FROM brands WHERE slug='dove'), 'SAKI-PER-026', 'Dove Intense Repair Shampoo', 'dove-intense-repair-shampoo-650ml', '650 ml Bottle', 'Nourishing shampoo with keratin actives for damaged hair.', 599.00, 459.00, 32, 8, 0, 1, 110),
((SELECT id FROM categories WHERE slug='personal-care'), (SELECT id FROM brands WHERE slug='colgate'), 'SAKI-PER-027', 'Colgate Strong Teeth Anticavity Toothpaste', 'colgate-strong-teeth-300g', '300 g Saver Pack', 'Calcium-boost formula toothpaste for stronger teeth.', 165.00, 142.00, 95, 15, 0, 1, 204),
((SELECT id FROM categories WHERE slug='personal-care'), (SELECT id FROM brands WHERE slug='colgate'), 'SAKI-PER-028', 'Colgate MaxFresh Peppermint Ice Gel', 'colgate-maxfresh-blue-150g', '150 g', 'Cooling crystals gel toothpaste for long-lasting fresh breath.', 120.00, 105.00, 8, 10, 0, 1, 129),

-- Household & Cleaning
((SELECT id FROM categories WHERE slug='household-and-cleaning'), (SELECT id FROM brands WHERE slug='surf-excel'), 'SAKI-HHD-029', 'Surf Excel Easy Wash Detergent Powder', 'surf-excel-easy-wash-2kg', '2 kg', 'Tough stain removal laundry detergent powder.', 290.00, 249.00, 60, 10, 1, 1, 195),
((SELECT id FROM categories WHERE slug='household-and-cleaning'), (SELECT id FROM brands WHERE slug='surf-excel'), 'SAKI-HHD-030', 'Surf Excel Matic Top Load Liquid Detergent', 'surf-excel-matic-top-load-2l', '2 L Bottle', 'Liquid detergent formulated for top-load washing machines.', 450.00, 389.00, 38, 10, 0, 1, 112),
((SELECT id FROM categories WHERE slug='household-and-cleaning'), (SELECT id FROM brands WHERE slug='vim'), 'SAKI-HHD-031', 'Vim Dishwash Liquid Gel Lemon', 'vim-dishwash-gel-lemon-750ml', '750 ml Bottle', 'Concentrated lemon dishwashing gel for grease removal.', 199.00, 169.00, 75, 12, 1, 1, 230),
((SELECT id FROM categories WHERE slug='household-and-cleaning'), (SELECT id FROM brands WHERE slug='vim'), 'SAKI-HHD-032', 'Vim Dishwash Bar Value Pack (Pack of 3)', 'vim-dishwash-bar-3x200g', '3 x 200 g', 'Power-of-100-lemons dishwashing scrub bars.', 75.00, 66.00, 100, 15, 0, 1, 185)
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- ----------------------------------------------------------------------------
-- 5. Sample Promo Coupons
-- ----------------------------------------------------------------------------
INSERT INTO coupons (code, description, discount_percent, max_discount_amount, min_order_amount, usage_limit, expires_at, is_active) VALUES
('SAKI10', '10% off on packaged groceries above ₹599 (max ₹150)', 10.00, 150.00, 599.00, 500, '2027-12-31 23:59:59', 1),
('WELCOME5', 'Flat 5% off on your first SAKI SUPERMARKET order above ₹299', 5.00, 75.00, 299.00, 1000, '2027-12-31 23:59:59', 1)
ON DUPLICATE KEY UPDATE description = VALUES(description);
