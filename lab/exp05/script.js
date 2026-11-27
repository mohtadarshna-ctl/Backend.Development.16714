// ============================================================
// script.js — Exp 05: JavaScript Arrays, Objects & Functions
// Task 1: Arrays, Objects, Functions
// ============================================================

// --- Arrays ---
const fruits = ["Apple", "Banana", "Cherry"];
fruits.push("Mango");
console.log("Fruits array:", fruits);
console.log("First fruit:", fruits[0]);
console.log("Array length:", fruits.length);

// --- Objects ---
const student = {
  name: "Aarav Sharma",
  rollNo: "16714",
  branch: "CSE",
  semester: 5,
  greet: function() {
    return `Hello, I am ${this.name} from ${this.branch}.`;
  }
};
console.log("Student:", student);
console.log(student.greet());

// --- Functions ---
function greet(name) {
  return `Welcome, ${name}! This is Experiment 05.`;
}
console.log(greet("Darshna"));

// Arrow function
const square = (n) => n * n;
console.log("Square of 7:", square(7));

// Higher-order function
const doubled = fruits.map(f => f.toUpperCase());
console.log("Doubled (uppercased):", doubled);

const longFruits = fruits.filter(f => f.length > 5);
console.log("Fruits with length > 5:", longFruits);

const fruitString = fruits.reduce((acc, f) => acc + ", " + f);
console.log("All fruits joined:", fruitString);
