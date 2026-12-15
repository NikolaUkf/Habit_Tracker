<script setup>
defineProps({
  title: { type: String, required: true },
  value: { type: [String, Number], required: true },
  subtitle: { type: String, default: '' },
  variant: { type: String, default: 'yellow' } // yellow | pink | green | blue
})
</script>

<template>
  <div class="bento-card" :class="variant">
    <p class="bento-title">{{ title }}</p>
    <div class="bento-value">{{ value }}</div>
    <p v-if="subtitle" class="bento-sub">{{ subtitle }}</p>
    <slot></slot>
  </div>
</template>

<style scoped>
.bento-card {
  border-radius: var(--radius-lg);
  padding: 18px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 132px;
  color: #1c1c1c;
}

.yellow { background: var(--pastel-yellow); }
.pink   { background: var(--pastel-pink); }
.green  { background: var(--pastel-green); }
.blue   { background: var(--pastel-blue); }

.bento-title {
  font-size: 0.9rem;
  font-weight: 600;
}

.bento-value {
  font-size: 1.75rem;
  font-weight: 700;
  margin: 6px 0;
}

.bento-sub {
  font-size: 0.78rem;
  opacity: 0.8;
}
</style>