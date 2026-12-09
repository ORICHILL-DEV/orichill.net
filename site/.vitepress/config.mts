import { defineConfig } from 'vitepress'
import footnote from 'markdown-it-footnote'
import sidebar from './sidebar'
import { withIcon as i } from './icons'
import { seasonScript } from './season'

const SITE = 'https://www.orichill.net'

export default defineConfig({
  lang: 'ru-RU',
  title: 'ORICHILL',
  titleTemplate: ':title · ORICHILL',
  description: 'ORICHILL: хардкорное ванильное выживание Minecraft с PvE, RPG и полу-RP.',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark',
  sitemap: { hostname: SITE },
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/img/logo.png' }],
    // сезонная тема (Хэллоуин, Новый год) ставится до отрисовки, см. season.ts
    ['script', {}, seasonScript],
    ['meta', { name: 'robots', content: 'noai, noimageai' }],
    ['meta', { name: 'theme-color', content: '#6000d4' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'ORICHILL' }],
    ['meta', { property: 'og:image', content: `${SITE}/img/cover.webp` }],
  ],
  markdown: {
    config: (md) => md.use(footnote),
    container: {
      tipLabel: 'Совет',
      warningLabel: 'Внимание',
      dangerLabel: 'Важно',
      infoLabel: 'Информация',
      detailsLabel: 'Подробнее',
    },
  },
  themeConfig: {
    logo: '/img/logo.png',
    siteTitle: 'ORICHILL',
    nav: [
      { text: i('House', 'Главная'), link: '/' },
      { text: i('BookOpen', 'Вики'), link: '/wiki/', activeMatch: '^/wiki/(?!main/rules)' },
      { text: i('ScrollText', 'Правила'), link: '/wiki/main/rules', activeMatch: '^/wiki/main/rules' },
      // ссылка на карту перехватывается темой и открывает окно поверх страницы
      { text: i('Map', 'Карта'), link: 'https://map.orichill.net/', target: '_self' },
      { text: i('ShoppingBag', 'Магазин'), link: '/store/', activeMatch: '^/store' },
    ],
    sidebar,
    socialLinks: [
      { icon: 'discord', link: 'https://discord.orichill.net/', ariaLabel: 'Discord' },
      { icon: 'telegram', link: 'https://t.me/orichill', ariaLabel: 'Telegram' },
      { icon: 'vk', link: 'https://vk.com/orichill', ariaLabel: 'ВКонтакте' },
    ],
    footer: {
      message:
        '<a href="/legal/user_agreement">Пользовательское соглашение</a> · <a href="/legal/privacy_policy">Политика обработки персональных данных</a> · <a href="/legal/authorities">Для государственных органов</a> · 14+<br>Не является официальным продуктом Minecraft. Не связан с Mojang AB и Microsoft и не одобрен ими.',
      copyright: '© 2023–2026 ORICHILL. Все права защищены.',
    },
    search: {
      provider: 'local',
      options: {
        // Индекс поиска: ссылки (wiki.orichill.net и т.п.) не индексируем, чтобы запрос
        // «wiki» не находил юридические документы; вики находится и по латинице.
        _render(src, env, md) {
          let text = src.replace(/https?:\/\/[^\s,)\]>]+/g, '')
          if (env.relativePath === 'wiki/index.md') text += '\n\nWiki — вики сервера ORICHILL.'
          return md.render(text, env)
        },
        miniSearch: {
          searchOptions: { boost: { title: 6, titles: 3, text: 1 }, fuzzy: 0.15, prefix: true },
        },
        translations: {
          button: { buttonText: 'Поиск', buttonAriaLabel: 'Поиск' },
          modal: {
            noResultsText: 'Ничего не найдено',
            resetButtonTitle: 'Сбросить',
            footer: { selectText: 'выбрать', navigateText: 'перейти', closeText: 'закрыть' },
          },
        },
      },
    },
    outline: { label: 'На этой странице', level: [2, 3] },
    docFooter: { prev: 'Назад', next: 'Далее' },
    lastUpdated: { text: 'Обновлено' },
    notFound: {
      title: 'Страница не найдена',
      quote: 'Похоже, эту часть мира ещё не сгенерировали.',
      linkLabel: 'На главную',
      linkText: 'На главную',
    },
    darkModeSwitchLabel: 'Тема',
    lightModeSwitchTitle: 'Светлая тема',
    darkModeSwitchTitle: 'Тёмная тема',
    sidebarMenuLabel: 'Меню',
    returnToTopLabel: 'Наверх',
    langMenuLabel: 'Язык',
    externalLinkIcon: true,
  },
})
