import { Router } from 'express';
import { all } from '../db/sqlite.js';

const router = Router();

router.get('/:productId', async (req, res) => {
  const rows = await all(
    `SELECT id, price, currency, captured_at, raw_text
     FROM price_history
     WHERE product_id = ?
     ORDER BY captured_at ASC`,
    [req.params.productId]
  );
  res.json(rows);
});

export default router;
