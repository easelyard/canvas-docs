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
  const detectFromBrowser = () => {
    const lang = navigator.language?.toLowerCase() || ''
    if (lang.startsWith('zh')) return '/zh'
    if (lang.startsWith('ja')) return '/ja'
    return '/en'
  }
  try {
    const saved = localStorage.getItem('canvas-docs-locale')
    if (saved === 'zh' || saved === 'en' || saved === 'ja') {
      target = `/${saved}`
    } else {
      target = detectFromBrowser()
    }
  } catch {
    target = detectFromBrowser()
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
        Choose your language / 选择语言 / 言語を選択
      </p>
      <div class="flex flex-wrap items-center justify-center gap-3">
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
        <UButton
          to="/ja"
          size="lg"
          color="neutral"
          variant="outline"
          label="日本語"
        />
      </div>
    </div>
  </UContainer>
</template>
