# ============================================================
# main.py — Unit 1: RESTful APIs with FastAPI
# L05: RESTful APIs and FastAPI
# Course: CSFS3008P Backend Development
# ============================================================

from fastapi import FastAPI, HTTPException, Query
import uvicorn
from pydantic import BaseModel
from typing import Optional, List

# ===== App Setup =====
app = FastAPI(
    title="Student Management API",
    description="RESTful API built with FastAPI — CSFS3008P Unit 1 (L05)",
    version="1.0.0"
)

# ===== Models =====
class StudentCreate(BaseModel):
    name:   str
    branch: str

class Student(StudentCreate):
    id: int

# ===== In-memory data store =====
students: List[Student] = [
    Student(id=1, name="Aarav",  branch="CSE"),
    Student(id=2, name="Diya",   branch="ECE"),
    Student(id=3, name="Rohan",  branch="IT"),
]
next_id = 4

# ===== REST Endpoints — Full CRUD =====

# GET all students (with optional branch filter)
@app.get("/students", response_model=List[Student], summary="List all students")
def list_students(branch: Optional[str] = Query(None, description="Filter by branch")):
    """
    Retrieve all students. Optionally filter by branch.
    Example: GET /students?branch=CSE
    """
    if branch:
        return [s for s in students if s.branch.upper() == branch.upper()]
    return students

# GET single student by ID
@app.get("/students/{student_id}", response_model=Student, summary="Get student by ID")
def get_student(student_id: int):
    """
    Retrieve a single student by their ID.
    Returns 404 if not found.
    """
    for s in students:
        if s.id == student_id:
            return s
    raise HTTPException(status_code=404, detail=f"Student with id={student_id} not found")

# POST create student
@app.post("/students", response_model=Student, status_code=201, summary="Create student")
def create_student(data: StudentCreate):
    """
    Create a new student.
    Returns 201 Created with the new student object.
    """
    global next_id
    new = Student(id=next_id, **data.model_dump())
    students.append(new)
    next_id += 1
    return new

# PUT update student (full replacement)
@app.put("/students/{student_id}", response_model=Student, summary="Update student")
def update_student(student_id: int, data: StudentCreate):
    """
    Fully update a student by ID (idempotent).
    Returns 404 if student does not exist.
    """
    for i, s in enumerate(students):
        if s.id == student_id:
            updated = Student(id=student_id, **data.model_dump())
            students[i] = updated
            return updated
    raise HTTPException(status_code=404, detail=f"Student with id={student_id} not found")

# DELETE student
@app.delete("/students/{student_id}", status_code=204, summary="Delete student")
def delete_student(student_id: int):
    """
    Delete a student by ID.
    Returns 204 No Content on success, 404 if not found.
    """
    for i, s in enumerate(students):
        if s.id == student_id:
            students.pop(i)
            return
    raise HTTPException(status_code=404, detail=f"Student with id={student_id} not found")

# GET root
@app.get("/", summary="API info")
def root():
    return {
        "api":     "Student Management API",
        "version": "1.0.0",
        "docs":    "/docs",
        "redoc":   "/redoc",
        "status":  "running"
    }

# GET health check
@app.get("/health", summary="Health check")
def health():
    return {"status": "healthy", "students_count": len(students)}

# ============================================================
# COURSE EXERCISE: Build a Course resource
# Fields: id, title, credits, department
# GET /courses, GET /courses/{id}, POST, PUT, DELETE
# GET /courses?department=CSE
# ============================================================

class CourseCreate(BaseModel):
    title:      str
    credits:    int
    department: str

class Course(CourseCreate):
    id: int

courses: List[Course] = [
    Course(id=1, title="Backend Development",  credits=4, department="CSE"),
    Course(id=2, title="Data Structures",       credits=3, department="CSE"),
    Course(id=3, title="Digital Electronics",   credits=3, department="ECE"),
    Course(id=4, title="Database Management",   credits=3, department="IT"),
]
next_course_id = 5

@app.get("/courses", response_model=List[Course], summary="List courses")
def list_courses(department: Optional[str] = Query(None)):
    if department:
        return [c for c in courses if c.department.upper() == department.upper()]
    return courses

@app.get("/courses/{course_id}", response_model=Course)
def get_course(course_id: int):
    for c in courses:
        if c.id == course_id:
            return c
    raise HTTPException(status_code=404, detail="Course not found")

@app.post("/courses", response_model=Course, status_code=201)
def create_course(data: CourseCreate):
    global next_course_id
    new = Course(id=next_course_id, **data.model_dump())
    courses.append(new)
    next_course_id += 1
    return new

@app.put("/courses/{course_id}", response_model=Course)
def update_course(course_id: int, data: CourseCreate):
    for i, c in enumerate(courses):
        if c.id == course_id:
            updated = Course(id=course_id, **data.model_dump())
            courses[i] = updated
            return updated
    raise HTTPException(status_code=404, detail="Course not found")

@app.delete("/courses/{course_id}", status_code=204)
def delete_course(course_id: int):
    for i, c in enumerate(courses):
        if c.id == course_id:
            courses.pop(i)
            return
    raise HTTPException(status_code=404, detail="Course not found")

# ============================================================
# Run with: uvicorn main:app --reload --port 5000
# Then open: http://localhost:5000/docs  (Swagger UI)
#            http://localhost:5000/redoc (ReDoc)
# ============================================================
if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=5000, reload=True)
