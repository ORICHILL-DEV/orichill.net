<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData, useRoute, useRouter } from 'vitepress'
import { nextTick, onMounted, watch } from 'vue'
import mediumZoom, { type Zoom } from 'medium-zoom'
import FrameModal from './components/FrameModal.vue'
import Toaster from './components/Toaster.vue'
import { markCopyable } from './lib/toast'
import { isStorePath, openStore } from './lib/frames'
import { bindReveal, revealPage } from './lib/motion'
import { setProtected } from './lib/protect'

const route = useRoute()
const router = useRouter()
const { frontmatter } = useData()

// Страницы с protect: true (правила) защищены от копирования строже остальных
const syncProtect = () => setProtected(!!frontmatter.value.protect)

// Переход на /store из меню и ссылок открывает магазин окном поверх текущей страницы.
// Прямой заход по адресу www.orichill.net/store показывает магазин встроенным в страницу.
router.onBeforeRouteChange = (to) => {
  if (isStorePath(to) && !isStorePath(location.href)) {
    openStore()
    return false
  }
}
let zoom: Zoom | undefined

function bindZoom() {
  zoom ??= mediumZoom({ margin: 24, background: 'rgba(10, 6, 22, 0.86)' })
  zoom.detach()
  zoom.attach('.vp-doc img:not(.no-zoom)')
}

// На главной шапка прозрачная, пока виден верх первого экрана
function syncNav() {
  document.documentElement.classList.toggle('oc-nav-clear', route.path === '/' && window.scrollY < 24)
}

onMounted(() => {
  syncNav()
  syncProtect()
  window.addEventListener('scroll', syncNav, { passive: true })
  bindZoom()
  bindReveal()
  markCopyable()
})
watch(
  () => route.path,
  async () => {
    await nextTick()
    syncNav()
    syncProtect()
    revealPage()
    bindZoom()
    bindReveal()
    markCopyable()
  },
)
</script>

<template>
  <DefaultTheme.Layout />
  <FrameModal />
  <Toaster />
</template>
