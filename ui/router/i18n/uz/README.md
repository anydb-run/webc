# Sof massiv protokoli asosidagi mijoz tomonidagi JSON inkremental yo'naltirgich

O'z domenidagi sayt ichki havolalarini to'sib olib, sof massiv ma'lumotlarini yuklash orqali sahifani yangilamasdan almashtiradi; bir vaqtda bekor qilish, xotira keshi, sira tushirishda oldindan olish, aylantirish pozitsiyasini eslab qolish, 404 holatida o'rnida almashtirish va yuklanish jarayoni ganchlarini qo'llab-quvvatlaydi.

## Ishlatish misoli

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

## Parametrlar va eksportlar

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: yo'naltirgichni boshlatadi va `[go, curState, cacheClear, unmount]` ni qaytaradi
- Tanlanadigan sozlamalar: `main` (asosiy konteyner yoki tanlovchi, standart `main.SiteMain`), `skip_li` (prefikslarni o'tkazib yuborish), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Holat kodlari: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Yo'nalish demeti indekslari: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Qaytish demeti indekslari: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)
