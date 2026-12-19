<script setup lang="ts">
import type { Banner } from '~/types'

const props = defineProps<{
  banners: Banner[]
}>()

const activeIndex = ref(0)

const activeBanner = computed(() => props.banners[activeIndex.value] || null)

const next = () => {
  if (!props.banners.length) return
  activeIndex.value = (activeIndex.value + 1) % props.banners.length
}

const prev = () => {
  if (!props.banners.length) return
  activeIndex.value = (activeIndex.value - 1 + props.banners.length) % props.banners.length
}

let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  timer = window.setInterval(next, 6000)
})

onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <section v-if="activeBanner" class="hero-carousel" aria-label="Kampanya vitrini">
    <div
      class="hero-carousel__slide"
      :style="{ backgroundColor: activeBanner.backgroundColor }"
    >
      <div class="hero-carousel__content">
        <BaseBadge variant="neutral" size="md">Öne Çıkan Kampanya</BaseBadge>
        <h1 class="hero-carousel__title">{{ activeBanner.title }}</h1>
        <p class="hero-carousel__subtitle">{{ activeBanner.subtitle }}</p>
        <NuxtLink :to="activeBanner.targetUrl">
          <BaseButton variant="secondary" size="lg">{{ activeBanner.ctaLabel }}</BaseButton>
        </NuxtLink>
      </div>
      <div class="hero-carousel__visual">
        <img :src="activeBanner.image" :alt="activeBanner.title" class="hero-carousel__img">
      </div>
    </div>

    <button
      type="button"
      class="hero-carousel__nav hero-carousel__nav--prev"
      aria-label="Önceki slayt"
      @click="prev"
    >
      <BaseIcon name="chevron-left" :size="22" />
    </button>
    <button
      type="button"
      class="hero-carousel__nav hero-carousel__nav--next"
      aria-label="Sonraki slayt"
      @click="next"
    >
      <BaseIcon name="chevron-right" :size="22" />
    </button>

    <div class="hero-carousel__dots">
      <button
        v-for="(banner, idx) in banners"
        :key="banner.id"
        type="button"
        :class="['hero-carousel__dot', { 'hero-carousel__dot--active': idx === activeIndex }]"
        :aria-label="`${idx + 1}. kampanya`"
        @click="activeIndex = idx"
      />
    </div>
  </section>
</template>

<style scoped>
.hero-carousel {
  position: relative;
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
}

.hero-carousel__slide {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  align-items: center;
  gap: var(--space-6);
  padding: var(--space-8) 4rem;
  min-height: 290px;
  color: #ffffff;
  transition: background-color 0.3s ease;
}

.hero-carousel__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
}

.hero-carousel__title {
  margin: 0;
  font-size: 2rem;
  line-height: 1.2;
}

.hero-carousel__subtitle {
  margin: 0;
  font-size: var(--text-base);
  opacity: 0.92;
  max-width: 520px;
}

.hero-carousel__visual {
  display: flex;
  justify-content: center;
}

.hero-carousel__img {
  width: 170px;
  aspect-ratio: 3 / 4.4;
  object-fit: cover;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  transform: rotate(3deg);
}

.hero-carousel__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.9);
  color: var(--color-text);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.hero-carousel__nav--prev {
  left: 0.75rem;
}

.hero-carousel__nav--next {
  right: 0.75rem;
}

.hero-carousel__dots {
  position: absolute;
  bottom: 0.75rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.45rem;
}

.hero-carousel__dot {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  border: none;
  background-color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  padding: 0;
}

.hero-carousel__dot--active {
  background-color: #ffffff;
  width: 1.4rem;
  border-radius: var(--radius-pill);
}

@media (max-width: 768px) {
  .hero-carousel__slide {
    grid-template-columns: 1fr;
    padding: var(--space-6) 2.5rem;
    text-align: center;
  }

  .hero-carousel__content {
    align-items: center;
  }

  .hero-carousel__visual {
    display: none;
  }

  .hero-carousel__title {
    font-size: 1.5rem;
  }
}
</style>
