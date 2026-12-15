<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { findPageHeadline } from '@nuxt/content/utils'
import { withoutTrailingSlash } from 'ufo'
import { isDocsLocale } from '~/composables/useDocsLocale'

definePageMeta({
  layout: 'docs'
})

const route = useRoute()
const { toc } = useAppConfig()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
const routePath = computed(() => withoutTrailingSlash(route.path))
const localeParam = computed(() => String(route.params.locale || ''))

if (!isDocsLocale(localeParam.value)) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const locale = localeParam.value
const collection = locale === 'zh' ? 'docs_zh' : locale === 'ja' ? 'docs_ja' : 'docs_en'

const { data: page } = await useAsyncData(routePath.value, () =>
  queryCollection(collection).path(routePath.value).first()
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { data: surround } = await useAsyncData(`${routePath.value}-surround`, () =>
  queryCollectionItemSurroundings(collection, routePath.value, {
    fields: ['description']
  })
)

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

const headline = computed(() => findPageHeadline(navigation?.value, page.value?.path))

const tocTitle = computed(() => {
  if (locale === 'zh') return '本页目录'
  if (locale === 'ja') return 'このページの内容'
  return 'On this page'
})
const linksTitle = computed(() => {
  if (locale === 'zh') return '相关链接'
  if (locale === 'ja') return 'リンク'
  return 'Links'
})

const links = computed(() => {
  const items = []
  if (toc?.bottom?.edit && page.value) {
    items.push({
      icon: 'i-lucide-external-link',
      label: locale === 'zh' ? '编辑此页' : locale === 'ja' ? 'このページを編集' : 'Edit this page',
      to: `${toc.bottom.edit}/${page.value.stem}.${page.value.extension}`,
      target: '_blank'
    })
  }

  return [...items, ...(toc?.bottom?.links || [])].filter(Boolean)
})
</script>

<template>
  <UPage v-if="page">
    <UPageHeader
      :title="page.title"
      :description="page.description"
      :headline="headline"
    >
      <template #links>
        <UButton
          v-for="(link, index) in page.links"
          :key="index"
          size="sm"
          v-bind="link"
        />
      </template>
    </UPageHeader>

    <UPageBody>
      <ContentRenderer
        v-if="page"
        :value="page"
      />

      <USeparator v-if="surround?.length" />

      <UContentSurround :surround="surround" />
    </UPageBody>

    <template
      v-if="page?.body?.toc?.links?.length"
      #right
    >
      <UContentToc
        :title="tocTitle"
        :links="page.body?.toc?.links"
      >
        <template
          v-if="toc?.bottom"
          #bottom
        >
          <div
            class="hidden lg:block space-y-6"
            :class="{ 'mt-6!': page.body?.toc?.links?.length }"
          >
            <USeparator
              v-if="page.body?.toc?.links?.length"
              type="dashed"
            />

            <UPageLinks
              :title="linksTitle"
              :links="links"
            />
          </div>
        </template>
      </UContentToc>
    </template>
  </UPage>
</template>
