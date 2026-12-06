# Development container: docker compose up
FROM node:24-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci || npm install
COPY . .
EXPOSE 4321
CMD ["npm", "run", "dev"]
