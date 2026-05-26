import express from 'express';
import cors from 'cors';
import { initDb } from './db/init.js';
import productRoutes from './routes/products.js';
import historyRoutes from './routes/history.js';
import { startScheduler } from './services/scheduler.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (_, res) => res.json({ ok: true }));
app.use('/api/products', productRoutes);
app.use('/api/history', historyRoutes);

await initDb();
startScheduler();

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
