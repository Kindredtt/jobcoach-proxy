// JobCoach后端代理服务 - Vercel Serverless Function
// 这个服务用于绕过浏览器的CORS限制，代理扣子API请求

const fetch = require('node-fetch');

// 扣子API配置
const COZE_CONFIG = {
  API_URL: 'https://drrm53gkqn.coze.site/stream_run',
  API_TOKEN: 'pat_lgLm4ogoYNUvVKOWta6jiNVA5I9VZJmi6oJOZnoTdH4n2kGVqD043ehlrke3mFaR',
  PROJECT_ID: '7631526278855704585'
};

module.exports = async (req, res) => {
  // 设置CORS头，允许前端访问
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // 处理OPTIONS预检请求
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // 只接受POST请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // 解析请求体
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    
    const { text, prompts, session_id } = body;

    // 构建发送给扣子API的请求体
    const cozeRequestBody = {
      content: {
        query: {
          prompt: prompts || (text ? [{ type: 'text', content: { text } }] : [])
        }
      },
      type: 'query',
      session_id: session_id || `session_${Date.now()}`,
      project_id: COZE_CONFIG.PROJECT_ID
    };

    // 调用扣子API
    const response = await fetch(COZE_CONFIG.API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${COZE_CONFIG.API_TOKEN}`
      },
      body: JSON.stringify(cozeRequestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('扣子API错误:', response.status, errorText);
      return res.status(response.status).json({ 
        error: `扣子API请求失败: ${response.status}`,
        details: errorText
      });
    }

    // 设置SSE响应头，支持流式传输
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // 流式转发扣子API的响应
    response.body.on('data', (chunk) => {
      res.write(chunk);
    });

    response.body.on('end', () => {
      res.end();
    });

    response.body.on('error', (error) => {
      console.error('流式响应错误:', error);
      res.end();
    });

  } catch (error) {
    console.error('代理服务错误:', error);
    res.status(500).json({ 
      error: '代理服务内部错误',
      message: error.message 
    });
  }
};
