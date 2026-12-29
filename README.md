# zrfeng.top 🍃

> 一个学生用一台手机完成的个人网站。

**在线访问：[www.zrfeng.top](https://www.zrfeng.top)**

---

## ✨ 这是什么

部署在 **Cloudflare Workers** 上的个人站点：单文件后端 `worker.js`（约 8000 行，零依赖）+
纯静态 HTML 前端（无框架、无构建，改完刷新即生效），三语镜像（简中 / 繁中 / 英文）
共享同一套 Workers KV 数据。

整站视觉为 **Claude 风格**：暖纸色 `#FAF9F5`、赤陶橙 `#D97757`、炭黑 `#141413`、
卡其描边 `#E6E2D7`，衬线标题，跟随系统深色模式。只用系统字体栈，无外部字体，可商用。

## 🧱 当前形态：主站精简模式

2026-12-22 起站点进入「主站精简模式」，只对外开放以下页面
（开关在 `worker.js` 顶部 `MAIN_SITE_ONLY`，改回 `false` 可恢复完整三语站点）：

| 页面 | 地址 | 说明 |
|------|------|------|
| 🏠 极简首页 | [/zh_cn/](https://www.zrfeng.top/zh_cn/) | 欢迎语 · 网站运行时间 · 访问人数 |
| 🗂️ 我的项目 | [/zh_cn/projects/](https://www.zrfeng.top/zh_cn/projects/) | 资源库 / 聊天室 / 工单 入口 + 北京时间 |
| 📚 资源库 | [/zh_cn/file/](https://www.zrfeng.top/zh_cn/file/) | 习题库（5 科目 164 份）· 小说 · 文件 |
| 💬 聊天室 | [/zh_cn/chat/](https://www.zrfeng.top/zh_cn/chat/) | Durable Objects 实时聊天，**中国大陆 403 拦截** |
| 🔑 聊天室登录 | [/zh_cn/chat/auth/](https://www.zrfeng.top/zh_cn/chat/auth/) | 聊天室专属注册 / 登录（无需邮箱） |
| 🎫 工单 | [/zh_cn/tickets/](https://www.zrfeng.top/zh_cn/tickets/) | 问题反馈与支持 |
| 🔐 站点登录 | [/zh_cn/login/](https://www.zrfeng.top/zh_cn/login/) | 站点账户业务已停机（按钮弹「发送失败，业务停机」） |

其余旧页面（通知 / 导航 / 控制台 / 习题直链等）在仓库里保留原文件，但被 404 闸门挡住；
`/api/*` 接口不受影响。

## 💬 聊天室的独立身份

聊天室使用**与站点账户完全分开**的身份体系：

- 注册只需用户名 + 密码（PBKDF2 加盐哈希，无邮箱、无验证码）
- 会话 Cookie 为 `chat-auth`，只有聊天室接口（`/api/chat*`）认它，
  站点其他页面完全不认识 —— 「仅在聊天室登录」
- 站点账户登录后同样可以进聊天室（走原有 session）
- 防护：每 IP 每分钟 10 次尝试限制；服务端按 Cloudflare 地区拦截中国大陆访问

站点账户的注册 / 登录业务已停机（登录页点「发送验证码」「登录」弹
「发送失败，业务停机」），聊天室身份是当前唯一的登录入口。

## 🏗️ 技术栈

| 层 | 技术 | 说明 |
|---|------|------|
| 后端 | Cloudflare Workers | 单文件 `worker.js`，零依赖 |
| 存储 | Workers KV | 绑定名 `USERS`，所有数据都在这一个 KV |
| 实时 | Durable Objects | `ChatRoom`（SQLite 后端），聊天室用 |
| AI | Workers AI | 绑定名 `AI`，公告自动译英文；没绑也能跑 |
| 邮件 | Resend | 注册 / 找回验证码（站点账户停机后暂不触发） |
| 前端 | 纯静态 HTML | 无框架、无构建；`claude.css` 统一换肤 |
| 部署 | Cloudflare Git 集成 | push 到 main 自动部署，约 1 分钟生效 |

### 换肤机制（claude.css）

旧页面的配色全部由 `android.css` 里的 `--md-*` Material 变量驱动。
Worker 在返回资源库 / 工单 / 登录等页面时，自动把
`<link rel="stylesheet" href="/claude.css">` 注入到 `</head>` 前；
`claude.css` 在其后重定义整套变量，即完成整站 Claude 换肤（含深色模式补齐），
无需逐页修改。聊天室、我的项目页、首页是原生 Claude 风格，不经过注入。

### KV 键名约定（节选）

| 键 | 内容 |
|---|---|
| `user:<用户名>` | 站点账户（salt+hash，明文不存） |
| `chatuser:<用户名>` | 聊天室专属身份（salt+hash） |
| `chatsess:<token>` | 聊天室会话（30 天 TTL） |
| `session:<token>` | 站点账户会话 |
| `notice:<id>` / `ticket:<id>` | 公告 / 工单 |
| `file:novel` | 站内小说文件（base64） |

## 🧑‍💻 本地开发

```bash
# worker.js 语法检查（ESM import，先复制成 .mjs）
cp worker.js /tmp/worker-check.mjs && node --check /tmp/worker-check.mjs

# 页面内联脚本语法检查
node -e 'const fs=require("fs");const h=fs.readFileSync("zh_cn/index.html","utf8");
let m,i=0,bad=0;const re=/<script>([\s\S]*?)<\/script>/g;
while((m=re.exec(h))){i++;try{new Function(m[1])}catch(e){bad++;console.log("✗",i,e.message)}}
console.log(bad?"✗ 有错":"✓ "+i+" 段通过")'
```

健康检查：`GET /api/health`（无密钥，报告 KV 与各密钥的「有没有」）。

## ⚠️ 已知约定与坑（给下一任）

1. **IE9+ 兼容是一等公民**：前端不用 ES6；用到新 API 先补 `legacy-polyfill.js`。
2. **恢复完整站点必须三站同步**：任何页面改动都要同时改 `zh_cn/`、`zh_tw/`、`en_us/`。
3. `MAIN_SITE_ASSETS` 白名单不要随手扩大，否则隐藏文件又能被访问。
4. 游戏页（ARG 解谜）不加载 `status.js`，否则深色主题会被刷掉。
5. 改代码前先 grep：`worker.js` 8000+ 行，多处逻辑绕（如 `siteForUser` 优先级）。
6. 本仓库不含任何密钥；部署密钥在 Cloudflare「变量和机密」里配置
   （`SESSION_SECRET`、`RESEND_API_KEY`、`MAIL_FROM`、管理员账户等）。

## 📄 许可

[GPLv3](LICENSE)。字体与图标授权：系统字体栈（无授权风险）；
旧页面引用的 Orbitron / Noto Sans SC / Font Awesome / Roboto 均为可商用许可，
恢复对应页面时保留其版权声明即可。
