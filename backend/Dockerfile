FROM node:20-alpine

RUN apk add --no-cache openssl

WORKDIR /app

COPY package.json package-lock.json* ./
COPY backend/package.json ./backend/
COPY backend/prisma ./backend/prisma
ENV HUSKY=0
RUN npm ci --workspace=backend --include-workspace-root

COPY backend ./backend

WORKDIR /app/backend

EXPOSE 8080

# Retry the migration: a serverless Postgres (Neon) may still be waking up on the first attempt.
CMD ["sh", "-c", "for i in 1 2 3 4 5; do npx prisma migrate deploy && break; [ $i -eq 5 ] && exit 1; echo 'Database not ready, retrying in 5s...'; sleep 5; done; node src/index.js"]
