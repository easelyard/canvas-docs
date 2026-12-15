<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const { seo } = useAppConfig()
const { locale } = useDocsLocale()
const colorMode = useColorMode()
const themeColor = computed(() => (colorMode.value === 'dark' ? '#111317' : '#ffffff'))

const { data: navEn } = await useAsyncData('navigation-en', () => queryCollectionNavigation('docs_en'))
const { data: navZh } = await useAsyncData('navigation-zh', () => queryCollectionNavigation('docs_zh'))

const { data: filesEn } = useLazyAsyncData('search-en', () => queryCollectionSearchSections('docs_en'), {
  server: false
})
const { data: filesZh } = useLazyAsyncData('search-zh', () => queryCollectionSearchSections('docs_zh'), {
  server: false
})

function unwrapLocaleRoot(items: ContentNavigationItem[] | null | undefined, loc: string): ContentNavigationItem[] {
  if (!items) return []
  if (items.length === 1 && items[0]?.path === `/${loc}` && items[0]?.children) {
    return items[0].children
  }
  return items
}

const navigation = computed<ContentNavigationItem[]>(() => {
  return locale.value === 'zh'
    ? unwrapLocaleRoot(navZh.value, 'zh')
    : unwrapLocaleRoot(navEn.value, 'en')
})

const files = computed(() => (locale.value === 'zh' ? filesZh.value : filesEn.value))

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: themeColor }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
  ],
  htmlAttrs: {
    lang: computed(() => (locale.value === 'zh' ? 'zh-CN' : 'en'))
  }
})

useSeoMeta({
  titleTemplate: `%s - ${seo?.siteName}`,
  ogSiteName: seo?.siteName,
  twitterCard: 'summary_large_image'
})

provide('navigation', navigation)
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator />

    <AppHeader />

    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <AppFooter />

    <ClientOnly>
      <LazyUContentSearch
        :files="files"
        :navigation="navigation"
      />
    </ClientOnly>
  </UApp>
</template>
