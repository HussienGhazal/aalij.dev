# ==========================================
# Stage 1: Build + SSG Prerender + CSP Hash
# ==========================================
FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ==========================================
# Stage 2: Serve Static Assets with Nginx
# ==========================================
FROM nginx:1.27-alpine AS runner

RUN mkdir -p /etc/nginx/snippets && rm -f /etc/nginx/conf.d/default.conf
COPY --from=builder /app/build-nginx/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

# Fail image build if Nginx config or generated CSP snippet is invalid
RUN nginx -t

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/health || exit 1

CMD ["nginx", "-g", "daemon off;"]
