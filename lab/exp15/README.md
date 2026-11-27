# Experiment 15 – Django Todo App (v1 Basic + v2 Enhanced)

## Course Outcome
CO4 – Build web applications using Django framework

## Objective
- Install, set up, and build a To-Do application using Django and SQLite
- Implement full CRUD (Create, Read, Update/Toggle, Delete)
- Use Django Admin, Template Inheritance (`extends`, `include`), and Static Files

## Project Structure
```
exp15/
└── todo_project/
    ├── manage.py
    ├── db.sqlite3              (auto-created after migrate)
    ├── todo_project/
    │   ├── settings.py
    │   └── urls.py
    └── todo/
        ├── models.py           # Task model
        ├── views.py            # task_list, add_task, toggle_task, delete_task
        ├── urls.py             # URL patterns
        ├── admin.py            # TaskAdmin configuration
        ├── templates/todo/
        │   ├── base.html       # Template inheritance base
        │   ├── header.html     # Reusable header ({% include %})
        │   ├── footer.html     # Reusable footer ({% include %})
        │   ├── task_list.html  # Home page
        │   └── add_task.html   # Add task form
        └── static/todo/
            ├── css/style.css   # Styles ({% static %})
            ├── js/app.js       # JS enhancement
            └── images/         # logo.png placeholder
```

## Setup & Run

```bash
# 1. Create virtual environment
python3 -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate

# 2. Install Django
pip install django

# 3. Run migrations
cd todo_project
python manage.py makemigrations todo
python manage.py migrate

# 4. Create superuser (for Admin)
python manage.py createsuperuser

# 5. Start development server
python manage.py runserver
```

Then open: http://localhost:8000  
Admin panel: http://localhost:8000/admin

## URL Routes
| URL | View | Name |
|-----|------|------|
| `/` | `task_list` | `task_list` |
| `/add/` | `add_task` | `add_task` |
| `/toggle/<id>/` | `toggle_task` | `toggle_task` |
| `/delete/<id>/` | `delete_task` | `delete_task` |

## Template Inheritance
- `base.html` — Base template with `{% block content %}`, `{% block extra_css %}`, `{% block extra_js %}`
- `header.html` / `footer.html` — Included via `{% include 'todo/header.html' %}`
- `task_list.html` / `add_task.html` — Extend `base.html` via `{% extends 'todo/base.html' %}`

## Django Admin Configuration (`admin.py`)
```python
@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display  = ['title', 'completed', 'created_at']
    list_filter   = ['completed', 'created_at']
    search_fields = ['title']
    list_editable = ['completed']
```

## admin.py vs apps.py
| File | Purpose |
|------|---------|
| `admin.py` | Registers models with Django Admin site for CRUD via `/admin` |
| `apps.py` | Configures the app itself (name, label, signals, ready() hook) |

## extends vs include
| Tag | Purpose |
|-----|---------|
| `{% extends %}` | Inherit layout from a parent template |
| `{% include %}` | Insert a reusable partial template inline |

## Source
[Exp 15 v1 – Django Todo Basic](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2015%20Django%20Todo%20App%20v1%20Basic.md)  
[Exp 15 v2 – Django Todo Enhanced](https://upessocs.github.io/Lectures/Backend%20Development/Lab/Exp%2015%20Django%20Todo%20App%20v2.md)
