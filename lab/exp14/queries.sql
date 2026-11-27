-- ============================================================
-- queries.sql — Exp 14: PostgreSQL CRUD & JSONB
-- Run: psql -d student_management -f queries.sql
-- ============================================================

-- Create database (run as postgres user separately)
-- CREATE DATABASE student_management;

-- Connect: \c student_management

-- ===== Create Table =====
CREATE TABLE IF NOT EXISTS students (
    id               SERIAL PRIMARY KEY,
    name             VARCHAR(100) NOT NULL,
    branch           VARCHAR(50)  NOT NULL,
    email            VARCHAR(150) UNIQUE NOT NULL,
    enrollment_date  DATE         DEFAULT CURRENT_DATE,
    metadata         JSONB
);

-- ===== INSERT — 5 students =====
INSERT INTO students (name, branch, email, enrollment_date, metadata) VALUES
  ('Aarav Sharma', 'CSE', 'aarav@example.com',  '2024-01-15', '{"semester":5,"cgpa":8.9,"hostel":true}'),
  ('Meera Patel',  'IT',  'meera@example.com',  '2024-02-10', '{"semester":3,"cgpa":7.8,"hostel":false}'),
  ('Kabir Singh',  'CSE', 'kabir@example.com',  '2023-12-01', '{"semester":7,"cgpa":9.1,"hostel":true}'),
  ('Priya Nair',   'ECE', 'priya@example.com',  '2024-03-20', '{"semester":2,"cgpa":8.0,"hostel":false}'),
  ('Rohan Verma',  'IT',  'rohan@example.com',  '2023-11-05', '{"semester":6,"cgpa":7.5,"hostel":true}')
ON CONFLICT (email) DO NOTHING;

-- ===== SELECT =====
SELECT * FROM students;
SELECT * FROM students WHERE branch = 'CSE';
SELECT * FROM students WHERE enrollment_date > '2024-01-01';

-- ===== UPDATE =====
UPDATE students SET branch = 'CSE' WHERE name = 'Priya Nair';

-- ===== DELETE =====
DELETE FROM students WHERE name = 'Rohan Verma';

-- ===== GROUP BY =====
SELECT branch, COUNT(*) AS total FROM students GROUP BY branch ORDER BY total DESC;

-- ===== JSONB Queries =====
SELECT name, metadata->>'cgpa' AS cgpa FROM students WHERE metadata->>'hostel' = 'true';
SELECT * FROM students WHERE metadata @> '{"cgpa": 8.9}'::jsonb;

-- ===== GIN Index =====
CREATE INDEX IF NOT EXISTS idx_students_metadata ON students USING GIN(metadata);

-- ===== Verify =====
SELECT * FROM students;
