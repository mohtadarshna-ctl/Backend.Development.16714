// ============================================================
// script2.js — Exp 05: String Methods + Array & Object CRUD
// Task 2
// ============================================================

// --- String Methods ---
const course = "Backend Development CSFS3008P";
console.log("Original:", course);
console.log("Uppercase:", course.toUpperCase());
console.log("Lowercase:", course.toLowerCase());
console.log("Split by space:", course.split(" "));
console.log("Includes 'Backend':", course.includes("Backend"));
console.log("Starts with 'Back':", course.startsWith("Back"));
console.log("Replace:", course.replace("Backend", "Full-Stack"));
console.log("Slice (0–7):", course.slice(0, 7));
console.log("Trim:", "   hello   ".trim());

// --- Array CRUD ---
const marks = [85, 92, 78, 95, 88];
console.log("\n--- Array CRUD ---");
// Create
marks.push(99);
console.log("After push:", marks);
// Read
console.log("Index 2:", marks[2]);
// Update
marks[0] = 90;
console.log("After update index 0:", marks);
// Delete
marks.splice(2, 1);
console.log("After splice (remove index 2):", marks);

// --- Object CRUD ---
const book = { title: "JS for Beginners", author: "John Doe" };
console.log("\n--- Object CRUD ---");
// Add
book.year = 2023;
book.pages = 320;
console.log("After add:", book);
// Read
console.log("Title:", book.title);
// Update
book.author = "Jane Smith";
console.log("After update author:", book);
// Delete
delete book.pages;
console.log("After delete pages:", book);
// Iterate
console.log("Keys:", Object.keys(book));
console.log("Values:", Object.values(book));
console.log("Entries:", Object.entries(book));
