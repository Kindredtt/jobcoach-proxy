# JobCoach 后端代理服务

这是一个用于绕过浏览器CORS限制的后端代理服务，可以让你的JobCoach智能体网页正常工作。

## 文件结构

```
jobcoach-proxy/
├── api/
│   └── chat.js          # Vercel Serverless Function - 后端代理
├── public/
│   └── index.html       # 前端网页
├── package.json         # 项目配置
├── vercel.json          # Vercel部署配置
└── README.md            # 说明文档
```

## 部署步骤

### 方法1：通过GitHub部署（推荐）

1. **创建GitHub仓库**
   - 登录 https://github.com
   - 点击右上角 "+" -> "New repository"
   - 仓库名填：`jobcoach-proxy`
   - 选择 Public，点击 "Create repository"

2. **上传文件到GitHub**
   - 在仓库页面点击 "uploading an existing file"
   - 将 `api`、`public` 文件夹和 `package.json`、`vercel.json` 文件拖入
   - 点击 "Commit changes"

3. **部署到Vercel**
   - 访问 https://vercel.com
   - 用GitHub账号登录
   - 点击 "Add New" -> "Project"
   - 选择你刚创建的 `jobcoach-proxy` 仓库
   - 点击 "Deploy"
   - 等待部署完成（约1-2分钟）

4. **获取访问地址**
   - 部署成功后，Vercel会给你一个地址，格式如：
     `https://jobcoach-proxy-你的用户名.vercel.app`
   - 直接打开这个地址就能使用JobCoach了！

### 方法2：使用Vercel CLI部署（适合有命令行经验的用户）

```bash
# 1. 安装Vercel CLI
npm install -g vercel

# 2. 登录Vercel
vercel login

# 3. 部署
cd jobcoach-proxy
vercel

# 4. 部署到生产环境
vercel --prod
```

## 工作原理

```
用户浏览器 → 前端网页 → 后端代理(Vercel) → 扣子API
                ↓
            无需登录
            消耗你的积分
```

1. 前端网页发送请求到后端代理
2. 后端代理转发请求到扣子API（绕过CORS限制）
3. 扣子API返回响应给后端代理
4. 后端代理返回响应给前端网页

## 安全说明

- Token存储在后端代码中，不会暴露给前端用户
- 只有你部署的这个服务能调用扣子API
- 建议定期更换Token，可以在扣子平台重新生成

## 费用说明

- Vercel免费版每月有足够的额度供个人使用
- 扣子积分消耗：每次对话会消耗你账号的积分

## 常见问题

### Q: 部署后打不开怎么办？
A: 检查Vercel的部署日志，看是否有错误信息。确保所有文件都正确上传。

### Q: 对话没反应？
A: 打开浏览器开发者工具(F12)查看控制台是否有错误信息。

### Q: 想修改Token？
A: 编辑 `api/chat.js` 文件中的 `COZE_CONFIG.API_TOKEN`，重新部署即可。

## 联系方式

如有问题，请联系开发者。
