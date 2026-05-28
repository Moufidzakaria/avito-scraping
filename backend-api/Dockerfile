# 1. مرحلة البناء (Build Stage)
FROM node:20-alpine AS builder

WORKDIR /app

# نسخ ملفات الإعدادات
COPY package*.json tsconfig.json ./

# تنزيل كاع الـ dependencies بما فيها الـ devDependencies
RUN npm ci

# نسخ كود الـ source كاملا
COPY src/ ./src

# عمل Compile لـ TypeScript إلى JavaScript
RUN npm run build

# 2. مرحلة التشغيل (Production Stage)
FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

# تنزيل الـ dependencies ديال الـ production فقط
RUN npm ci --only=production

# نسخ الكود لي تـكومبايلا من الـ builder stage
COPY --from=builder /app/dist ./dist

EXPOSE 5000

CMD ["node", "dist/server.js"]