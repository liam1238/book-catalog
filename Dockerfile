# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app

# Copy dependencies and install using pnpm
COPY package*.json ./
RUN corepack enable && corepack prepare pnpm@10.18.3 --activate
COPY pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Copy source files and build
COPY . .
RUN pnpm run build

# Stage 2: Serve the built files
FROM node:22-alpine
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.18.3 --activate
RUN pnpm add serve

# Copy built app from builder
COPY --from=builder /app/dist ./dist

EXPOSE 5173
CMD ["pnpm", "serve", "-s", "dist", "-l", "5173"]
