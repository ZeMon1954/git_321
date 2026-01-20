# Stage 1: Build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Stage 2: Production
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app ./

# โจทย์สั่ง: สร้าง logs dir ใน container [cite: 119]
RUN mkdir logs

# โจทย์สั่ง: เพิ่ม healthcheck เช็ค /api/demo [cite: 118]
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/api/demo || exit 1

CMD ["node", "server.js"]