# រ៉ូទ័របង្កើន JSON សម្រាប់ក្លាយ ផ្អែកលើពិធីការអារេសុទ្ធ

រារាំងតំណភ្ជាប់ក្នុងគេហទំព័រដែលមានដែនដូចគ្នា ហើយសម្រេចការប្តូរទំព័រដោយមិនផ្ទុកវិញតាមរយៈការផ្ទុកទិន្នន័យអារេសុទ្ធ។ គាំទ្រការលុបចោលព្រមគ្នា កាស្សែក្នុងអង្គចងចាំ ការទាញយកជាមុនពេលលើកទ្រាប់ ការចងចាំទីតាំងរមូរ ការប្តូរនៅទីតាំងដដែលពេល 404 និងហុកដំណើរការផ្ទុក។

## ឧទាហរណ៍ប្រើប្រាស់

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

## ប៉ារ៉ាម៉ែត្រ និងការនាំចេញ

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`៖ ចាប់ផ្តើមរ៉ូទ័រ និងត្រឡប់មកវិញជា `[go, curState, cacheClear, unmount]`
- ការកំណត់ជម្រើស៖ `main`（ធាតុមេ ឬឈុតជ្រើសរើស ដែលតាមធម្មតាជា `main.SiteMain`）、`skip_li`（លើសបុព្វបទ）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- កូដស្ថានភាព៖ `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- សន្ទស្សន៍ទ្រីបល់រ៉ូទ័រ៖ `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- សន្ទស្សន៍ទ្រីបល់ត្រឡប់មកវិញ៖ `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
