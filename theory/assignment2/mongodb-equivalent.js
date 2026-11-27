// ============================================================
// mongodb-equivalent.js — Assignment 2: Task 7
// MongoDB equivalent of the PostgreSQL JSONB queries
// Run with: mongosh < mongodb-equivalent.js
// ============================================================

// Use the student_management database
use("product_catalog");

// ===== Insert 5 products (equivalent of Task 2) =====
db.products.insertMany([
  {
    name: "Clean Code",
    category: "book",
    price: 499.00,
    attributes: { author: "Robert C. Martin", pages: 464, language: "English" }
  },
  {
    name: "JavaScript: Good Parts",
    category: "book",
    price: 399.00,
    attributes: { author: "Douglas Crockford", pages: 172, language: "English" }
  },
  {
    name: "MacBook Pro 14",
    category: "laptop",
    price: 149999.00,
    attributes: { ram_gb: 16, cpu: "M3 Pro", storage_gb: 512, display_inch: 14.2 }
  },
  {
    name: "Dell XPS 15",
    category: "laptop",
    price: 89999.00,
    attributes: { ram_gb: 32, cpu: "Intel i7-13700H", storage_gb: 1024, display_inch: 15.6 }
  },
  {
    name: "Wireless Mouse",
    category: "accessory",
    price: 1299.00,
    attributes: { color: "Black", wireless: true, dpi: 1600, battery: "AA" }
  }
]);

// ===== Task 3 Equivalent Queries =====

// Books by specific author
print("--- Books by Martin ---");
db.products.find(
  { category: "book", "attributes.author": /Martin/ },
  { name: 1, "attributes.author": 1, "attributes.pages": 1, _id: 0 }
).toArray().forEach(p => printjson(p));

// Laptops with >=16GB RAM
print("--- Laptops with >=16GB RAM ---");
db.products.find(
  { category: "laptop", "attributes.ram_gb": { $gte: 16 } },
  { name: 1, "attributes.cpu": 1, "attributes.ram_gb": 1, _id: 0 }
).toArray().forEach(p => printjson(p));

// Wireless accessories
print("--- Wireless Accessories ---");
db.products.find(
  { category: "accessory", "attributes.wireless": true },
  { name: 1, "attributes.color": 1, "attributes.dpi": 1, _id: 0 }
).toArray().forEach(p => printjson(p));

// ===== Task 4 Equivalent (containment-style) =====
// MongoDB uses dot notation instead of @>
print("--- Products where wireless=true ---");
db.products.find({ "attributes.wireless": true }, { name: 1, _id: 0 }).toArray();

print("--- Products where language='English' ---");
db.products.find({ "attributes.language": "English" }, { name: 1, _id: 0 }).toArray();

// ===== Task 5 Equivalent (update without schema change) =====
// MongoDB $set adds/updates a field inside a nested document
db.products.updateOne(
  { name: "Wireless Mouse" },
  { $set: { "attributes.discount_pct": 10 } }
);
print("--- After update: Wireless Mouse ---");
db.products.findOne({ name: "Wireless Mouse" });

// ===== Index (equivalent of GIN index) =====
// MongoDB: create a wildcard index on the attributes subdocument
db.products.createIndex({ "attributes.$**": 1 });
// Or a specific index on one attribute
db.products.createIndex({ "attributes.ram_gb": 1 });

print("--- Indexes ---");
db.products.getIndexes().forEach(i => printjson(i));

/*
  ============================================================
  COMPARISON: PostgreSQL JSONB vs MongoDB

  Feature              | PostgreSQL JSONB         | MongoDB
  ---------------------|--------------------------|---------------------------
  Schema               | Table + jsonb column     | Flexible document
  Query syntax         | SQL + operators (->,->>)  | MQL dot notation
  Filtering            | WHERE attributes @> ...  | .find({"key": value})
  Index                | GIN index                | Wildcard / field index
  Update nested field  | attributes || '{"k":v}'  | $set: {"attributes.k": v}
  Transactions         | Full ACID (SQL)          | Multi-doc ACID (from v4.0)
  Joins                | Native SQL JOINs         | $lookup (less natural)
  Horizontal scaling   | Harder (Citus extension) | Native sharding
  Best for             | Mixed SQL+NoSQL in 1 DB  | Pure document workloads
  ============================================================
*/
