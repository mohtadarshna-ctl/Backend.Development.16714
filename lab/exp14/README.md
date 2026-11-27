# Experiment 14 – PostgreSQL & MongoDB: Relational vs Document Databases

## Course Outcome
CO3 – Work with relational and document databases

## Objective
- Create a PostgreSQL database and perform CRUD operations
- Create a MongoDB collection and perform CRUD operations
- Compare PostgreSQL (relational) vs MongoDB (document) for the same use case

## Tools Required
- PostgreSQL (`psql`)
- MongoDB (`mongosh`)
- VS Code or any terminal

---

## Module 1 — Installing PostgreSQL

### macOS (Homebrew)
```bash
brew install postgresql@15
brew services start postgresql@15
psql postgres
```

### Windows (WSL / Ubuntu)
```bash
sudo apt update && sudo apt install postgresql postgresql-contrib
sudo service postgresql start
sudo -u postgres psql
```

---

## Module 2 — psql Meta-Commands Reference

| Command | Description |
|---------|-------------|
| `\q` | Quit psql |
| `\l` | List all databases |
| `\c dbname` | Connect to database |
| `\dt` | List tables in current DB |
| `\d tablename` | Describe table schema |
| `\du` | List users/roles |
| `\?` | Help for meta-commands |
| `\h SELECT` | SQL help |
| `\i file.sql` | Execute SQL file |

---

## Module 3 — PostgreSQL CRUD

```sql
-- Create database
CREATE DATABASE student_management;
\c student_management

-- Create table
CREATE TABLE students (
    id               SERIAL PRIMARY KEY,
    name             VARCHAR(100) NOT NULL,
    branch           VARCHAR(50)  NOT NULL,
    email            VARCHAR(150) UNIQUE NOT NULL,
    enrollment_date  DATE         DEFAULT CURRENT_DATE
);

-- INSERT — 5 records
INSERT INTO students (name, branch, email, enrollment_date) VALUES
  ('Aarav Sharma',  'CSE', 'aarav@example.com',  '2024-01-15'),
  ('Meera Patel',   'IT',  'meera@example.com',  '2024-02-10'),
  ('Kabir Singh',   'CSE', 'kabir@example.com',  '2023-12-01'),
  ('Priya Nair',    'ECE', 'priya@example.com',  '2024-03-20'),
  ('Rohan Verma',   'IT',  'rohan@example.com',  '2023-11-05');

-- SELECT — All students
SELECT * FROM students;

-- SELECT — CSE branch only
SELECT * FROM students WHERE branch = 'CSE';

-- SELECT — Enrolled after Jan 2024
SELECT * FROM students WHERE enrollment_date > '2024-01-01';

-- UPDATE — Change Priya's branch
UPDATE students SET branch = 'CSE' WHERE name = 'Priya Nair';

-- DELETE — Remove Rohan
DELETE FROM students WHERE name = 'Rohan Verma';

-- GROUP BY Aggregation
SELECT branch, COUNT(*) AS total FROM students GROUP BY branch;

-- Dump & restore
-- pg_dump student_management > backup.sql
-- psql student_management < backup.sql
```

---

## Module 4 — MongoDB CRUD

```js
// Connect
mongosh

// Use/create database
use student_management

// INSERT
db.students.insertMany([
  { id: 101, name: "Aarav Sharma",  course: "B.Tech CSE", email: "aarav@example.com",  enrolledOn: new Date("2024-01-15") },
  { id: 102, name: "Meera Patel",   course: "B.Tech IT",  email: "meera@example.com",  enrolledOn: new Date("2024-02-10") },
  { id: 103, name: "Kabir Singh",   course: "B.Tech CSE", email: "kabir@example.com",  enrolledOn: new Date("2023-12-01") }
])

// FIND — All
db.students.find().pretty()

// FIND — CSE
db.students.find({ course: "B.Tech CSE" })

// UPDATE
db.students.updateOne({ name: "Meera Patel" }, { $set: { course: "B.Tech CSE" } })

// DELETE
db.students.deleteOne({ name: "Kabir Singh" })

// COUNT
db.students.countDocuments()
```

---

## Module 5 — PostgreSQL JSONB vs MongoDB

```sql
-- Add JSONB column to students table
ALTER TABLE students ADD COLUMN metadata JSONB;

-- Insert JSONB data
UPDATE students
SET metadata = '{"semester": 5, "cgpa": 8.9, "hostel": true}'::jsonb
WHERE name = 'Aarav Sharma';

-- Query JSONB
SELECT name, metadata->>'cgpa' AS cgpa FROM students WHERE metadata->>'hostel' = 'true';

-- Containment operator
SELECT * FROM students WHERE metadata @> '{"cgpa": 8.9}'::jsonb;

-- GIN Index for performance
CREATE INDEX idx_students_metadata ON students USING GIN(metadata);
```

---

## Comparison: PostgreSQL vs MongoDB

| Feature | PostgreSQL (Relational) | MongoDB (Document) |
|---------|-------------------------|-------------------|
| Schema | Fixed (DDL required) | Flexible (schema-less) |
| Query language | SQL | MQL (MongoDB Query Language) |
| Joins | Yes (`JOIN`) | Embedding / `$lookup` |
| ACID | Full ACID | ACID (from v4.0) |
| JSON support | `JSONB` column | Native BSON/JSON |
| Best for | Structured, relational data | Hierarchical, variable data |

## Source
[Exp 14 – PostgreSQL](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2014%20(Optional)%20Postgresql.md)
