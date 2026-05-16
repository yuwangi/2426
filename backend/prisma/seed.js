const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('开始初始化数据库种子数据...');

  const count = await prisma.user.count();
  if (count > 0) {
    console.log('数据库已存在数据，跳过初始化。');
    return;
  }

  const users = [
    { name: '张三', email: 'zhangsan@example.com', role: 'Admin' },
    { name: '李四', email: 'lisi@example.com', role: 'User' },
    { name: '王五的猫', email: 'wangwu@example.com', role: 'Editor' },
    { name: 'AI测试助手', email: 'ai@example.com', role: 'Bot' },
  ];

  for (const u of users) {
    await prisma.user.create({
      data: u,
    });
  }

  console.log('✅ 初始化完成，成功插入种子数据。');
}

main()
  .catch((e) => {
    console.error('初始化数据库失败:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
