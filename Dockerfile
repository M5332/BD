# Build stage
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build -- --configuration production

# Serve stage
FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
# If your Angular project is not named "wedding-invite", change the path below
COPY --from=build /app/dist/wedding-invite/browser /usr/share/nginx/html
EXPOSE 80
