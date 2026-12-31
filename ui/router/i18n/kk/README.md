# Клиенттік роутинг және бет ауысуы

Төрт міндетті функция арқылы роутингті бастаңыз. Опциялық мінез-құлықты реттегеннен кейін `mount(main)` шақырып басты контейнерді байланыстырып, сайт іші сілтемелерді тоқтатуды бастаңыз.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Төрт міндетті функция

- `routeParse(pathname, hash)` `[lang, out, hash, canonicalPath?]` қайтарады: ретімен тіл, бет таңбасы, ілме және нормативті жол.
- `pageLoad(lang, out, signal)` бет деректерін алып, `[RT_OK, page_li, side_li?]` қайтарады. Бет табылмағанда `[RT_NOT_FOUND, page_li]`, желі қатесінде `[RT_NET_ERR, err]` қайтарады.
- `viewLoad(page_li, is_nf, signal)` көрініс модулін жүктейді, `is_nf` 404 беті ме екенін білдіреді.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` көріністі орнатады, осы беттің босату функциясын қайтара алады.

## Опциялық мінез-құлық

- `setKeepScroll(['ui/index'])` скролл позициясын есте сақтау қажет бет таңбаларының тізімін көрсетеді. Кеткенде жол мен сұрау параметрлері бойынша позицияны сақтайды; қарапайым сілтеме арқылы оралғанда көрініс орнатқан соң лезден қалпына келтіреді. Ілмелі сілтемелер мақсатқа басымдықпен орналастырады, ал браузердің алға мен артқа жүлдеде әлі де кеткендегі позицияны қалпына келтіреді.
- `setSkip(prefix_li)` өткізіп жіберілетін жол алдыңғы бөліктерін орнатады. `setHashRoute(true)` офлайн ілме роутингі үшін қолданылады. `setCache(false)` және `setPrefetch(false)` сәйкесінше бет кешін және үстелде алдын ала жүктеуді өшіреді.
- `setOnStart(fn)` сұраныстан бұрын `fn(url)` орындайды, жүктеуді тоқтату нұсқауын қайтаратын функция қайтара алады. `setInitialCleanup(fn)` басты беттің босату логикасын береді.
- `setOnSwap(fn)` көрініс алмасудан бұрын `fn(page_li, side_li, route_li, is_nf, signal)` орындайды. `setOnDone(fn)` аяқталғаннан кейін `fn(url, canonicalPath, hash, is_nf)` орындайды. `setOnError(fn)` `fn(url, err)` қабылдайды.

## Бет операциялары

`go(url, force?)` навигация бастайды, `curState()` қазіргі орны оқиды, `cacheClear()` кеші тазалайды. Қолданбадан шығқанда `unmount()` шақырылып, жүріп жатқан сұраныстар тоқтатылады, тыңдаушылар жойылып қазіргі бет босатылады.
