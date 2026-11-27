// ============================================================
// crud-mongoose.js — Unit 2: CRUD with Mongoose (ODM)
// L16: CRUD Operations — MongoDB + Mongoose
// Course: CSFS3008P Backend Development
// Run: node crud-mongoose.js (requires MongoDB running)
// ============================================================

const mongoose = require("mongoose");

// ===== Connection =====
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/studentdb_unit2";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB:", MONGO_URI))
  .catch(err => { console.error("❌ Connection error:", err.message); process.exit(1); });

// ===== Schema & Model =====
const studentSchema = new mongoose.Schema({
  name:           { type: String,  required: true,  trim: true },
  email:          { type: String,  required: true,  unique: true, lowercase: true },
  branch:         { type: String,  required: true,  enum: ["CSE","ECE","IT","ME","CE"] },
  enrollmentDate: { type: Date,    default: Date.now },
  isActive:       { type: Boolean, default: true }
}, { timestamps: true });  // adds createdAt, updatedAt

const Student = mongoose.model("Student", studentSchema);

// ===== CRUD Operations =====

async function runDemo() {
  try {
    // Clear existing data
    await Student.deleteMany({});
    console.log("🗑️  Cleared existing students");

    // ─── CREATE ───
    console.log("\n📝 CREATE");
    const s1 = new Student({ name: "Aarav Sharma", email: "aarav@upes.ac.in", branch: "CSE", enrollmentDate: new Date("2024-08-01") });
    await s1.save();
    console.log("✅ Inserted:", s1.name);

    await Student.insertMany([
      { name: "Diya Patel",   email: "diya@upes.ac.in",   branch: "ECE", enrollmentDate: new Date("2024-08-01") },
      { name: "Rohan Verma",  email: "rohan@upes.ac.in",  branch: "IT",  enrollmentDate: new Date("2024-08-01") },
      { name: "Priya Nair",   email: "priya@upes.ac.in",  branch: "CSE", enrollmentDate: new Date("2024-08-15") },
      { name: "Kabir Singh",  email: "kabir@upes.ac.in",  branch: "ME",  enrollmentDate: new Date("2023-12-01") },
      { name: "Meera Joshi",  email: "meera@upes.ac.in",  branch: "CSE", enrollmentDate: new Date("2024-01-10") },
    ]);
    console.log("✅ Bulk inserted 5 more students");

    // ─── READ ───
    console.log("\n📖 READ");

    // All students
    const all = await Student.find();
    console.log(`All students (${all.length}):`, all.map(s => s.name));

    // Filter by branch
    const cse = await Student.find({ branch: "CSE" });
    console.log(`CSE students (${cse.length}):`, cse.map(s => s.name));

    // Filter + sort + projection
    const sorted = await Student.find({ branch: { $in: ["CSE","ECE"] } })
      .sort({ name: 1 })
      .select("name email branch")
      .limit(4);
    console.log("CSE+ECE sorted:", sorted.map(s => `${s.name} (${s.branch})`));

    // Pagination (page 1, 3 per page)
    const page = 1, perPage = 3;
    const paginated = await Student.find()
      .sort({ name: 1 })
      .skip((page - 1) * perPage)
      .limit(perPage);
    const total      = await Student.countDocuments();
    const totalPages = Math.ceil(total / perPage);
    console.log(`Page ${page}/${totalPages}:`, paginated.map(s => s.name));

    // Find one
    const found = await Student.findOne({ email: "aarav@upes.ac.in" });
    console.log("findOne:", found?.name);

    // ─── UPDATE ───
    console.log("\n✏️  UPDATE");

    // findOneAndUpdate — returns updated doc
    const updated = await Student.findOneAndUpdate(
      { email: "aarav@upes.ac.in" },
      { branch: "ECE" },
      { new: true, runValidators: true }  // new:true returns the updated doc
    );
    console.log("Updated branch:", updated?.name, "→", updated?.branch);

    // updateMany — multiple docs
    const result = await Student.updateMany(
      { branch: "ME" },
      { isActive: false }
    );
    console.log(`Deactivated ${result.modifiedCount} ME students`);

    // ─── DELETE ───
    console.log("\n🗑️  DELETE");

    // Delete one
    await Student.deleteOne({ email: "kabir@upes.ac.in" });
    console.log("Deleted Kabir");

    // Soft delete (mark isActive=false instead of removing)
    await Student.findOneAndUpdate(
      { name: "Meera Joshi" },
      { isActive: false },
      { new: true }
    );
    console.log("Soft-deleted Meera (isActive=false)");

    // Count active students
    const activeCount = await Student.countDocuments({ isActive: true });
    console.log(`Active students remaining: ${activeCount}`);

    // ─── ADVANCED FILTERS ───
    console.log("\n🔍 ADVANCED QUERIES");

    // $gt/$lt — enrolled after Aug 2024
    const recent = await Student.find({ enrollmentDate: { $gt: new Date("2024-08-01") } });
    console.log("Enrolled after Aug 2024:", recent.map(s => `${s.name} (${s.enrollmentDate.toDateString()})`));

    // $regex — name starts with vowel
    const vowelNames = await Student.find({ name: /^[AEIOU]/i }).select("name");
    console.log("Names starting with vowel:", vowelNames.map(s => s.name));

    console.log("\n✅ Mongoose CRUD demo complete!");

  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await mongoose.connection.close();
    console.log("🔌 Connection closed");
  }
}

runDemo();
