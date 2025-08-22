# Step 1: Build Angular App
FROM node:20-alpine AS build
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build -- --configuration production

# Step 2: Serve with Nginx
FROM nginx:alpine
COPY --from=build /app/dist/contact-ui /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
