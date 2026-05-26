import axios from 'axios';
import * as cheerio from 'cheerio';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

function parsePrice(text) {
  if (!text) return null;
  const normalized = text.replace(/[,，]/g, '').replace(/[^\d.]/g, ' ').trim();
  const first = normalized.split(/\s+/).find(Boolean);
  if (!first) return null;
  const n = Number(first);
  return Number.isFinite(n) ? n : null;
}

export async function fetchPriceByUrl({ url, platform, selector }) {
  const { data: html } = await axios.get(url, {
    timeout: 12000,
    headers: { 'User-Agent': UA }
  });

  const $ = cheerio.load(html);
  const defaultSelectors = {
    taobao: ['.price--Ls68DZ8a', '.tb-rmb-num', '.price'],
    jd: ['.price.J-p-12345', '.p-price .price', '.price'],
    pdd: ['.goods-price', '.price', '[class*=price]']
  };

  const candidates = selector ? [selector] : defaultSelectors[platform] || ['.price'];

  for (const sel of candidates) {
    const txt = $(sel).first().text();
    const value = parsePrice(txt);
    if (value !== null) {
      return { price: value, rawText: txt, selectorUsed: sel };
    }
  }

  throw new Error(`无法解析价格，platform=${platform}`);
}
