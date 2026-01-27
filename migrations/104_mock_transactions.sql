INSERT INTO transactions (id, user_id, account_id, category_id, title, amount, date, created_at) VALUES
-- BANKINTER Account (1c2e1fa4-94d2-4d47-9ddc-647efb6427ee)
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Salary'), 'Monthly Salary - January', 2500.00, '2026-01-01 09:00:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Rent'), 'Monthly Rent Payment', -850.00, '2026-01-05 10:30:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Utilities'), 'Electricity Bill', -78.50, '2026-01-07 14:20:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Internet'), 'MEO Internet & TV', -45.99, '2026-01-08 11:15:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Groceries'), 'Continente Supermarket', -125.43, '2026-01-10 18:45:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Subscriptions'), 'Netflix Subscription', -15.99, '2026-01-12 08:00:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Restaurants'), 'Dinner at Taberna da Rua', -67.80, '2026-01-15 21:30:00+00', NOW()),

-- REVOLUT Account (ac91a70a-6483-4696-8f96-a6c78bbabd94)
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'ac91a70a-6483-4696-8f96-a6c78bbabd94', (SELECT id FROM categories WHERE name = 'Freelance'), 'Freelance Project Payment', 450.00, '2026-01-03 16:20:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'ac91a70a-6483-4696-8f96-a6c78bbabd94', (SELECT id FROM categories WHERE name = 'Cafe'), 'Starbucks Coffee', -5.80, '2026-01-11 09:30:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'ac91a70a-6483-4696-8f96-a6c78bbabd94', (SELECT id FROM categories WHERE name = 'Transport'), 'Metro Monthly Pass', -40.00, '2026-01-02 07:45:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'ac91a70a-6483-4696-8f96-a6c78bbabd94', (SELECT id FROM categories WHERE name = 'Taxi/Uber'), 'Uber to Airport', -23.50, '2026-01-18 06:15:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'ac91a70a-6483-4696-8f96-a6c78bbabd94', (SELECT id FROM categories WHERE name = 'Shopping'), 'Zara Purchase', -89.90, '2026-01-20 15:30:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'ac91a70a-6483-4696-8f96-a6c78bbabd94', (SELECT id FROM categories WHERE name = 'Entertainment'), 'Cinema Tickets', -18.00, '2026-01-22 19:45:00+00', NOW()),

-- CTT Savings Account (dd692660-6323-4105-a1ac-62e3a58aea9f)
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'dd692660-6323-4105-a1ac-62e3a58aea9f', (SELECT id FROM categories WHERE name = 'Savings'), 'Monthly Savings Transfer', 200.00, '2026-01-06 12:00:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'dd692660-6323-4105-a1ac-62e3a58aea9f', (SELECT id FROM categories WHERE name = 'Investments'), 'Interest Payment', 12.35, '2026-01-15 00:01:00+00', NOW()),

-- CGD Investments Account (c8bd2a85-f7d8-40d3-85bb-c18a44d5ba27)
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'c8bd2a85-f7d8-40d3-85bb-c18a44d5ba27', (SELECT id FROM categories WHERE name = 'Investments'), 'Stock Portfolio Deposit', 1000.00, '2026-01-04 10:30:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', 'c8bd2a85-f7d8-40d3-85bb-c18a44d5ba27', (SELECT id FROM categories WHERE name = 'Investments'), 'Dividend Payment - ETF', 85.50, '2026-01-14 14:00:00+00', NOW()),

-- More BANKINTER tansactions
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Fuel'), 'Galp Gas Station', -52.30, '2026-01-16 17:20:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Health'), 'Pharmacy - Medications', -28.75, '2026-01-19 11:40:00+00', NOW()),
(gen_random_uuid(), 'fdccc10b-8a47-40f8-9c23-9c6d12379a96', '1c2e1fa4-94d2-4d47-9ddc-647efb6427ee', (SELECT id FROM categories WHERE name = 'Groceries'), 'Pingo Doce Shopping', -98.65, '2026-01-24 19:15:00+00', NOW());