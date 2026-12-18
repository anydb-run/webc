# მხოლოდ მასივის პროტოკოლზე დაფუძნებული კლიენტური JSON-ის ინკრემენტული მარშრუტიზატორი

იჭერს იმავე წყაროს შიდა ბმულებს, მხოლოდ მასივის მონაცემების ჩატვირთვით ახორციელებს განახლების გარეშე გვერდის გადართვას; მხარს უჭერს პარალელურ გაუქმებას, მეხსიერის ქეშს, ჰოვერით წინასწარ ჩატვირთვას, სქროლის პოზიციის მახსოვარს, 404-ის ადგილზე გადართვას და ჩატვირთვის პროგრესის ჰუკებს。

## გამოყენების მაგალითი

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

## პარამეტრები და ექსპორტები

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：ინიციალიზებს მარშრუტიზატორს და აბრუნებს `[go, curState, cacheClear, unmount]`
- საოპცილო კონფიგურაცია：`main`（მთავარი კონტეინერი ან სელექტორი，ნაგულისხმევად `main.SiteMain`）、`skip_li`（პრეფიქსის გამოტოვება）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- მდგომარეობის კოდები：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- მარშრუტის მეტუპლურის ინდექსები：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- დაბრუნებული მეტუპლურის ინდექსები：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
