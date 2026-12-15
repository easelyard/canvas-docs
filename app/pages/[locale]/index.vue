<script setup lang="ts">
import { isDocsLocale } from '~/composables/useDocsLocale'

const route = useRoute()
const localeParam = computed(() => String(route.params.locale || ''))

if (!isDocsLocale(localeParam.value)) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const locale = localeParam.value
const collection = locale === 'zh' ? 'landing_zh' : locale === 'ja' ? 'landing_ja' : 'landing_en'

const { data: page } = await useAsyncData(`landing-${locale}`, () =>
  queryCollection(collection).first()
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta({
  titleTemplate: '',
  title,
  ogTitle: title,
  description,
  ogDescription: description
})
</script>

<template>
  <ContentRenderer
    v-if="page"
    :value="page"
    :prose="false"
    :components="{ a: 'prose-a' }"
  />
</template>
