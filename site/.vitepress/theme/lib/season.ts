import type { Season } from '../../season'
import { inBrowser } from './env'

/** Текущая сезонная тема (её ставит скрипт в <head>), или null вне праздников. */
export function currentSeason(): Season | null {
  if (!inBrowser) return null
  const s = document.documentElement.dataset.season
  return s === 'halloween' || s === 'newyear' ? s : null
}

/** Подпись для рамки первого экрана. */
export function seasonLabel(s: Season | null, now = new Date()): string | null {
  if (s === 'halloween') return `Хэллоуин ${now.getFullYear()}`
  if (s === 'newyear') return now.getMonth() === 11 ? `С наступающим ${now.getFullYear() + 1}` : 'С Новым годом'
  return null
}
