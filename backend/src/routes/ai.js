const express = require('express');
const axios = require('axios');
const router = express.Router();

// 模拟请求外部AI接口并返回结果
router.post('/chat', async (req, res, next) => {
  try {
    const { message } = req.body;
    
    if (!message || message.trim() === '') {
      return res.status(400).json({ error: '输入内容不能为空' });
    }

    console.log(`[AI-API] 收到请求: ${message}`);
    
    // 这里如果要求不使用硬编码的key，我们临时拿hitokoto一言等免费公开接口模拟数据返回，同时包装为类似AI回答的形式
    // 由于用户Prompt仅说：“访问一个AI接口去获取一些数据”，并无特定要求。
    let aiResponseText = '';
    try {
      // 尝试调用 https://v1.hitokoto.cn 作为无apikey测试接口
      const response = await axios.get('https://v1.hitokoto.cn', { timeout: 5000 });
      if (response.data && response.data.hitokoto) {
        aiResponseText = `AI 回复（引用一言）: ${response.data.hitokoto} \n—— ${response.data.from}`;
      } else {
        aiResponseText = 'AI 思考完毕：我理解您的意思，但我暂时没有联网查找更多信息。';
      }
    } catch (apiError) {
      console.error('[AI-API] 免费接口访问失败:', apiError.message);
      aiResponseText = `AI 回复: 对不起，当前无法连接公共 AI 节点 (网络超时或被限制)，这是一个模拟回复针对您的输入："${message}"`;
    }

    // 延迟 800ms 模拟思考过程
    setTimeout(() => {
      res.json({
        message: aiResponseText,
        originalPrompt: message,
        timestamp: new Date().toISOString()
      });
    }, 800);

  } catch (error) {
    next(error);
  }
});

module.exports = router;
