# Multi-stage Dockerfile for building the Vite React app and serving with nginx
# Build stage
FROM node:18-alpine AS build
WORKDIR /app

# Install dependencies (use package-lock / npm ci for reproducible builds if present)
COPY package*.json ./
RUN npm ci

# Copy source and build
COPY . .
RUN npm run build

# Production stage
FROM nginx:stable-alpine AS production
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
