export type DocsLocale = 'en' | 'zh'

export const SUPPORTED_LOCALES: DocsLocale[] = ['en', 'zh']

export function isDocsLocale(value: unknown): value is DocsLocale {
  return value === 'en' || value === 'zh'
}

export function useDocsLocale() {
  const route = useRoute()

  const locale = computed<DocsLocale>(() => {
    const first = route.path.split('/').filter(Boolean)[0]
    return isDocsLocale(first) ? first : 'en'
  })

  const otherLocale = computed<DocsLocale>(() => (locale.value === 'zh' ? 'en' : 'zh'))

  const switchLocalePath = computed(() => {
    const segments = route.path.split('/').filter(Boolean)
    if (segments.length > 0 && isDocsLocale(segments[0])) {
      segments[0] = otherLocale.value
      return `/${segments.join('/')}`
    }
    return `/${otherLocale.value}`
  })

  const homePath = computed(() => `/${locale.value}`)

  return {
    locale,
    otherLocale,
    switchLocalePath,
    homePath
  }
}
