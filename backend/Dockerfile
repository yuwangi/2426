FROM node:20-slim AS builder

# 安装 OpenSSL 依赖（Prisma 需用）
RUN apt-get update -y && apt-get install -y openssl

WORKDIR /app

# 设置 npm 镜像源
RUN npm config set registry https://registry.npmmirror.com

# 拷贝 package.json 和 package-lock.json (必须存在 lock)
COPY package*.json ./
COPY prisma ./prisma/

# 安装所有依赖并生成 prisma client
RUN npm ci
RUN npx prisma generate

# 生产环境容器
FROM node:20-slim

# 安装 openssl 和其他运行时依赖
RUN apt-get update -y && apt-get install -y openssl default-mysql-client && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# 设置 npm 镜像源
RUN npm config set registry https://registry.npmmirror.com

# 从 builder 拷贝依赖
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./

# 拷贝源代码
COPY . .

# 全局安装 prisma 工具，用于启动时执行命令
RUN npm install -g prisma

# 暴露端口
EXPOSE 8000

# 启动命令在 package.json 中的 prestart 里包含了 generate / push / seed
CMD ["npm", "start"]
