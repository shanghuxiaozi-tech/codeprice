<template>
  <table>
    <thead>
      <tr><th>时间</th><th>价格</th><th>原始文本</th></tr>
    </thead>
    <tbody>
      <tr v-for="r in rows" :key="r.id">
        <td>{{ r.captured_at }}</td>
        <td>¥{{ r.price }}</td>
        <td>{{ r.raw_text }}</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({ rows: { type: Array, default: () => [] } });
</script>
