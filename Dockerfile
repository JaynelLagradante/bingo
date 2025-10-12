# --- STAGE 1: Angular Build ---
# Use a Node image that supports ARM64 architecture (RPi 5)
FROM node:20-alpine as builder

# Set the working directory inside the container
WORKDIR /app

# Copy dependency files (for faster caching)
COPY package.json package-lock.json ./

# Install dependencies. We use 'npm ci' for clean, faster installs if a lock file exists.
# The 'ng' binary is now in /app/node_modules/.bin/
RUN npm ci

# Copy all source files
COPY . .

# FIX: The 'npm run build' command is sufficient and recommended 
# because npm handles the path resolution to the local 'ng' binary.
# The previous attempt failed likely due to environment/shell nuances. 

# Build the Angular application for production
RUN npm run build -- --output-path=./dist/browser --configuration=production

# --- STAGE 2: Nginx Serving ---
# Use a lightweight Nginx image that supports ARM64
FROM nginx:alpine as production-stage

# ... rest of the file is unchanged ...
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist/browser /usr/share/nginx/html
EXPOSE 80