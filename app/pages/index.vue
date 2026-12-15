<script setup lang="ts">
useHead({
  title: 'Canvas — Easelyard',
  meta: [
    { name: 'robots', content: 'noindex' }
  ],
  noscript: [
    { innerHTML: '<meta http-equiv="refresh" content="0;url=/en">' }
  ]
})

onMounted(() => {
  let target = '/en'
  try {
    const saved = localStorage.getItem('canvas-docs-locale')
    if (saved === 'zh' || saved === 'en') {
      target = `/${saved}`
    } else if (navigator.language?.toLowerCase().startsWith('zh')) {
      target = '/zh'
    }
  } catch {
    if (navigator.language?.toLowerCase().startsWith('zh')) {
      target = '/zh'
    }
  }
  navigateTo(target, { replace: true })
})
</script>

<template>
  <UContainer class="py-24 text-center">
    <div class="mx-auto max-w-md space-y-6">
      <img
        src="/brand/canvas-on-easel.svg"
        alt="Canvas"
        class="mx-auto size-16"
      >
      <h1 class="text-2xl font-semibold text-highlighted">
        Canvas Documentation
      </h1>
      <p class="text-sm text-muted">
        Choose your language / 选择语言
      </p>
      <div class="flex items-center justify-center gap-3">
        <UButton
          to="/en"
          size="lg"
          label="English"
        />
        <UButton
          to="/zh"
          size="lg"
          color="neutral"
          variant="outline"
          label="简体中文"
        />
      </div>
    </div>
  </UContainer>
</template>
