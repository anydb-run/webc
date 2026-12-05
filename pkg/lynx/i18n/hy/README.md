# @webc.site/lynx

Առանց React-ի [Lynx](https://lynxjs.org/)-ի հիմքում գտնվող Element PAPI-ի փաթեթավորումն ու երկհոսքային բազմալեզու կամրջի գրադարանը։

Ապահովում է [@webc.site/web](https://www.npmjs.com/package/@webc.site/web)-ի ստորագրությանը համապատասխանող հանգույցային բնիկ մեթոդներ, որոնք նույն բաղադրիչների կոդը առանց շրջանակի գործարկման շերտի հնարավորություն են տալիս ուղղակիորեն կոմպիլյացնել `main.lynx.bundle`։

## Օգտագործում

Ցուցադրությունը վերցված է [basic.js](https://atomgit.com/anydb/webc/blob/main/pkg/lynx/examples/basic.js)-ից․

```js
import {
  $add,
  $b,
  $cls,
  $div,
  $on,
  $txt,
  eventDispatch
} from '@webc.site/lynx'
import { pageInit, renderFlagSet } from '@webc.site/lynx/page.js'

// Բազմապլատֆորմային հաշվիչի տեսքը կապել Lynx-ի էջի արմատային հանգույցին
const mount = (page) => {
  let count = 0
  const box = $div('Counter'),
    btn = $b('Btn'),
    label = $div('Label')

  $txt(btn, 'Add')
  $txt(label, 'Count: 0')
  $add(box, btn, label)
  $add(page, box)

  const unTap = $on(btn, 'tap', () => {
    ++count
    $cls(box, 'Counter Active')
    $txt(label, 'Count: ' + count)
  })

  return () => {
    unTap()
  }
}

export default mount
```

Հիմնական և հետին պլանի հոսքերի գործարկման ժամանակ կարելի է համապատասխանաբար կապել `mtsI18nBind`, `btsI18nBind` և `eventDispatch`՝ վերարտադրումն ու ըստ պահանջի բեռնումն իրականացնելու համար․

```js
globalThis.__webcEvent = eventDispatch
```

## Միջերեսներ

### Հանգույցների և իրադարձությունների բնիկ մեթոդներ

Ընդունված մուտքից արտահանվում է Web-կողմի ստորագրությանը համապատասխանող բնիկ մեթոդների հավաքածուն․

- Հանգույցների ստեղծում՝ `$new`, `$div`, `$b`, `$span`, `$a` (համապատասխանեցվում է `__CreateView` / `__CreateText` / `__CreateElement`), `$img` (`__CreateImage`), `$scroll` (`__CreateScrollView`) և `$root()`։
- Հանգույցների թարմացում՝ `$txt(el, text)` (ներքևում `WeakMap`-ի միջոցով պահպանվում են `__CreateText`-ն ու `__CreateRawText`-ը և միաձուլվում միկրոգործողությունների թարմացմանը), `$cls`, `$attr`, `$style`, `$add`, `$ins`, `$rm`։
- Իրադարձությունների մեխանիզմ՝ `$on(el, evt, fn)`-ը հիմնված է թոքենների և ռեկուրսիվ ֆունկցիաների հավաքածուի վրա՝ բազմապատկելով `__AddEvent`-ը (click-ը համապատասխանեցվում է tap-ին)․ `eventDispatch(token, evt_data)`-ը գլոբալ մուտքից փոխանցում է գրանցված ռեկուրսիվ ֆունկցիաների գործարկումը։
- Տեղապահ համատեղելիություն՝ `$esc()`-ը վերադարձնում է դատարկ գործողության կապազանցման ֆունկցիա, ինչը հնարավորություն է տալիս առանց պայմանների կանչել այն բիզնես կոդում։

### Էջի կյանքի ցիկլը և թարմացումը

`@webc.site/lynx/page.js`-ից ներմուծել․

- `pageInit(page)`՝ գրանցել էջի արմատային հանգույցը՝ `PAGE`, և `__GetElementUniqueID` նույնականացուցիչը։
- `renderFlagSet(flag)`՝ նշել, թե արդյոք գտնվում է առաջին կադրի համաժամանակյա վերարտադրման փուլում․ այդ ընթացքում լրացուցիչ միկրոգործողությունների թարմացումներ հերթի մեջ չեն դրվում։
- `flushSchedule()` / `flushNow()`՝ միկրոգործողությունների միջոցով միավորել DOM-ի բնիկ մեթոդների բազմակի փոփոխությունները և մեկանգամյա կանչել `__FlushElementTree`-ը։

### Երկհոսքային լեզվային փաթեթների կամրջում

`@webc.site/lynx/bridge.js`-ից ներմուծել (հաստատունները `MSG_I18N_LOAD` և `MSG_I18N_DATA` սահմանված են `const.js`-ում)․

- `mtsI18nBind(onMessage, i18nApply)`՝ հիմնական հոսքում լսում է `webc:i18n:data`-ը, լեզվային փաթեթ ստանալուց հետո այն գրում է ռունտայմի կաշվածոցում և գործարկում էջի թարմացումը։
- `btsI18nBind(page, lang_map, fetchFn = globalThis.fetch)`՝ հետին պլանի հոսքում լսում է `webc:i18n:load`-ը, `lang_map`-ի համաձայն պահանջում համապատասխան լեզվի կոմպակտ JSON փաթեթը և վերադարձնում այն հիմնական հոսքին։

### clipWrite

`@webc.site/lynx/clip.js`-ից ներմուծել և `globalThis.NativeModules?.bridge?.send('clipboard:write', text)`-ի միջոցով գրել կտավի բովանդակությունը հյուրընկալող համակարգ։

### scrollBind

`@webc.site/lynx/scroll.js`-ից ներմուծել․

- `scrollBind(root, view, _inner, bar, si, is_h = false)`՝ սահմանել `scroll-view`-ի սահքի ուղղությունը և թաքցնել համակարգային սահքի շերտը, լսել `scroll` և `contentsizechanged` իրադարձությունները՝ համաժամանակեցնելով սահիկի դիրքն ու թափանցիկությունը, վերադարձնել `[sync, unmount]`։
