<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const { seo } = useAppConfig()
const { locale, nuxtUiLocale, htmlLang } = useDocsLocale()
const colorMode = useColorMode()
const themeColor = computed(() => (colorMode.value === 'dark' ? '#111317' : '#ffffff'))

const { data: navEn } = await useAsyncData('navigation-en', () => queryCollectionNavigation('docs_en'))
const { data: navZh } = await useAsyncData('navigation-zh', () => queryCollectionNavigation('docs_zh'))
const { data: navJa } = await useAsyncData('navigation-ja', () => queryCollectionNavigation('docs_ja'))

const { data: filesEn } = useLazyAsyncData('search-en', () => queryCollectionSearchSections('docs_en'), {
  server: false
})
const { data: filesZh } = useLazyAsyncData('search-zh', () => queryCollectionSearchSections('docs_zh'), {
  server: false
})
const { data: filesJa } = useLazyAsyncData('search-ja', () => queryCollectionSearchSections('docs_ja'), {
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
  if (locale.value === 'zh') return unwrapLocaleRoot(navZh.value, 'zh')
  if (locale.value === 'ja') return unwrapLocaleRoot(navJa.value, 'ja')
  return unwrapLocaleRoot(navEn.value, 'en')
})

const files = computed(() => {
  if (locale.value === 'zh') return filesZh.value
  if (locale.value === 'ja') return filesJa.value
  return filesEn.value
})

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { key: 'theme-color', name: 'theme-color', content: themeColor }
  ],
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }
  ],
  htmlAttrs: {
    lang: htmlLang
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
  <UApp :locale="nuxtUiLocale">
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
