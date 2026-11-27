# ============================================================
# django-setup/views.py — Unit 3: Django Framework
# L26: Django Framework (MVT Pattern)
# Course: CSFS3008P Backend Development
# ============================================================

"""
Django Student Management API — views.py

Setup commands:
  python -m venv venv && source venv/bin/activate
  pip install django
  django-admin startproject student_system
  cd student_system
  python manage.py startapp students
  python manage.py runserver

After creating the Student model (models.py) and running migrations:
  python manage.py makemigrations students
  python manage.py migrate
  python manage.py createsuperuser
"""

import json
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from django.shortcuts import get_object_or_404
from django.contrib.auth.decorators import login_required

# In-memory fallback (replace with ORM queries once model is set up)
_students = [
    {"id": 1, "name": "Aarav",  "branch": "CSE", "semester": 5},
    {"id": 2, "name": "Diya",   "branch": "ECE", "semester": 3},
    {"id": 3, "name": "Rohan",  "branch": "IT",  "semester": 7},
]
_next_id = 4


# ============================================================
# BASIC VIEW — Root endpoint (PBL Activity)
# ============================================================

def index(request):
    """
    GET /
    Returns API welcome message as JSON.
    Django equivalent of Express.js: app.get('/', ...)
    """
    return JsonResponse({
        "message": "Welcome to the Student Management API",
        "version": "1.0",
        "status":  "running",
        "framework": "Django",
        "pattern": "MVT (Model-View-Template)"
    })


# ============================================================
# MVT Pattern Explained:
#   Model   → models.py  (data layer, ORM)
#   View    → views.py   (business logic — this file)
#   Template→ templates/ (HTML rendering — not used in API mode)
#
# Note: Django's "View" = MVC's Controller
#       Django's "Template" = MVC's View
# ============================================================


# ============================================================
# STUDENT VIEWS — in-memory CRUD (replace with ORM later)
# ============================================================

@csrf_exempt
@require_http_methods(["GET"])
def student_list(request):
    """
    GET /students/          → list all students
    GET /students/?branch=CSE → filter by branch
    """
    students = list(_students)   # copy
    branch   = request.GET.get("branch")
    if branch:
        students = [s for s in students if s["branch"].upper() == branch.upper()]
    sort_by = request.GET.get("sort")
    if sort_by in ("name", "id", "semester"):
        students.sort(key=lambda s: s[sort_by])
    return JsonResponse({"count": len(students), "students": students})


@csrf_exempt
@require_http_methods(["POST"])
def student_create(request):
    """
    POST /students/
    Body: {"name": "...", "branch": "...", "semester": ...}
    """
    global _next_id
    try:
        data     = json.loads(request.body)
        name     = data.get("name", "").strip()
        branch   = data.get("branch", "").strip()
        semester = int(data.get("semester", 1))
        if not name or not branch:
            return JsonResponse({"error": "name and branch are required"}, status=400)
        student = {"id": _next_id, "name": name, "branch": branch, "semester": semester}
        _students.append(student)
        _next_id += 1
        return JsonResponse({"message": "Student created", "student": student}, status=201)
    except (json.JSONDecodeError, ValueError) as e:
        return JsonResponse({"error": str(e)}, status=400)


@csrf_exempt
@require_http_methods(["GET", "PUT", "PATCH", "DELETE"])
def student_detail(request, student_id):
    """
    GET    /students/<id>/ → retrieve single student
    PUT    /students/<id>/ → full update
    PATCH  /students/<id>/ → partial update
    DELETE /students/<id>/ → delete
    """
    student = next((s for s in _students if s["id"] == student_id), None)
    if not student:
        return JsonResponse({"error": f"Student id={student_id} not found"}, status=404)

    if request.method == "GET":
        return JsonResponse(student)

    if request.method == "DELETE":
        _students.remove(student)
        return HttpResponse(status=204)

    try:
        data = json.loads(request.body)
    except json.JSONDecodeError as e:
        return JsonResponse({"error": str(e)}, status=400)

    if request.method == "PUT":
        student.update({
            "name":     data.get("name",     student["name"]),
            "branch":   data.get("branch",   student["branch"]),
            "semester": int(data.get("semester", student["semester"]))
        })
    elif request.method == "PATCH":
        for key in ("name", "branch", "semester"):
            if key in data:
                student[key] = data[key]

    return JsonResponse({"message": "Updated", "student": student})


# ============================================================
# ORM-BASED VIEWS (use these once Student model is created)
# ============================================================

"""
# models.py
from django.db import models

class Student(models.Model):
    name       = models.CharField(max_length=100)
    email      = models.EmailField(unique=True)
    branch     = models.CharField(max_length=50)
    semester   = models.IntegerField(default=1)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return f"{self.name} ({self.branch})"


# ORM-based views (import Student from .models)
from .models import Student

def orm_student_list(request):
    students = Student.objects.all()
    branch   = request.GET.get("branch")
    if branch:
        students = students.filter(branch__iexact=branch)
    data = list(students.values("id","name","email","branch","semester"))
    return JsonResponse({"count": len(data), "students": data})

def orm_student_detail(request, student_id):
    student = get_object_or_404(Student, pk=student_id)
    return JsonResponse({"id": student.id, "name": student.name,
                         "branch": student.branch, "semester": student.semester})
"""
