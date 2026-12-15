<script setup lang="ts">
const { footer } = useAppConfig()
const year = new Date().getFullYear()
</script>

<template>
  <UFooter>
    <template #left>
      <div class="flex items-center gap-3 text-sm leading-none text-muted">
        <a
          href="https://easelyard.com"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center opacity-90 hover:opacity-100 transition-opacity"
          aria-label="Easelyard"
        >
          <UColorModeImage
            light="/brand/easelyard-lockup.svg"
            dark="/brand/easelyard-lockup-white.svg"
            alt="Easelyard"
            class="block h-7 w-auto"
          />
        </a>
        <span class="text-dimmed translate-y-[1.5px]">·</span>
        <span class="translate-y-[1.5px]">© {{ year }} · {{ footer.credits }}</span>
      </div>
    </template>

    <template #right>
      <template v-if="footer?.links">
        <UButton
          v-for="(link, index) of footer.links"
          :key="index"
          v-bind="{ color: 'neutral', variant: 'ghost', ...link }"
        />
      </template>
    </template>
  </UFooter>
</template>
