<template>
  <div
    ref="containerRef"
    class="waves-container"
    :class="{ 'stopped-animation': !isVisible }"
  >
    <div class="wave wave5 max-md:hidden"></div>
    <div class="wave wave4 max-md:opacity-30"></div>
    <div class="wave wave3 max-md:opacity-30"></div>
    <div class="wave wave2"></div>
    <div class="wave wave1"></div>
  </div>
</template>

<script setup lang="ts">
const containerRef = ref<HTMLElement | null>(null)
const isVisible = ref(true)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => { isVisible.value = entry.isIntersecting },
    { threshold: 0 }
  )
  if (containerRef.value) observer.observe(containerRef.value)
  onUnmounted(() => observer.disconnect())
})
</script>
