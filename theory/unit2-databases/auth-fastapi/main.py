# ============================================================
# auth_fastapi/main.py — Unit 2: JWT Authentication with FastAPI
# L20: Authentication Mechanisms
# Course: CSFS3008P Backend Development
# Install: pip install fastapi uvicorn python-jose[cryptography] passlib[bcrypt] python-multipart
# Run: uvicorn main:app --reload --port 5001
# ============================================================

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
from typing import Optional, List

# ===== Config =====
SECRET_KEY  = "csfs3008p-fastapi-secret-change-in-production"
ALGORITHM   = "HS256"
EXPIRE_MINS = 30

app         = FastAPI(title="JWT Auth API — Unit 2 L20", version="1.0.0")
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
oauth2      = OAuth2PasswordBearer(tokenUrl="/login")

# ===== Models =====

class UserRegister(BaseModel):
    name:     str
    email:    str
    password: str
    role:     str = "user"

class UserResponse(BaseModel):
    id:    int
    name:  str
    email: str
    role:  str

class Token(BaseModel):
    access_token: str
    token_type:   str
    expires_in:   str

class TokenData(BaseModel):
    id:    Optional[int]  = None
    email: Optional[str]  = None
    role:  Optional[str]  = None

# ===== In-memory user store =====
users_db: List[dict] = []

# ===== Helpers =====

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    to_encode = data.copy()
    expire    = datetime.utcnow() + (expires_delta or timedelta(minutes=15))
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

def get_user_by_email(email: str) -> Optional[dict]:
    return next((u for u in users_db if u["email"] == email), None)

# ===== Dependency: get current user from JWT =====

async def get_current_user(token: str = Depends(oauth2)) -> dict:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload    = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_email = payload.get("sub")
        if user_email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = get_user_by_email(user_email)
    if user is None:
        raise credentials_exception
    return user

async def require_admin(current_user: dict = Depends(get_current_user)) -> dict:
    if current_user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user

# ===== Public Routes =====

@app.get("/", summary="API info")
def root():
    return {"api": "JWT Auth API", "docs": "/docs", "status": "running"}

@app.post("/register", response_model=UserResponse, status_code=201, summary="Register user")
def register(data: UserRegister):
    """Register a new user (password is bcrypt-hashed)."""
    if get_user_by_email(data.email):
        raise HTTPException(status_code=409, detail="Email already registered")
    user = {
        "id":       len(users_db) + 1,
        "name":     data.name,
        "email":    data.email,
        "password": hash_password(data.password),
        "role":     data.role
    }
    users_db.append(user)
    return UserResponse(**user)

@app.post("/login", response_model=Token, summary="Login and get JWT")
def login(form: OAuth2PasswordRequestForm = Depends()):
    """
    Login with email (username field) + password.
    Returns a Bearer JWT token valid for 30 minutes.
    """
    user = get_user_by_email(form.username)   # OAuth2 uses 'username' field
    if not user or not verify_password(form.password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"}
        )
    token = create_access_token(
        data={"sub": user["email"], "id": user["id"], "role": user["role"]},
        expires_delta=timedelta(minutes=EXPIRE_MINS)
    )
    return Token(access_token=token, token_type="bearer", expires_in=f"{EXPIRE_MINS} minutes")

# ===== Protected Routes =====

@app.get("/profile", response_model=UserResponse, summary="Get own profile (requires JWT)")
def profile(current_user: dict = Depends(get_current_user)):
    """Returns the authenticated user's profile."""
    return UserResponse(**current_user)

@app.get("/admin/users", response_model=List[UserResponse], summary="Admin: list all users")
def admin_users(admin: dict = Depends(require_admin)):
    """Admin-only: list all registered users."""
    return [UserResponse(**u) for u in users_db]

@app.delete("/users/{user_id}", status_code=204, summary="Delete user (self or admin)")
def delete_user(user_id: int, current_user: dict = Depends(get_current_user)):
    """Delete a user. Admins can delete anyone; users can only delete themselves."""
    if current_user["role"] != "admin" and current_user["id"] != user_id:
        raise HTTPException(status_code=403, detail="You can only delete your own account")
    idx = next((i for i, u in enumerate(users_db) if u["id"] == user_id), None)
    if idx is None:
        raise HTTPException(status_code=404, detail="User not found")
    users_db.pop(idx)

# ===== Dev helper: register an admin on startup =====
@app.on_event("startup")
def seed_admin():
    admin = {
        "id":       1,
        "name":     "Admin",
        "email":    "admin@upes.ac.in",
        "password": hash_password("admin123"),
        "role":     "admin"
    }
    users_db.append(admin)
    print("🔑 Admin seeded: admin@upes.ac.in / admin123")

# ============================================================
# Run: uvicorn main:app --reload --port 5001
# Test: open http://localhost:5001/docs
#
# 1. POST /register  → create user
# 2. POST /login     → get token (use email as 'username' in Swagger)
# 3. Click Authorize → paste token
# 4. GET  /profile   → see your info
# 5. GET  /admin/users (login as admin@upes.ac.in / admin123 first)
# ============================================================
