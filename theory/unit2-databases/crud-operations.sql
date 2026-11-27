-- ============================================================
-- crud-operations.sql — Unit 2: CRUD Operations
-- L16: CRUD Operations (SQL — PostgreSQL)
-- Course: CSFS3008P Backend Development
-- Run: psql -d student_management -f crud-operations.sql
-- ============================================================

-- ===== SETUP: Create tables =====
CREATE TABLE IF NOT EXISTS branches (
    id   SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS students (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(100) NOT NULL,
    email           VARCHAR(150) UNIQUE NOT NULL,
    branch          VARCHAR(50)  NOT NULL,
    enrollment_date DATE         DEFAULT CURRENT_DATE,
    created_at      TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS courses (
    id         SERIAL PRIMARY KEY,
    title      VARCHAR(200) NOT NULL,
    credits    INTEGER      NOT NULL CHECK (credits BETWEEN 1 AND 6),
    department VARCHAR(50)  NOT NULL
);

CREATE TABLE IF NOT EXISTS enrollments (
    id         SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    course_id  INTEGER REFERENCES courses(id)  ON DELETE CASCADE,
    enrolled_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(student_id, course_id)
);

-- ===== CREATE (INSERT) =====

-- Simple insert
INSERT INTO students (name, email, branch, enrollment_date) VALUES
  ('Aarav Sharma',  'aarav@upes.ac.in',   'CSE', '2024-08-01'),
  ('Diya Patel',    'diya@upes.ac.in',    'ECE', '2024-08-01'),
  ('Rohan Verma',   'rohan@upes.ac.in',   'IT',  '2024-08-01'),
  ('Priya Nair',    'priya@upes.ac.in',   'CSE', '2024-08-15'),
  ('Kabir Singh',   'kabir@upes.ac.in',   'ME',  '2023-12-01'),
  ('Meera Joshi',   'meera@upes.ac.in',   'CSE', '2024-01-10');

-- INSERT with RETURNING (gets back the generated id)
INSERT INTO students (name, email, branch)
VALUES ('Vikram Das', 'vikram@upes.ac.in', 'IT')
RETURNING id, name, email, branch;

INSERT INTO courses (title, credits, department) VALUES
  ('Backend Development',     4, 'CSE'),
  ('Data Structures',         3, 'CSE'),
  ('Digital Electronics',     3, 'ECE'),
  ('Database Management',     3, 'IT'),
  ('Engineering Mathematics', 4, 'ME');

-- ===== READ (SELECT) =====

-- All students
SELECT * FROM students;

-- Filter by branch
SELECT * FROM students WHERE branch = 'CSE';

-- Multiple conditions
SELECT * FROM students
WHERE branch = 'CSE'
  AND enrollment_date > '2024-01-01';

-- Enrolled after August 2024
SELECT name, email, branch, enrollment_date
FROM students
WHERE enrollment_date > '2024-08-01'
ORDER BY enrollment_date ASC;

-- Sorting
SELECT * FROM students ORDER BY name ASC;
SELECT * FROM students ORDER BY enrollment_date DESC;

-- Pagination (Page 1, 3 per page)
SELECT * FROM students ORDER BY name ASC LIMIT 3 OFFSET 0;
-- Page 2:
SELECT * FROM students ORDER BY name ASC LIMIT 3 OFFSET 3;

-- Aggregation: count students per branch
SELECT branch, COUNT(*) AS student_count
FROM students
GROUP BY branch
ORDER BY student_count DESC;

-- Students enrolled in more than 1 course
SELECT s.name, COUNT(e.course_id) AS course_count
FROM students s
JOIN enrollments e ON s.id = e.student_id
GROUP BY s.id, s.name
HAVING COUNT(e.course_id) > 1;

-- ===== UPDATE =====

-- Full update
UPDATE students
SET branch = 'ECE', email = 'aarav_updated@upes.ac.in'
WHERE id = 1;

-- Partial update
UPDATE students SET branch = 'IT' WHERE name = 'Priya Nair';

-- UPDATE with RETURNING
UPDATE students
SET branch = 'CSE'
WHERE id = 2
RETURNING id, name, branch;

-- ===== DELETE =====

-- Delete by condition
DELETE FROM students WHERE name = 'Vikram Das';

-- DELETE with RETURNING
DELETE FROM students
WHERE enrollment_date < '2024-01-01'
RETURNING id, name, email;

-- ===== EXERCISE QUERIES =====

-- 1. Find all students enrolled after August 2024
SELECT name, email, branch, enrollment_date
FROM students
WHERE enrollment_date > '2024-08-01';

-- 2. Count students in each branch
SELECT branch, COUNT(*) AS total
FROM students
GROUP BY branch
ORDER BY total DESC;

-- 3. Find students in more than 3 courses (requires enrollment data)
SELECT s.name, COUNT(e.course_id) AS courses_enrolled
FROM students s
JOIN enrollments e ON s.id = e.student_id
GROUP BY s.id, s.name
HAVING COUNT(e.course_id) > 3;

-- ===== Verify final state =====
SELECT * FROM students ORDER BY id;
SELECT * FROM courses  ORDER BY id;
