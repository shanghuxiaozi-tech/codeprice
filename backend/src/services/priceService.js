import dayjs from 'dayjs';
import { all, run } from '../db/sqlite.js';
import { fetchPriceByUrl } from '../crawlers/fetchPrice.js';

export async function crawlOneProduct(product) {
  const result = await fetchPriceByUrl(product);
  await run(
    `INSERT INTO price_history(product_id, price, raw_text, captured_at) VALUES (?, ?, ?, ?)`,
    [product.id, result.price, result.rawText, dayjs().format('YYYY-MM-DD HH:mm:ss')]
  );
  return result;
}

export async function crawlAllActiveProducts() {
  const products = await all(`SELECT * FROM products WHERE active = 1`);
  const report = [];

  for (const p of products) {
    try {
      const r = await crawlOneProduct(p);
      report.push({ id: p.id, ok: true, ...r });
    } catch (e) {
      report.push({ id: p.id, ok: false, error: e.message });
    }
  }

  return report;
}
