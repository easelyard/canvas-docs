<script setup lang="ts">
const { footer } = useAppConfig()
</script>

<template>
  <UFooter>
    <template #left>
      <div class="flex items-center gap-3 text-sm text-muted">
        <a
          href="https://easelyard.com"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center opacity-85 hover:opacity-100 transition-opacity"
          aria-label="Easelyard"
        >
          <UColorModeImage
            light="/brand/easelyard-lockup.svg"
            dark="/brand/easelyard-lockup-white.svg"
            alt="Easelyard"
            class="h-4 w-auto"
          />
        </a>
        <span class="text-dimmed">·</span>
        <span>{{ footer.credits }}</span>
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
