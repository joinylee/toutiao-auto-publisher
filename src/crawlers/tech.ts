/**
 * 科技新闻抓取器
 */

import { web_search, web_fetch } from '../utils/webTools';

interface NewsItem {
  title: string;
  url: string;
  source: string;
  time: string;
  summary: string;
  keywords: string[];
}

export class TechCrawler {
  private sources = [
    { name: '36氪', url: 'https://36kr.com/' },
    { name: '虎嗅', url: 'https://www.huxiu.com/' },
    { name: '极客公园', url: 'https://www.geekpark.net/' },
    { name: '爱范儿', url: 'https://www.ifanr.com/' },
    { name: 'TechCrunch', url: 'https://techcrunch.com/' }
  ];

  async fetch(keywords: string[]): Promise<NewsItem[]> {
    const news: NewsItem[] = [];
    
    // 搜索科技热点新闻
    const searchQuery = keywords.slice(0, 3).join(' ') + ' 热点新闻 2026';
    
    try {
      const results = await web_search({
        query: searchQuery,
        count: 10,
        freshness: 'pw'
      });

      for (const result of results.slice(0, 5)) {
        news.push({
          title: result.title || '',
          url: result.url || '',
          source: result.siteName || '未知来源',
          time: new Date().toLocaleString('zh-CN'),
          summary: result.description || '',
          keywords: keywords
        });
      }
    } catch (error) {
      console.error('   ❌ 搜索失败:', error);
    }

    // 模拟一些热点科技新闻（实际使用时应替换为真实抓取）
    const hotNews = this.getSimulatedHotNews();
    news.push(...hotNews);

    // 去重并返回
    const uniqueNews = this.deduplicate(news);
    return uniqueNews.slice(0, 10);
  }

  private getSimulatedHotNews(): NewsItem[] {
    return [
      {
        title: 'ChatGPT 推出全新功能，支持多模态交互',
        url: 'https://openai.com/blog/chatgpt-new-features',
        source: 'OpenAI',
        time: new Date().toLocaleString('zh-CN'),
        summary: 'OpenAI 宣布 ChatGPT 新功能，支持图片、语音、视频多模态交互。',
        keywords: ['AI', 'ChatGPT']
      },
      {
        title: '苹果发布 iOS 18.3 更新，带来 AI 新功能',
        url: 'https://www.apple.com/newsroom/',
        source: 'Apple',
        time: new Date().toLocaleString('zh-CN'),
        summary: '苹果发布 iOS 18.3 正式版，强化 AI 功能和隐私保护。',
        keywords: ['苹果', 'iOS']
      },
      {
        title: '小米汽车 SU7 销量突破 10 万辆',
        url: 'https://www.mi.com/',
        source: '小米',
        time: new Date().toLocaleString('zh-CN'),
        summary: '小米汽车 SU7 上市首月销量突破 10 万辆，刷新新势力记录。',
        keywords: ['小米', '汽车']
      }
    ];
  }

  private deduplicate(news: NewsItem[]): NewsItem[] {
    const seen = new Set<string>();
    return news.filter(item => {
      const key = item.title.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }
}
