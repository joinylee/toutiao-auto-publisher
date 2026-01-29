/**
 * 今日头条自动发布工具
 * 自动抓取科技财经热点新闻并发布
 */

import * as cron from 'node-cron';
import * as fs from 'fs';
import * as path from 'path';
import { loadConfig } from './utils/config';
import { TechCrawler } from './crawlers/tech';
import { FinanceCrawler } from './crawlers/finance';
import { ContentGenerator } from './utils/contentGenerator';
import { ContentPublisher } from './publisher/toutiao';

class ToutiaoAutoPublisher {
  private config: any;
  private techCrawler: TechCrawler;
  private financeCrawler: FinanceCrawler;
  private contentGen: ContentGenerator;
  private publisher: ContentPublisher;
  private dataDir: string;

  constructor() {
    this.config = loadConfig();
    this.techCrawler = new TechCrawler();
    this.financeCrawler = new FinanceCrawler();
    this.contentGen = new ContentGenerator();
    this.publisher = new ContentPublisher();
    this.dataDir = path.join(process.cwd(), 'data');
    
    // 确保数据目录存在
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }
  }

  /**
   * 抓取所有新闻
   */
  async fetchAllNews(): Promise<any[]> {
    console.log('📰 开始抓取新闻...');
    const allNews: any[] = [];

    // 抓取科技新闻
    if (this.config.sources.tech.enabled) {
      console.log('🤖 抓取科技新闻...');
      const techNews = await this.techCrawler.fetch(this.config.sources.tech.keywords);
      allNews.push(...techNews);
      console.log(`   ✅ 获取 ${techNews.length} 条科技新闻`);
    }

    // 抓取财经新闻
    if (this.config.sources.finance.enabled) {
      console.log('💰 抓取财经新闻...');
      const financeNews = await this.financeCrawler.fetch(this.config.sources.finance.keywords);
      allNews.push(...financeNews);
      console.log(`   ✅ 获取 ${financeNews.length} 条财经新闻`);
    }

    // 保存到本地
    this.saveNews(allNews);
    
    console.log(`📊 共获取 ${allNews.length} 条新闻\n`);
    return allNews;
  }

  /**
   * 生成并发布内容
   */
  async generateAndPublish(newsList?: any[]): Promise<string> {
    // 如果没有提供新闻列表，则抓取最新新闻
    if (!newsList || newsList.length === 0) {
      newsList = await this.fetchAllNews();
    }

    if (newsList.length === 0) {
      return '❌ 没有获取到新闻';
    }

    // 生成内容
    console.log('✍️ 生成文章内容...');
    const content = this.contentGen.generate(newsList);
    const title = this.contentGen.generateTitle(newsList);
    
    console.log(`   标题: ${title}`);
    console.log(`   字数: ${content.length} 字\n`);

    // 保存生成的内容
    const timestamp = new Date().toISOString().split('T')[0];
    const outputPath = path.join(this.dataDir, `article_${timestamp}.md`);
    fs.writeFileSync(outputPath, `# ${title}\n\n${content}`);
    console.log(`💾 文章已保存: ${outputPath}`);

    // 发布到今日头条
    if (this.config.toutiao.enable) {
      console.log('🚀 正在发布到今日头条...');
      const result = await this.publisher.publish(title, content);
      return result;
    } else {
      console.log('⚠️ 今日头条API未启用（需申请API权限）');
      return `✅ 文章生成完成\n\n📄 标题: ${title}\n📊 字数: ${content.length} 字\n📁 保存位置: ${outputPath}\n\n💡 如需发布到今日头条，请在 config.yaml 中配置 toutiao.apiKey 和 toutiao.apiSecret`;
    }
  }

  /**
   * 保存新闻数据
   */
  private saveNews(news: any[]): void {
    const timestamp = new Date().toISOString();
    const data = {
      timestamp,
      count: news.length,
      news
    };
    
    const filename = `news_${new Date().toISOString().split('T')[0]}.json`;
    const filepath = path.join(this.dataDir, filename);
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
    console.log(`💾 新闻数据已保存: ${filepath}`);
  }

  /**
   * 启动定时任务
   */
  startScheduler(): void {
    console.log('⏰ 启动定时任务...');
    
    const schedules = this.config.publish.schedule || ['08:00'];
    
    schedules.forEach(time => {
      const [hour, minute] = time.split(':');
      const cronExpression = `${minute} ${hour} * * *`;
      
      cron.schedule(cronExpression, async () => {
        console.log(`\n🕐 定时任务触发: ${time}`);
        await this.generateAndPublish();
      });
      
      console.log(`   ✅ 已设置 ${time} 执行`);
    });

    console.log('\n📅 定时任务已启动，按 Ctrl+C 退出\n');
  }

  /**
   * 获取今日新闻列表（Clawdbot调用）
   */
  async getTodayNews(): Promise<string> {
    const newsList = await this.fetchAllNews();
    if (newsList.length === 0) {
      return '❌ 今日暂无热点新闻';
    }

    let message = `📰 今日热点新闻 (${newsList.length}条)\n\n`;
    
    newsList.slice(0, 10).forEach((news: any, index: number) => {
      message += `${index + 1}. ${news.title}\n`;
      message += `   来源: ${news.source} | 时间: ${news.time}\n`;
      message += `   链接: ${news.url}\n\n`;
    });

    return message;
  }
}

// CLI 入口
async function main() {
  const publisher = new ToutiaoAutoPublisher();
  
  const args = process.argv.slice(2);
  
  if (args.includes('--fetch')) {
    // 仅抓取新闻
    await publisher.fetchAllNews();
  } else if (args.includes('--publish')) {
    // 生成并发布
    await publisher.generateAndPublish();
  } else if (args.includes('--news')) {
    // 获取今日新闻列表
    const news = await publisher.getTodayNews();
    console.log(news);
  } else if (args.includes('--schedule')) {
    // 启动定时任务
    publisher.startScheduler();
    
    // 保持进程运行
    process.stdin.resume();
  } else {
    // 默认：抓取并生成
    console.log('🚀 今日头条自动发布工具\n');
    await publisher.generateAndPublish();
  }
}

main().catch(console.error);

export { ToutiaoAutoPublisher };
