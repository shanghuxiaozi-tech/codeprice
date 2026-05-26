# 商品价格追溯系统（Node.js + Vue）

> 技术栈：Node.js(Express) + SQLite + Vue3 + Vite。

## 功能
- 配置要追踪的商品（平台、链接、标题）
- 定时抓取价格并入库
- 查询某商品的历史价格
- 前端展示当前价格与时间序列

## 目录
- `backend`：爬虫与 API
- `frontend`：Vue 前端

## 快速启动

### 1) 后端
```bash
cd backend
npm install
npm run dev
```
默认端口 `3000`。

### 2) 前端
```bash
cd frontend
npm install
npm run dev
```
默认端口 `5173`。

## 合规说明
淘宝、京东、拼多多均有反爬机制与服务条款限制。生产环境请：
- 优先使用官方开放平台 API；
- 严格遵守 robots、用户协议与法律法规；
- 做访问频率限制与数据脱敏。

当前示例仅用于学习项目结构与价格追溯建模。
