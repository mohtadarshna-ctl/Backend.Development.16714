# Experiment 13A – MongoDB, Mongoose & Express: User Registration & Login

## Course Outcome
CO3 – Build server-side applications with database integration

## Prerequisites
- Node.js installed
- MongoDB running locally (`mongod`) **or** a MongoDB Atlas account
- Basic JavaScript knowledge

## Project Structure
```
exp13A/
├── server.js       # Express server + Mongoose models + routes
└── package.json    # NPM dependencies
```

## Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Option A: Local MongoDB
mongod  # In a separate terminal
npm start

# 2. Option B: MongoDB Atlas
MONGO_URI="mongodb+srv://user:pass@cluster.mongodb.net/userdb" npm start
```

Then open: http://localhost:3000

## Mongoose Schema
```js
const userSchema = new mongoose.Schema({
  username:  { type: String, required: true, unique: true },
  email:     { type: String, required: true, unique: true },
  password:  { type: String, required: true },   // ⚠️ hash with bcrypt in production!
  createdAt: { type: Date, default: Date.now }
});
```

## Routes
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Home — Sign Up & Login forms |
| POST | `/signup` | Create new user |
| POST | `/login` | Authenticate user |
| GET | `/users` | List all users (HTML) |
| GET | `/api/users` | List all users (JSON) |

## Mongoose Methods Used
| Method | Purpose |
|--------|---------|
| `new User({...}).save()` | Insert document |
| `User.find({}, {password:0})` | Find all, exclude password |
| `User.findOne({ username })` | Find single document |
| Error code `11000` | Handle duplicate key |

## ⚠️ Security Note
This demo uses **plaintext passwords** for simplicity.  
In production always use `bcrypt`:
```bash
npm install bcrypt
# Then: const hashed = await bcrypt.hash(password, 10);
```

## Source
[Exp 13A – MongoDB, Mongoose & Express](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2013%20A%20MongoDB,%20Mongoose,%20and%20Express%20User%20registration%20and%20login%20system.md)
