-- Insert sample users
INSERT INTO users (email, password_hash, first_name, last_name, role) VALUES
('admin@pharmacy.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewgmeKaJNkT.9W5u', 'System', 'Administrator', 'admin'),
('pharmacist@pharmacy.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewgmeKaJNkT.9W5u', 'John', 'Pharmacist', 'pharmacist'),
('user@pharmacy.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewgmeKaJNkT.9W5u', 'Jane', 'User', 'user')
ON CONFLICT (email) DO NOTHING;

-- Note: All sample users have password 'password123' (hashed with bcrypt)

-- Insert sample pharmacies
INSERT INTO pharmacies (name, address, phone, email, license_number, status, created_by) 
SELECT 
    'Central Pharmacy',
    '123 Main Street, Anytown, ST 12345',
    '(555) 123-4567',
    'central@pharmacy.com',
    'PHARM-001',
    'active',
    u.id
FROM users u WHERE u.email = 'admin@pharmacy.com'
ON CONFLICT (license_number) DO NOTHING;

INSERT INTO pharmacies (name, address, phone, email, license_number, status, created_by) 
SELECT 
    'Westside Pharmacy',
    '456 Oak Avenue, Somewhere, ST 67890',
    '(555) 987-6543',
    'westside@pharmacy.com',
    'PHARM-002',
    'active',
    u.id
FROM users u WHERE u.email = 'admin@pharmacy.com'
ON CONFLICT (license_number) DO NOTHING;

INSERT INTO pharmacies (name, address, phone, email, license_number, status, created_by) 
SELECT 
    'Downtown Pharmacy',
    '789 First Street, Downtown, ST 11111',
    '(555) 456-7890',
    'downtown@pharmacy.com',
    'PHARM-003',
    'pending',
    u.id
FROM users u WHERE u.email = 'pharmacist@pharmacy.com'
ON CONFLICT (license_number) DO NOTHING;

-- Insert sample medications
INSERT INTO medications (pharmacy_id, name, generic_name, brand_name, strength, dosage_form, ndc_number, manufacturer, price, quantity_in_stock, status)
SELECT 
    p.id,
    'Lisinopril',
    'Lisinopril',
    'Prinivil',
    '10mg',
    'Tablet',
    '00071-0156-23',
    'Merck & Co.',
    15.99,
    100,
    'active'
FROM pharmacies p WHERE p.license_number = 'PHARM-001';

INSERT INTO medications (pharmacy_id, name, generic_name, brand_name, strength, dosage_form, ndc_number, manufacturer, price, quantity_in_stock, status)
SELECT 
    p.id,
    'Metformin',
    'Metformin HCl',
    'Glucophage',
    '500mg',
    'Tablet',
    '00093-1058-01',
    'Teva Pharmaceuticals',
    12.50,
    75,
    'active'
FROM pharmacies p WHERE p.license_number = 'PHARM-001';

INSERT INTO medications (pharmacy_id, name, generic_name, brand_name, strength, dosage_form, ndc_number, manufacturer, price, quantity_in_stock, status)
SELECT 
    p.id,
    'Atorvastatin',
    'Atorvastatin Calcium',
    'Lipitor',
    '20mg',
    'Tablet',
    '00071-0155-23',
    'Pfizer',
    89.99,
    50,
    'active'
FROM pharmacies p WHERE p.license_number = 'PHARM-002';

-- Insert sample patients
INSERT INTO patients (pharmacy_id, first_name, last_name, date_of_birth, phone, email, address, insurance_provider, insurance_id, status)
SELECT 
    p.id,
    'Robert',
    'Johnson',
    '1980-05-15',
    '(555) 234-5678',
    'robert.johnson@email.com',
    '321 Elm Street, Anytown, ST 12345',
    'Blue Cross Blue Shield',
    'BCBS123456',
    'active'
FROM pharmacies p WHERE p.license_number = 'PHARM-001';

INSERT INTO patients (pharmacy_id, first_name, last_name, date_of_birth, phone, email, address, insurance_provider, insurance_id, status)
SELECT 
    p.id,
    'Mary',
    'Smith',
    '1975-08-22',
    '(555) 345-6789',
    'mary.smith@email.com',
    '654 Pine Road, Somewhere, ST 67890',
    'Aetna',
    'AETNA789012',
    'active'
FROM pharmacies p WHERE p.license_number = 'PHARM-002';

-- Insert sample prescriptions
INSERT INTO prescriptions (pharmacy_id, patient_id, medication_id, prescription_number, prescriber_name, prescriber_npi, quantity_prescribed, quantity_dispensed, refills_remaining, days_supply, date_prescribed, date_filled, status)
SELECT 
    p.id,
    pat.id,
    med.id,
    'RX001234',
    'Dr. Sarah Wilson',
    '1234567890',
    90,
    90,
    5,
    90,
    CURRENT_DATE - INTERVAL '5 days',
    CURRENT_TIMESTAMP - INTERVAL '3 days',
    'filled'
FROM pharmacies p
JOIN patients pat ON pat.pharmacy_id = p.id
JOIN medications med ON med.pharmacy_id = p.id
WHERE p.license_number = 'PHARM-001' 
AND pat.first_name = 'Robert' 
AND med.name = 'Lisinopril';

INSERT INTO prescriptions (pharmacy_id, patient_id, medication_id, prescription_number, prescriber_name, prescriber_npi, quantity_prescribed, quantity_dispensed, refills_remaining, days_supply, date_prescribed, date_filled, status)
SELECT 
    p.id,
    pat.id,
    med.id,
    'RX001235',
    'Dr. Michael Brown',
    '0987654321',
    60,
    60,
    3,
    30,
    CURRENT_DATE - INTERVAL '2 days',
    CURRENT_TIMESTAMP - INTERVAL '1 day',
    'filled'
FROM pharmacies p
JOIN patients pat ON pat.pharmacy_id = p.id
JOIN medications med ON med.pharmacy_id = p.id
WHERE p.license_number = 'PHARM-002' 
AND pat.first_name = 'Mary' 
AND med.name = 'Atorvastatin';