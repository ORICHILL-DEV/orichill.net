/**
 * Защита текста от выделения и копирования.
 *
 *  - На всём сайте текст не выделяется и не перетаскивается (кроме полей ввода).
 *  - На защищённых страницах (frontmatter `protect: true`, например правила) дополнительно
 *    запрещены копирование, вырезание, контекстное меню, сочетания клавиш
 *    «выделить всё / копировать / сохранить / печать / исходный код» и печать страницы.
 *
 * Полностью защитить текст в браузере невозможно, но обычное копирование это перекрывает.
 * Кнопки «Копировать» сайта работают: они пишут в буфер сами, мимо выделения.
 */

const PROTECTED_CLASS = 'oc-protected'
const NOTICE = 'Текст правил ORICHILL защищён от копирования. Читайте их на www.orichill.net/wiki/main/rules'

const isEditable = (t: EventTarget | null) => {
  const el = t instanceof Element ? t : (t as Node | null)?.parentElement
  return !!el?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]')
}
const strict = () => document.documentElement.classList.contains(PROTECTED_CLASS)

export function setProtected(on: boolean) {
  document.documentElement.classList.toggle(PROTECTED_CLASS, on)
  if (on) window.getSelection()?.removeAllRanges()
}

export function installProtection() {
  // выделение мышью, двойным щелчком и долгим нажатием на телефоне
  document.addEventListener('selectstart', (e) => {
    if (!isEditable(e.target)) e.preventDefault()
  })
  // перетаскивание текста, картинок и ссылок
  document.addEventListener('dragstart', (e) => {
    if (!isEditable(e.target)) e.preventDefault()
  })

  // дальше только защищённые страницы
  const block = (e: Event) => {
    if (!strict() || isEditable(e.target)) return
    e.preventDefault()
    e.stopPropagation()
  }
  document.addEventListener('contextmenu', block, true)
  document.addEventListener('cut', block, true)
  document.addEventListener('copy', (e) => {
    if (!strict() || isEditable(e.target)) return
    e.preventDefault()
    e.stopPropagation()
    // если что-то всё же выделено, в буфер попадает только напоминание
    e.clipboardData?.setData('text/plain', NOTICE)
  }, true)

  document.addEventListener('keydown', (e) => {
    if (!strict() || isEditable(e.target)) return
    const k = e.key.toLowerCase()
    const mod = e.ctrlKey || e.metaKey
    const combo =
      (mod && ['a', 'c', 'x', 's', 'p', 'u'].includes(k)) || // выделить всё, копировать, сохранить, печать, исходный код
      (mod && e.shiftKey && ['i', 'j', 'c'].includes(k)) || // инструменты разработчика
      k === 'f12'
    if (combo) {
      e.preventDefault()
      e.stopPropagation()
    }
  }, true)

  // на всякий случай снимаем выделение, если браузер его всё же поставил
  document.addEventListener('selectionchange', () => {
    if (!strict()) return
    const s = window.getSelection()
    if (s && !s.isCollapsed && !isEditable(s.anchorNode)) s.removeAllRanges()
  })
}
