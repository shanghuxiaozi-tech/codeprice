import { Router } from 'express';
import { all, run } from '../db/sqlite.js';
import { crawlOneProduct } from '../services/priceService.js';

const router = Router();

router.get('/', async (_, res) => {
  const rows = await all('SELECT * FROM products ORDER BY id DESC');
  res.json(rows);
});

router.post('/', async (req, res) => {
  const { name, platform, url, selector } = req.body;
  if (!name || !platform || !url) {
    return res.status(400).json({ message: 'name/platform/url 必填' });
  }
  const result = await run(
    `INSERT INTO products(name, platform, url, selector) VALUES (?, ?, ?, ?)`,
    [name, platform, url, selector || null]
  );
  res.status(201).json({ id: result.lastID });
});

router.post('/:id/crawl', async (req, res) => {
  const products = await all(`SELECT * FROM products WHERE id = ?`, [req.params.id]);
  if (!products.length) return res.status(404).json({ message: '商品不存在' });
  const r = await crawlOneProduct(products[0]);
  res.json(r);
});

export default router;
