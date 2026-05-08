# syntax=docker/dockerfile:1.7

FROM node:22-alpine AS base
WORKDIR /app
ENV CI=true

FROM base AS development
COPY package*.json ./
COPY apps/api/package*.json apps/api/
COPY apps/web/package*.json apps/web/
RUN npm ci --workspace @portfolio/web --include-workspace-root=false
COPY tsconfig.base.json ./
COPY apps/web ./apps/web
EXPOSE 5173
CMD ["npm", "run", "dev", "--workspace", "@portfolio/web"]

FROM base AS build
ARG VITE_API_BASE_URL=http://localhost:4000
ARG VITE_APP_VERSION=local
ARG VITE_APP_ENVIRONMENT=development
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
ENV VITE_APP_VERSION=$VITE_APP_VERSION
ENV VITE_APP_ENVIRONMENT=$VITE_APP_ENVIRONMENT
COPY package*.json ./
COPY apps/api/package*.json apps/api/
COPY apps/web/package*.json apps/web/
RUN npm ci --workspace @portfolio/web --include-workspace-root=false
COPY tsconfig.base.json ./
COPY apps/web ./apps/web
RUN npm run build --workspace @portfolio/web

FROM nginxinc/nginx-unprivileged:1.27-alpine AS production
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 CMD wget -qO- http://127.0.0.1:8080/health || exit 1
