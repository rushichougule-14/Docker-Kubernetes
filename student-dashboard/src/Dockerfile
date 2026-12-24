# Stage 1: Build Angular application
FROM node:16-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy Angular source code
COPY . .

# Generate production build
RUN npm run build -- --configuration production


# Stage 2: Serve Angular using Nginx
FROM nginx:alpine

# Copy Angular production files
COPY --from=build /app/dist/student-dashboard /usr/share/nginx/html

# Expose Nginx port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]