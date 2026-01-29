---
name: toutiao-publisher
description: "自动抓取并发布科技财经热点新闻到今日头条"
---

# 今日头条自动发布 Skill

## 功能

- 📰 自动抓取科技财经热点新闻
- ✍️ 智能生成吸引眼球的标题和内容
- ⏰ 支持定时自动发布
- 📱 可通过 WhatsApp 手动触发

## 使用方法

### 获取今日热点新闻
```
今日头条有什么新闻
```

### 生成并发布文章
```
生成今日头条文章
```

### 手动触发抓取
```
抓取科技新闻
抓取财经新闻
```

## 配置

在 `config.yaml` 中配置：
- 新闻源关键词
- 发布时间表
- 今日头条API（可选）

## 命令行使用

```bash
# 安装依赖
npm install

# 构建
npm run build

# 仅抓取新闻
npm run fetch

# 生成并发布
npm run publish

# 启动定时任务
npm run schedule

# 获取今日新闻列表
npm run news
```

## 集成 Clawdbot

将 skills 文件夹复制到 Clawdbot 工作区即可使用。
