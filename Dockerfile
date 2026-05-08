# --- Stage 1: Build Stage ---
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Install dependencies first (for better caching)
COPY package*.json ./
RUN npm ci

# Copy source code and config
COPY . .

# Build the application
RUN npm run build

# --- Stage 2: Runtime Stage ---
FROM node:20-alpine

# Set environment
ENV NODE_ENV=production

# Install only production dependencies
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy only the necessary files from builder
COPY --from=builder /app/dist ./dist

# Create a non-root user for security
RUN adduser -D nestuser
USER nestuser

# Expose port (ensure it matches your APP_PORT env or 8002)
EXPOSE 8001

# Startup command
CMD ["node", "dist/main.js"]
