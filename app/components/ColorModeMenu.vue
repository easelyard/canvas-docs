<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const colorMode = useColorMode()
const { locale } = useDocsLocale()

const currentIcon = computed(() => {
  if (colorMode.preference === 'system') return 'i-lucide-monitor'
  return colorMode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'
})

const items = computed<DropdownMenuItem[][]>(() => [[
  {
    label: locale.value === 'zh' ? '跟随系统' : 'System',
    icon: 'i-lucide-monitor',
    active: colorMode.preference === 'system',
    onSelect: () => {
      colorMode.preference = 'system'
    }
  },
  {
    label: locale.value === 'zh' ? '浅色' : 'Light',
    icon: 'i-lucide-sun',
    active: colorMode.preference === 'light',
    onSelect: () => {
      colorMode.preference = 'light'
    }
  },
  {
    label: locale.value === 'zh' ? '深色' : 'Dark',
    icon: 'i-lucide-moon',
    active: colorMode.preference === 'dark',
    onSelect: () => {
      colorMode.preference = 'dark'
    }
  }
]])
</script>

<template>
  <ClientOnly>
    <UDropdownMenu
      :items="items"
      :content="{ align: 'end' }"
    >
      <UButton
        :icon="currentIcon"
        color="neutral"
        variant="ghost"
        size="sm"
        :aria-label="locale === 'zh' ? '切换主题' : 'Switch color mode'"
      />
    </UDropdownMenu>

    <template #fallback>
      <div class="size-8" />
    </template>
  </ClientOnly>
</template>
