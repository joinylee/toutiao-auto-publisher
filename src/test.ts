/**
 * 测试脚本
 */

import { TechCrawler } from './crawlers/tech';
import { FinanceCrawler } from './crawlers/finance';
import { ContentGenerator } from './utils/contentGenerator';

async function test() {
  console.log('🧪 开始测试...\n');

  const techCrawler = new TechCrawler();
  const financeCrawler = new FinanceCrawler();
  const contentGen = new ContentGenerator();

  // 测试科技新闻抓取
  console.log('📰 测试科技新闻抓取...');
  const techNews = await techCrawler.fetch(['AI', 'ChatGPT', '科技']);
  console.log(`   获取 ${techNews.length} 条科技新闻`);
  if (techNews.length > 0) {
    console.log(`   示例: ${techNews[0].title}`);
  }

  // 测试财经新闻抓取
  console.log('\n💰 测试财经新闻抓取...');
  const financeNews = await financeCrawler.fetch(['股市', '财经', '投资']);
  console.log(`   获取 ${financeNews.length} 条财经新闻`);
  if (financeNews.length > 0) {
    console.log(`   示例: ${financeNews[0].title}`);
  }

  // 测试内容生成
  console.log('\n✍️ 测试内容生成...');
  const allNews = [...techNews, ...financeNews];
  if (allNews.length > 0) {
    const title = contentGen.generateTitle(allNews);
    console.log(`   标题: ${title}`);
    console.log(`   字数: ${contentGen.generate(allNews).length} 字`);
  }

  console.log('\n✅ 测试完成！');
}

test().catch(console.error);
