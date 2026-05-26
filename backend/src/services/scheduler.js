import cron from 'node-cron';
import { crawlAllActiveProducts } from './priceService.js';

export function startScheduler() {
  cron.schedule('*/30 * * * *', async () => {
    const report = await crawlAllActiveProducts();
    console.log('[CRON] crawl report:', report);
  });
}
