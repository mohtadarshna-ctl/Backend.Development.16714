// ============================================================
// library.js — Exp 05: PBL — Library Management System
// ============================================================

// Library as an array of book objects
const library = [];

function addBook(title, author, year = "Unknown") {
  const id = library.length + 1;
  const book = { id, title, author, year };
  library.push(book);
  console.log(`✅ Added: "${title}" by ${author}`);
  return book;
}

function findBook(title) {
  const found = library.find(b => b.title.toLowerCase() === title.toLowerCase());
  if (found) {
    console.log(`📖 Found: ID=${found.id}, "${found.title}" by ${found.author} (${found.year})`);
  } else {
    console.log(`❌ Book not found: "${title}"`);
  }
  return found || null;
}

function listBooks() {
  console.log("\n📚 Library Collection:");
  if (library.length === 0) {
    console.log("  (empty)");
    return;
  }
  library.forEach(b => console.log(`  [${b.id}] "${b.title}" — ${b.author} (${b.year})`));
}

function removeBook(title) {
  const idx = library.findIndex(b => b.title.toLowerCase() === title.toLowerCase());
  if (idx !== -1) {
    const removed = library.splice(idx, 1)[0];
    console.log(`🗑️  Removed: "${removed.title}"`);
  } else {
    console.log(`❌ Cannot remove — not found: "${title}"`);
  }
}

// Test
addBook("JavaScript: The Good Parts", "Douglas Crockford", 2008);
addBook("You Don't Know JS", "Kyle Simpson", 2015);
addBook("Eloquent JavaScript", "Marijn Haverbeke", 2018);
addBook("Clean Code", "Robert C. Martin", 2008);

listBooks();
findBook("Clean Code");
findBook("Harry Potter");
removeBook("You Don't Know JS");
listBooks();

console.log("\nTotal books:", library.length);
