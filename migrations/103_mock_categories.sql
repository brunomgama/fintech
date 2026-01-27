INSERT INTO categories (name, type, icon, color, user_id, created_at) VALUES 
-- INCOME
('Salary', 'income', 'cash', 'bg-green-100', NULL, NOW()),
('Freelance', 'income', 'briefcase', 'bg-green-200', NULL, NOW()),
('Investments', 'income', 'trending-up', 'bg-emerald-100', NULL, NOW()),
('Gifts', 'income', 'gift', 'bg-teal-100', NULL, NOW()),

-- HOUSING & UTILITIES
('Rent', 'expense', 'home', 'bg-blue-100', NULL, NOW()),
('Utilities', 'expense', 'flash', 'bg-yellow-100', NULL, NOW()),
('Internet', 'expense', 'wifi', 'bg-sky-100', NULL, NOW()),
('Maintenance', 'expense', 'hammer', 'bg-gray-200', NULL, NOW()),

-- FOOD & DRINK
('Groceries', 'expense', 'cart', 'bg-orange-100', NULL, NOW()),
('Restaurants', 'expense', 'restaurant', 'bg-orange-200', NULL, NOW()),
('Cafe', 'expense', 'cafe', 'bg-amber-100', NULL, NOW()),
('Alcohol', 'expense', 'wine', 'bg-rose-100', NULL, NOW()),

-- TRANSPORTATION
('Transport', 'expense', 'bus', 'bg-blue-200', NULL, NOW()),
('Fuel', 'expense', 'car', 'bg-red-100', NULL, NOW()),
('Taxi/Uber', 'expense', 'car-sport', 'bg-gray-800', NULL, NOW()),

-- SHOPPING & ENTERTAINMENT
('Shopping', 'expense', 'bag-handle', 'bg-pink-100', NULL, NOW()),
('Entertainment', 'expense', 'film', 'bg-purple-100', NULL, NOW()),
('Games', 'expense', 'game-controller', 'bg-purple-200', NULL, NOW()),
('Electronics', 'expense', 'phone-portrait', 'bg-zinc-200', NULL, NOW()),

-- HEALTH & WELLNESS
('Health', 'expense', 'medkit', 'bg-red-50', NULL, NOW()),
('Sports', 'expense', 'basketball', 'bg-red-200', NULL, NOW()),
('Personal Care', 'expense', 'cut', 'bg-pink-50', NULL, NOW()),

-- TRAVEL
('Travel', 'expense', 'airplane', 'bg-cyan-100', NULL, NOW()),
('Hotels', 'expense', 'bed', 'bg-indigo-100', NULL, NOW()),

-- FINANCIAL & OTHERS
('Savings', 'expense', 'wallet', 'bg-emerald-200', NULL, NOW()),
('Subscriptions', 'expense', 'calendar', 'bg-indigo-200', NULL, NOW()),
('Education', 'expense', 'school', 'bg-yellow-200', NULL, NOW()),
('Family', 'expense', 'people', 'bg-yellow-50', NULL, NOW()),
('Charity', 'expense', 'heart', 'bg-rose-200', NULL, NOW()),

-- SYSTEM
('Transfer', NULL, 'swap-horizontal', 'bg-gray-100', NULL, NOW());