# გლობალური ქსელისა და ინტერფეისის კონფიგურაცია

მსუბუქი გლობალური კონფიგურაციისა და მოთხოვნების ხელსაწყოების მოდული, დაფუძნებულია `@i18n.site/icode/hix/net.js`-ზე, არ ცვლის `globalThis.fetch`-ს.

- `netConf(opt_li)`: `[კვანძის მუდმივა, მნიშვნელობა]` ტუპლური სიის საშუალებით გლობალური API წინსატანის, ტრანსპორტული ფენის, კაპჩის მართვისა და შეცდომის დასავრცელების კონფიგურაცია
- `apiUrl(path)`: ფარდობითი სავიწყო გლობალურ `NET_API` (`CONF[NET_BASE]`) წინსატანს ემატება, აბსოლუტური მისამართი უცვლელი დაბრუნდება
- `fReq` / `fTxt` / `fJson` / `fBin`: ნაგულისხმევად აკრედიტატივებს შეიცავს და ავტომატურად უწყობს მიმდინარე `@webc.site/i18n` ენის თავს `accept-language`-ს, ქსელური ან არაგანმანაკვეთილი სტატუსი ავტომატურად აქამებებს `NET_ON_ERR`-ს
- `fRaw(url, init)`: `apiUrl`-ს ემატება, აკრედიტატივებსა და `accept-language`-ს შეიცავს და `[status, Uint8Array]`-ს დაბრუნებს, სტატუსის კოდებს თავად გამიჯვარებულ ბინარულ კომპონენტებისთვის
- `optPick(opt_li, key)`: `[[კვანძი, მნიშვნელობა], ...]` სიიდან კონფიგურაციის პარამეტრებს მოგვიანებით ჩაწერის გადაწერის თანმიმდევრობით წიგნიანს

## კონფიგურაციის მუდმივები

- `NET_API`: მთავარი API წინსატანი, ჩაიწერება `set(NET_BASE, val)`-ში
- `NET_FETCH`: მომხმარებლის ტრანსპორტული ფუნქცია `(url, init) => Promise<Response>`, `null`-ის გადაცემით ნატივ `fetch` აღდგება
- `NET_ON_CAPTCHA`: `set(ON_CAPTCHA, fn)`-ში რეგისტრირებული კაპჩის მმართველი ფუნქცია
- `NET_ON_ERR`: გლობალური შეცდომის დასავრცელება `(url_label, err_or_status) => void`

```js
import {
  NET_API,
  NET_ON_CAPTCHA,
  NET_ON_ERR,
  netConf
} from './ui/net/_.js'
import { captchaSolve } from './ui/Captcha/_.js'
import { toastErr } from './ui/Toast/_.js'

// გლობალური ინტერფეისის წინსატანის, კაპჩის პაპ-აპისა და შეცდომის შეტყობინების კონფიგურაცია
netConf([
  [NET_API, 'https://api.example.com'],
  [NET_ON_CAPTCHA, captchaSolve],
  [NET_ON_ERR, (label, err) => toastErr(label + ' ' + err)]
])
```
