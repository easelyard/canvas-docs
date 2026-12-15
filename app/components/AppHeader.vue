<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
const { header } = useAppConfig()
const { locale, otherLocale, switchLocalePath, homePath } = useDocsLocale()

function rememberLocale() {
  if (import.meta.client) {
    try {
      localStorage.setItem('canvas-docs-locale', otherLocale.value)
    } catch {
      // ignore storage errors
    }
  }
}
</script>

<template>
  <UHeader
    :ui="{ center: 'flex-1' }"
    :to="homePath"
  >
    <UContentSearchButton
      v-if="header?.search"
      :collapsed="false"
      class="w-full"
    />

    <template #left>
      <NuxtLink
        :to="homePath"
        class="flex items-center gap-2.5 focus-visible:outline-2 outline-primary/40 rounded-md px-1 py-0.5 -ms-1"
      >
        <img
          src="/brand/canvas-icon.svg"
          alt="Canvas"
          class="size-6 shrink-0"
        >
        <span class="font-semibold tracking-tight text-highlighted">Canvas</span>
      </NuxtLink>

      <UBadge
        label="Docs"
        variant="subtle"
        size="xs"
        class="hidden sm:inline-flex"
      />
    </template>

    <template #right>
      <UContentSearchButton
        v-if="header?.search"
        class="lg:hidden"
      />

      <UButton
        :to="switchLocalePath"
        color="neutral"
        variant="ghost"
        size="sm"
        icon="i-lucide-languages"
        :label="locale === 'zh' ? 'EN' : '中文'"
        :aria-label="locale === 'zh' ? 'Switch to English' : '切换到中文'"
        @click="rememberLocale"
      />

      <ColorModeMenu />

      <template v-if="header?.links">
        <UButton
          v-for="(link, index) of header.links"
          :key="index"
          v-bind="{ color: 'neutral', variant: 'ghost', ...link }"
        />
      </template>
    </template>

    <template #body>
      <UContentNavigation
        highlight
        :navigation="navigation"
      />
    </template>
  </UHeader>
</template>
