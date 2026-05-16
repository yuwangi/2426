# Electron Vue PrimeVue 智能应用

## 🛠 技术栈
- Frontend: Vue 3 + PrimeVue + Vite + Electron
- Backend: Node.js + Express + Prisma
- Database: MySQL 8.0

## 🚀 启动指南 (How to Run)
1. 确保 Docker Desktop 已启动。
2. 在根目录执行：`docker compose up --build`
3. 等待容器启动完成...

*(附加说明：如需预览 Electron 桌面应用形态，请进入 `frontend` 目录执行 `npm run electron:dev`)*

## 🔗 服务地址 (Services)
- Frontend: http://localhost:3426
- Backend API: http://localhost:8426
- Database: localhost:3306 (user: root / pass: root / db: db_2426)

## 🧪 测试账号
项目已通过 Seed 自动初始化基础测试数据，可直接在页面中浏览和管理。预置数据包括：
- 张三 (Admin) | zhangsan@example.com
- 李四 (User) | lisi@example.com
- 王五的猫 (Editor) | wangwu@example.com
- AI测试助手 (Bot) | ai@example.com
