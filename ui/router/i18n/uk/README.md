# Клієнтський JSON-інкрементний маршрутизатор на основі протоколу чистих масивів

Перехоплює внутрішні посилання з того самого домену, забезпечуючи перемикання сторінок без перезавантаження шляхом завантаження даних у форматі чистого масиву. Підтримує одночасну відміну запитів, кешування в пам'яті, попереднє отримання даних при наведенні, запам'ятовування положення прокручування, перемикання на місці при помилці 404 та хуки прогресу завантаження.

## Приклад використання

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Параметри та експортовані функції

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})` — ініціалізує маршрутизатор і повертає `[go, curState, cacheClear, unmount]`
- Необов'язкові налаштування: `main` (основний контейнер або селектор, за замовчуванням `main.SiteMain`), `skip_li` (пропуск префікса), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Коди стану: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Індекси елементів кортежу маршруту: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Індекси елементів кортежу результату: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
