# Dockerfile — Express.js (Unit 4: Docker Containerization)
# Build:  docker build -t student-api-express:1.0 .
# Run:    docker run -d --name student-express -p 3000:3000 student-api-express:1.0
# Test:   curl http://localhost:3000/health

FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy package files first (layer caching — only re-runs npm install if these change)
COPY package*.json ./
RUN npm install --omit=dev

# Copy application code
COPY server.js .

# Document port
EXPOSE 3000

# Start the app
CMD ["npm", "start"]
