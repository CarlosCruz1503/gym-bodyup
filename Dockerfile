FROM node:20-slim

# Build tools required by better-sqlite3 (native C++ module)
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 make g++ \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# All deps including Vite + React (devDeps needed for build step)
COPY package*.json ./
RUN npm ci

# Copy full source
COPY . .

# Build Vite frontend → dist/
RUN npm run build

ENV NODE_ENV=production
EXPOSE 8080
CMD ["node", "server.js"]
