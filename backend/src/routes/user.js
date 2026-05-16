const express = require('express');
const { PrismaClient } = require('@prisma/client');
const Joi = require('joi');

const router = express.Router();
const prisma = new PrismaClient();

// 用户数据验证 Schema
const userSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    'string.empty': '用户名不能为空',
    'string.min': '用户名长度不能少于2个字符',
    'string.max': '用户名长度不能超过50个字符',
    'any.required': '用户名是必填项'
  }),
  email: Joi.string().email().required().messages({
    'string.empty': '邮箱不能为空',
    'string.email': '邮箱格式不正确',
    'any.required': '邮箱是必填项'
  }),
  role: Joi.string().valid('Admin', 'User', 'Editor', 'Bot').default('User').messages({
    'any.only': '角色不合法'
  })
});

// 获取所有用户
router.get('/', async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json({ data: users });
  } catch (error) {
    next(error);
  }
});

// 添加新用户
router.post('/', async (req, res, next) => {
  try {
    const { error, value } = userSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const { name, email, role } = value;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ error: '该邮箱已被注册' });
    }

    const newUser = await prisma.user.create({
      data: { name, email, role },
    });
    res.status(201).json({ message: '用户添加成功', data: newUser });
  } catch (error) {
    next(error);
  }
});

// 删除用户
router.delete('/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ error: '无效的用户ID' });
    }

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) {
      return res.status(404).json({ error: '用户不存在' });
    }

    await prisma.user.delete({ where: { id } });
    res.json({ message: '用户删除成功' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
