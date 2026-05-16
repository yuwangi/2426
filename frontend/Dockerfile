# 构建阶段
FROM node:20-slim AS builder

WORKDIR /app

# 设置 npm 镜像源加速国内访问
RUN npm config set registry https://registry.npmmirror.com

# 拷贝 package 文件
COPY package*.json ./

# 由于项目要求一定含有 package-lock.json，使用 npm ci 会更稳定快捷
# 但因为刚才自动初始化可能部分没锁死，为防止构建报错，这里兜底用 npm install
RUN npm install

# 拷贝源码
COPY . .

# 执⾏打包
RUN npm run build

# 生产运行阶段
FROM nginx:alpine

# 将构建产物拷贝到 Nginx 的网页目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 为了单页应用支持路由，覆盖默认配置 (将请求 fallback 到 index.html)
RUN echo "server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files \$uri \$uri/ /index.html; \
    } \
}" > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
