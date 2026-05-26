<template>
  <main>
    <h1>商品价格追溯</h1>

    <form @submit.prevent="createProduct" class="card">
      <input v-model="form.name" placeholder="商品名称" required />
      <select v-model="form.platform" required>
        <option value="taobao">淘宝</option>
        <option value="jd">京东</option>
        <option value="pdd">拼多多</option>
      </select>
      <input v-model="form.url" placeholder="商品链接" required />
      <input v-model="form.selector" placeholder="价格选择器(可选)" />
      <button>添加商品</button>
    </form>

    <section class="card">
      <h2>商品列表</h2>
      <ul>
        <li v-for="p in products" :key="p.id">
          <b>{{ p.name }}</b>（{{ p.platform }}）
          <button @click="crawl(p.id)">立即抓取</button>
          <button @click="loadHistory(p.id)">查看历史</button>
        </li>
      </ul>
    </section>

    <section class="card" v-if="history.length">
      <h2>历史价格</h2>
      <HistoryTable :rows="history" />
    </section>
  </main>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue';
import { api } from '../api/client';
import HistoryTable from '../components/HistoryTable.vue';

const products = ref([]);
const history = ref([]);
const form = reactive({ name: '', platform: 'taobao', url: '', selector: '' });

async function refreshProducts() {
  const { data } = await api.get('/products');
  products.value = data;
}

async function createProduct() {
  await api.post('/products', form);
  form.name = '';
  form.url = '';
  form.selector = '';
  await refreshProducts();
}

async function crawl(id) {
  await api.post(`/products/${id}/crawl`);
  await loadHistory(id);
}

async function loadHistory(id) {
  const { data } = await api.get(`/history/${id}`);
  history.value = data;
}

onMounted(refreshProducts);
</script>

<style scoped>
main { max-width: 900px; margin: 24px auto; font-family: Arial, sans-serif; }
.card { border: 1px solid #ddd; border-radius: 10px; padding: 16px; margin-bottom: 16px; }
input, select, button { margin-right: 8px; margin-bottom: 8px; padding: 8px; }
ul { padding-left: 16px; }
li { margin-bottom: 8px; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #ddd; padding: 8px; }
</style>
