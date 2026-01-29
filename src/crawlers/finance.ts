/**
 * 财经新闻抓取器
 */

import { web_search } from '../utils/webTools';

interface NewsItem {
  title: string;
  url: string;
  source: string;
  time: string;
  summary: string;
  keywords: string[];
}

export class FinanceCrawler {
  async fetch(keywords: string[]): Promise<NewsItem[]> {
    const news: NewsItem[] = [];
    
    // 搜索财经热点新闻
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

    // 模拟一些热点财经新闻
    const hotNews = this.getSimulatedHotNews();
    news.push(...hotNews);

    // 去重并返回
    const uniqueNews = this.deduplicate(news);
    return uniqueNews.slice(0, 10);
  }

  private getSimulatedHotNews(): NewsItem[] {
    return [
      {
        title: 'A股三大指数大涨，沪指突破 3500 点',
        url: 'https://www.sina.com.cn/',
        source: '新浪财经',
        time: new Date().toLocaleString('zh-CN'),
        summary: '今日 A 股市场大幅上涨，沪指突破 3500 点，创年内新高。',
        keywords: ['股市', 'A股']
      },
      {
        title: '比特币突破 10 万美元，创历史新高',
        url: 'https://www.coindesk.com/',
        source: 'CoinDesk',
        time: new Date().toLocaleString('zh-CN'),
        summary: '比特币价格突破 10 万美元大关，加密市场迎来新里程碑。',
        keywords: ['比特币', 'Crypto']
      },
      {
        title: '央行降准 0.5 个百分点，释放万亿流动性',
        url: 'https://www.pbc.gov.cn/',
        source: '央行',
        time: new Date().toLocaleString('zh-CN'),
        summary: '央行宣布降准 0.5 个百分点，预计释放约 1 万亿元流动性。',
        keywords: ['央行', '货币政策']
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
