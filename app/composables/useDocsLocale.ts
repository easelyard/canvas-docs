import { en, ja, zh_cn } from '@nuxt/ui/locale'

export type DocsLocale = 'en' | 'zh' | 'ja'

export const SUPPORTED_LOCALES: DocsLocale[] = ['en', 'zh', 'ja']

export const NUXT_UI_LOCALES = [en, zh_cn, ja]

export function isDocsLocale(value: unknown): value is DocsLocale {
  return value === 'en' || value === 'zh' || value === 'ja'
}

export function routeLocaleToUiCode(locale: DocsLocale): string {
  if (locale === 'zh') return zh_cn.code
  if (locale === 'ja') return ja.code
  return en.code
}

export function uiCodeToRouteLocale(code: string): DocsLocale {
  if (code === zh_cn.code || code.toLowerCase().startsWith('zh')) return 'zh'
  if (code === ja.code || code.toLowerCase().startsWith('ja')) return 'ja'
  return 'en'
}

export function useDocsLocale() {
  const route = useRoute()

  const locale = computed<DocsLocale>(() => {
    const first = route.path.split('/').filter(Boolean)[0]
    return isDocsLocale(first) ? first : 'en'
  })

  const nuxtUiLocale = computed(() => {
    if (locale.value === 'zh') return zh_cn
    if (locale.value === 'ja') return ja
    return en
  })

  const uiLocaleCode = computed(() => routeLocaleToUiCode(locale.value))

  const htmlLang = computed(() => {
    if (locale.value === 'zh') return 'zh-CN'
    if (locale.value === 'ja') return 'ja'
    return 'en'
  })

  const homePath = computed(() => `/${locale.value}`)

  function pathForLocale(target: DocsLocale): string {
    const segments = route.path.split('/').filter(Boolean)
    if (segments.length > 0 && isDocsLocale(segments[0])) {
      segments[0] = target
      return `/${segments.join('/')}`
    }
    return `/${target}`
  }

  function switchToUiLocale(code: string) {
    const target = uiCodeToRouteLocale(code)
    if (import.meta.client) {
      try {
        localStorage.setItem('canvas-docs-locale', target)
      } catch {
        // ignore storage errors
      }
    }
    return navigateTo(pathForLocale(target))
  }

  return {
    locale,
    nuxtUiLocale,
    uiLocaleCode,
    htmlLang,
    homePath,
    pathForLocale,
    switchToUiLocale
  }
}
