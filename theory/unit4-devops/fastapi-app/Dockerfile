# Dockerfile — FastAPI (Unit 4: Docker Containerization)
# Build:  docker build -t student-api-fastapi:1.0 .
# Run:    docker run -d --name student-fastapi -p 8000:8000 student-api-fastapi:1.0
# Test:   curl http://localhost:8000/health

FROM python:3.12-slim

# Set working directory inside container
WORKDIR /app

# Copy and install dependencies first (layer caching)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY main.py .

# Document which port the app listens on (does NOT publish the port)
EXPOSE 8000

# Start the app — bind to 0.0.0.0 so Docker can route traffic in
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
