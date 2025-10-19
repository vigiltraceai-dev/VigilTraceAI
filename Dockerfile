# Use official Node LTS image
FROM node:22-slim

# Create app directory
WORKDIR /app

# Copy package metadata and install dependencies
COPY package*.json ./
RUN if [ -f package-lock.json ]; then npm ci --omit=dev; else npm install --omit=dev; fi


# Copy source code
COPY . .

# Set environment variables
ENV NODE_ENV=production
ENV PORT=8080

# Cloud Run listens on port 8080
EXPOSE 8080

# Non-root security
RUN useradd -m appuser
USER appuser

# Start application
CMD ["node", "index.js"]

