# Assignment 02 — PostgreSQL as SQL + NoSQL: Working with JSONB

## Course
CSFS3008P — Backend Development | Unit 2

## Learning Objective
Understand how PostgreSQL's `jsonb` type lets a single relational database act as both a **SQL** and a **NoSQL (document-style)** engine, and evaluate where it can substitute for MongoDB.

## Files
| File | Description |
|------|-------------|
| `queries.sql` | Complete PostgreSQL JSONB hands-on (Tasks 1–6) |
| `mongodb-equivalent.js` | Task 7 — MongoDB equivalent of same queries |

## How to Run

### PostgreSQL
```bash
# Start psql
psql postgres

# Create and connect to database
CREATE DATABASE product_catalog;
\c product_catalog

# Run the SQL file
\i queries.sql
```

### MongoDB (Task 7)
```bash
# Start mongosh and pipe the script
mongosh < mongodb-equivalent.js
```

---

## Part A — Conceptual Answers (Summary)

### 1. `jsonb` vs `json` in PostgreSQL
- `json` stores raw text, re-parses on every access
- `jsonb` stores binary (decomposed), faster to query/index, supports GIN indexing
- Write speed: `json` slightly faster (no parsing); Query speed: `jsonb` much faster

### 2. SQL + NoSQL in One Table
```sql
CREATE TABLE products (
    id       INTEGER PRIMARY KEY,
    name     VARCHAR(100) NOT NULL,    -- strict typed
    price    NUMERIC(10,2) NOT NULL,   -- strict typed
    attributes JSONB                   -- flexible NoSQL document
);
```

### 3. JSONB Operators
| Operator | Example | Returns | Type |
|----------|---------|---------|------|
| `->` | `attributes->'ram_gb'` | `16` | JSONB |
| `->>` | `attributes->>'ram_gb'` | `'16'` | TEXT |
| `@>` | `attributes @> '{"wireless":true}'` | boolean | containment |
| `?` | `attributes ? 'author'` | boolean | key exists |

`->` returns JSONB (use for further chaining); `-->>` returns TEXT (use for comparison).

### 4. GIN Index Performance
- **Speeds up:** `@>`, `?`, `?|`, `?&` operators
- **Does NOT help:** `ORDER BY`, `LIKE` on extracted text, arithmetic comparisons

### 5. PostgreSQL+jsonb vs MongoDB
| Use PostgreSQL+jsonb when | Use MongoDB when |
|--------------------------|-----------------|
| You need SQL JOINs + flexible columns | Pure document workloads, hierarchical data |
| Full ACID transactions across tables | Native horizontal sharding needed |
| Mixed structured + variable data | Schema-less design is a core requirement |
| Team already uses PostgreSQL | Real-time analytics on large unstructured data |

---

## Part B — Task Summary

| Task | Description |
|------|-------------|
| 1 | Create `products` table with `JSONB` column |
| 2 | Insert 5 products across 3 categories |
| 3 | Filter by category-specific attributes |
| 4 | Containment queries (`@>`) and key-existence (`?`) |
| 5 | Update JSONB with `\|\|` merge operator |
| 6 | GIN index + `EXPLAIN ANALYZE` comparison |
| 7 | MongoDB equivalent in `mongosh` |

## Submission
Submit as: `<roll_number>_assignment2.md` in the Theory folder.

## Source
[Assignment 2 — PostgreSQL JSONB](https://upessocs.github.io/Lectures/Backend%20Development/Theory/Assignment%202.md)
