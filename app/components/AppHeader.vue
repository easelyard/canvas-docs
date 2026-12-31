<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { NUXT_UI_LOCALES } from '~/composables/useDocsLocale'

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
const { header } = useAppConfig()
const { uiLocaleCode, homePath, switchToUiLocale } = useDocsLocale()
</script>

<template>
  <UHeader
    :ui="{ left: 'shrink-0', center: 'flex-1' }"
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
        class="flex items-center gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2 outline-primary/40 rounded-md px-1 py-0.5 -ms-1"
      >
        <img
          src="/brand/canvas-icon.svg"
          alt="Canvas"
          class="size-7 shrink-0"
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

      <div class="hidden md:flex items-center gap-1.5">
        <USelectMenu
          :model-value="uiLocaleCode"
          :items="NUXT_UI_LOCALES"
          value-key="code"
          label-key="name"
          :search-input="false"
          icon="i-lucide-languages"
          variant="ghost"
          color="neutral"
          size="sm"
          @update:model-value="switchToUiLocale"
        />

        <UColorModeSelect
          variant="ghost"
          color="neutral"
          size="sm"
        />

        <template v-if="header?.links">
          <UButton
            v-for="(link, index) of header.links"
            :key="index"
            v-bind="{ color: 'neutral', variant: 'ghost', ...link }"
          />
        </template>
      </div>
    </template>

    <template #body>
      <UContentNavigation
        highlight
        :navigation="navigation"
      />

      <div class="md:hidden">
        <USeparator class="my-4" />

        <div class="grid grid-cols-2 gap-2">
          <USelectMenu
            :model-value="uiLocaleCode"
            :items="NUXT_UI_LOCALES"
            value-key="code"
            label-key="name"
            :search-input="false"
            icon="i-lucide-languages"
            variant="outline"
            color="neutral"
            size="sm"
            class="w-full"
            @update:model-value="switchToUiLocale"
          />

          <UColorModeSelect
            variant="outline"
            color="neutral"
            size="sm"
            class="w-full"
          />
        </div>

        <template v-if="header?.links">
          <UButton
            v-for="(link, index) of header.links"
            :key="index"
            v-bind="{ color: 'neutral', variant: 'ghost', size: 'sm', label: 'GitHub', ...link }"
            block
            class="mt-2"
          />
        </template>
      </div>
    </template>
  </UHeader>
</template>
