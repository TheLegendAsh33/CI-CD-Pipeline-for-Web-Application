# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS base
WORKDIR /app
ENV CI=true

FROM base AS development
COPY package*.json ./
COPY apps/api/package*.json apps/api/
COPY apps/web/package*.json apps/web/
RUN npm ci --workspace @portfolio/api --include-workspace-root=false
COPY tsconfig.base.json ./
COPY apps/api ./apps/api
EXPOSE 4000
CMD ["npm", "run", "dev", "--workspace", "@portfolio/api"]

FROM base AS build
COPY package*.json ./
COPY apps/api/package*.json apps/api/
COPY apps/web/package*.json apps/web/
RUN npm ci --workspace @portfolio/api --include-workspace-root=false
COPY tsconfig.base.json ./
COPY apps/api ./apps/api
RUN npm run build --workspace @portfolio/api

FROM base AS production-deps
COPY package*.json ./
COPY apps/api/package*.json apps/api/
COPY apps/web/package*.json apps/web/
RUN npm ci --omit=dev --workspace @portfolio/api --include-workspace-root=false

FROM node:22-alpine AS production
WORKDIR /app
ENV NODE_ENV=production
COPY --from=production-deps /app/node_modules ./node_modules
COPY --from=production-deps /app/apps/api/package.json ./apps/api/package.json
COPY --from=build /app/apps/api/dist ./apps/api/dist
USER node
WORKDIR /app/apps/api
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD wget -qO- http://127.0.0.1:4000/health || exit 1
CMD ["node", "dist/server.js"]
