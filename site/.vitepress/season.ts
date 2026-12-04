/**
 * Сезонные темы сайта.
 *
 * Тема выбирается по локальной дате посетителя:
 *   Хэллоуин  — 20 октября … 2 ноября,
 *   Новый год — 2 декабря … 18 января (включительно).
 *
 * Скрипт встраивается в <head> и ставит html[data-season] до отрисовки страницы,
 * поэтому обычная тема не мелькает перед праздничной.
 *
 * Посмотреть тему вне дат: ?theme=halloween, ?theme=newyear, ?theme=none.
 * Выбор держится до закрытия вкладки; ?theme=auto возвращает выбор по дате.
 */
export type Season = 'halloween' | 'newyear'

export const seasonScript = `(function () {
  var KEY = 'oc-season', s = null;
  function get() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { v ? sessionStorage.setItem(KEY, v) : sessionStorage.removeItem(KEY); } catch (e) {} }
  try {
    var q = (new URLSearchParams(location.search).get('theme') || '').toLowerCase();
    if (q === 'auto') set(null);
    else if (q === 'halloween' || q === 'newyear' || q === 'none') { set(q); s = q; }
  } catch (e) {}
  s = s || get();
  if (!s) {
    var n = new Date(), m = n.getMonth() + 1, d = n.getDate();
    s = (m === 10 && d >= 20) || (m === 11 && d <= 2) ? 'halloween'
      : (m === 12 && d >= 2) || (m === 1 && d <= 18) ? 'newyear' : 'none';
  }
  if (s === 'none') return;
  document.documentElement.setAttribute('data-season', s);
  var icon = document.querySelector('link[rel="icon"]');
  if (icon) icon.setAttribute('href', '/img/logo-' + s + '.png');
})();`
