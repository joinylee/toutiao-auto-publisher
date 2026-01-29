/**
 * 内容生成器
 * 自动生成吸引眼球的标题和文章内容
 */

interface NewsItem {
  title: string;
  url: string;
  source: string;
  time: string;
  summary: string;
  keywords: string[];
}

export class ContentGenerator {
  generate(newsList: NewsItem[]): string {
    let content = '';

    // 开头引入
    content += `各位读者朋友们好！以下是今日精选的科技财经热点新闻汇总：\n\n`;

    // 分类展示新闻
    const techNews = newsList.filter(n => 
      n.keywords.some(k => ['AI', '科技', '互联网', '数码', 'ChatGPT'].includes(k))
    );
    const financeNews = newsList.filter(n => 
      n.keywords.some(k => ['股市', '财经', '投资', '经济', 'Crypto'].includes(k))
    );

    if (techNews.length > 0) {
      content += `## 🤖 科技动态\n\n`;
      techNews.slice(0, 3).forEach((news, i) => {
        content += `**${i + 1}. ${news.title}**\n`;
        content += `${news.summary}\n`;
        content += `来源：${news.source}\n\n`;
      });
    }

    if (financeNews.length > 0) {
      content += `## 💰 财经要闻\n\n`;
      financeNews.slice(0, 3).forEach((news, i) => {
        content += `**${i + 1}. ${news.title}**\n`;
        content += `${news.summary}\n`;
        content += `来源：${news.source}\n\n`;
      });
    }

    // 结尾总结
    content += `---\n`;
    content += `📌 **今日观点**：\n`;
    content += `AI 技术持续高速发展，建议关注人工智能、半导体芯片、新能源汽车等赛道的投资机会。同时关注宏观经济政策变化，合理配置资产。\n\n`;
    content += `💡 **关注我们**，获取更多即时资讯！\n`;
    content += `📱 **免责声明**：本文仅供信息参考，不构成投资建议。\n`;

    return content;
  }

  generateTitle(newsList: NewsItem[]): string {
    const templates = [
      '🔥 今日必看！{count}条科技财经热点新闻汇总',
      '📰 重磅！{count}条影响你生活的重大新闻',
      '⚡ 速览今日热点：{count}条重要资讯',
      '💥 刚刚发布！{count}条科技财经大事件',
      '🎯 今日必读：{count}条精选新闻摘要'
    ];

    const template = templates[Math.floor(Math.random() * templates.length)];
    return template.replace('{count}', newsList.length.toString());
  }
}
