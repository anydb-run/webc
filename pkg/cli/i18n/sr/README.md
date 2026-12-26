# @webc.site/cli

`webc` alat komandne linije, zadužen za generisanje skela komponenti, toplotno ažuriranje i debugovanje, dvokoračnu izgradnju samostalnih Web komponenti, sinhronizaciju komponenti putem Git-a i relativnih putanja mekih veza, kompilaciju prevoda na više jezika i izgradnju statičkih izložbenih sajtova.

Свака подкоманда истовремено се извози као модул по путањи и може се програмски позвати у Node или Bun скриптама.

## Инсталација

Инсталирајте глобалну алатку за командну линију (потребно је прво инсталирати [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

## Користење

Креирајте и прегледајте појединачну компоненту или комплетан изложбени сајт:

```sh
# Генериши компоненту, стилове, језичке записе и шаблон за демонстрацију у оквиру ui/Alert
webc new Alert

# Покрените развојни сервер изложбеног сајта за целу библиотеку
webc dev

# Покрени сервер за отклањање грешака за једну компоненту
webc dev Copy
```

Dvokoračna izgradnja samostalne komponente ili sinhronizacija komponenti mekih veza iz `webc` repozitorijuma roditeljske mape.

```sh
# Први корак: компилујте ui/ у читљиве, релативне путање, компоненте без npm зависности за преузимање (dist/dl)
webc dl

# Други корак: генеришите из dist/dl компресоване производе са онлајн URL import за CDN/npm објаву (dist/pub)
webc pub

# U roditeljskoj mapi klonira ili ažurira ../webc, skenira reference u projektu i meko povezuje komponente i njihove transitive zavisnosti u ext/webc
webc add

# Eksplicitno meko povezuje specificiranu komponentu ili preskaže git pull i koristi lokalni repozitorijum
webc add Copy --no-pull
```

Преведите и изградите презентациони сајт или језички пакет:

```sh
# Валидирајте .nt синтаксу и изведите инкрементални превод преко @i18n.site/sdk
webc tran

# Само компајлирајте језичке пакете у dist/i18n
webc i18n

# Изгради независан презентациони сајт (истовремено извези пакет онлајн компоненти у /c/ и језичке пакете за демонстрацију са лењим учитавањем по компонентама); могуће је покренути локални преглед
webc site --preview
```

## Аргументи командне линије

### `new <name>`

Prvo slovo određuje tip skela. Postojeći direktoriji se ne prepisuju.

- `webc new motionCurve` koristi camelCase imenovanje i generiše ulaz čiste skripte `_.js` i `i18n/<from>/README.md` sa odloženom objavom.
- `webc new Alert` koristi PascalCase imenovanje i generiše ulaz komponente, stilove, dokumentaciju, terminološki unos komponente i nezavisnu demonstraciju.

- `<name>`: обавезан позициони параметар, име компоненте
- `--ui-dir`: корен директоријум библиотеке компоненти, подразумевано `ui`
- `--from`: код изворног језика, подразумевано `zh`
- `--cat`: Naziv kategorije koji se upisuje u `site/compGroup.js` (lowercamelcase se podrazumevano svrstava u `cat_js`)

### `check`

Jednoliko izvodi proveru jedinica stilova, statički normativni čuvar repozitorijuma, proveru simboličke veze `ext/webc` (ako postoji, prema roditeljskom direktorijumu `../webc/ui`) i `knip`. U slučaju greške, izlazi sa statusom koji nije nula.

### `dev [comp]`

Покрени сервер за изолационо отклањање грешака једне компоненте или за развој презентационог сајта.

- `[comp]`: опционално име компоненте; када је изостављен, покренуће се цео изложбени сервис
- `--ui-dir`: корен директоријум библиотеке компоненти, подразумевано `ui`
- `--site-dir`: директоријум изворног кода изложбеног сајта, подразумевано `site`
- `--conf, -c`: путања до конфигурационе датотеке сајта; подразумевано се чита `<site-dir>/site.nt`
- `--from`: код изворног језика, подразумевано `zh`
- `--port`: Web порт за отклањање грешака, подразумевано `3000`
- `--host`: адреса домаћина за слушање, подразумевано `127.0.0.1`

### `dl`

Прва фаза изградње: компилујте директоријум компоненте у читљив, без npm зависности, независан ESM директоријум (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, заједнички рантим `_/` и `manifest.json`).

- `--ui-dir`: корен директоријум библиотеке компоненти, подразумевано `ui`
- `--from`: код изворног језика, подразумевано `zh`
- `--out`: директоријум излаза, подразумевано `dist/dl`
- `--tran`: пре изградње изведите инкрементални превод `tran`, подразумевано `false`

### `pub`

Друга фаза изградње: чита искључиво из `dl` излазног директоријума, генерише корен директоријум са компресованим `<Comp>.js` (улинисан CSS, дедупликовани `svg/<hash>.js`, директоријум појединачне компоненте `i18n/<Comp>/<lang>.js`) и `dl/` поддиректоријум — двословни објавни пакет.

- `--dl`: директоријум резултата прве фазе изградње, подразумевано `dist/dl`
- `--out`: директоријум излаза објавног пакета, подразумевано `dist/pub`
- `--name`: назив генерисаног `package.json` пакета, подразумевано `@webc.site/ui`
- `--ver`: наведена верзиона број пакета; када је изостављен, чита се из тренутног радног директоријума `package.json` или се враћа на `0.1.0`

### `add [comp..]`

U roditeljskoj mapi domaćinskog projekta automatski klonira ili fast-forward vuče `webc` repozitorijum (podrazumevano `../webc`), skenira izvorni kod projekta i ugrađene prikaze omogućene u `site.nt`, a zatim meko povezuje potrebne komponente i njihove transitive zavisnosti relativnim putanjama u `ext/webc`. Ako radni prostor ima nezapise promene ili je u offline režimu, zadržava lokalnu kopiju i nastavlja sinhronizaciju mekih veza.

- `[comp..]`: opcioni pozicioni parameter; ako se izostavi, automatski se skeniraju reference u projektu; ako se navede, meko se povezuju date komponente i njihove transitive zavisnosti
- `--ext, --out`: ciljni spoljašnji direktorijum za komponente, podrazumevano `ext/webc`
- `--from`: direktno navodi lokalni `ui` direktorijum, preskače `git clone` i `git pull`
- `--repo`: adresa Git repozitorijuma korišćena pri kloniranju `webc`, podrazumevano `https://atomgit.com/anydb/webc.git`
- `--site-dir`: direktorijum sa konfiguracijom i ulaznom tačkom sajt-a za skeniranje omogućenih ugrađenih prikaza, podrazumevano `site`
- `--pull` / `--no-pull`: da li se izvršava `git pull` kada roditeljska mapa već ima `webc` repozitorijum, podrazumevano `true`
- `--list`: navodi meko povezane komponente i njihov status
- `--check`: provera da li postoje prekinute, pogrešne ili konfliktne meke veze; u slučaju anomalije izlazi sa nenultim statusnim kodom
- `--prune`: uklanja meke veze koje više nisu referencirane iz izvornog koda projekta ni transitive zavisnosti

Komponente sa višejezičkom podrškom zavise (preko relativnog uvoza) od `$i18n/_.js`. `webc dl` kompiluje ulaznu tačku komponente, JS module pomenute iz ulazne tačke i `$i18n` makro u `default.js`. `webc add` automatski povezuje taj modul i njegove transitive zavisnosti; za samostalno povezivanje koristi se `webc add '$i18n'`, a nakon objave na CDN odgovara `$i18n.js`.

### `site [mode]`

Изаберите режим грађења помоћу `webc site app`, `webc site page` или `webc site s3`. Ако се режим не наведе, гради се `page`. У оквиру репозиторијума `bun site` може заменити `webc site`.

```text
dist/site/
  app/
    index.html
    app.js
  page/
    index.html
    zh/doc/dev.html
    zh/doc/dev.md
    llms.txt
    zh/llms.txt
    sitemap.xml
    zh/sitemap.xml.gz
    a/<hash>.js
    a/<hash>.css
    a/<hash>.json
    c/Copy.js
```

- `app` је погодан за WebView на мобилним уређајима. Улазна тачка користи руте у облику `#/zh/doc/dev`. Подаци о страницама, демо-примери, одреднице и зависности кода спајају се у једну JS датотеку. Стилови су уграђени у пакет и користе системске фонтове. Пословни API-и и даље обезбеђује апликација.
- `page` поставља цео `page/` у корен сајта. Сервер мора да мапира `/zh/doc/dev` на `/zh/doc/dev.html`. Навигације унутар сајта учитавају JSON по потреби. Задржати 404, RSS, мапу сајта, иконе и `/c/` пакет компоненти.
- `s3` се гради само у меморији. Домен ресурса обезбеђује хашоване ресурсе и текст у формату `<hash>.md`, док главни сајт обезбеђује веб-странице, индекс и сајт-мапу. Домен ресурса мора да дозволи приступ са главног сајта преко CORS-а. Почетна страница користи `index.html`, док се за остале странице директно користе кључеви објеката попут `zh` и `zh/doc/dev`. Стари линк `/zh/` преусмерава се помоћу 301 на `/zh`, уз очување упитних параметара.

Оба онлајна режима објављују [llms.txt](https://llmstxt.org/) и `sitemap.xml` у корену сајта. Модел одабира језик из `/llms.txt`, а затим из `/zh/llms.txt` тражи одговарајући Markdown текст. Претраживачким системима довољно је да поднесу `/sitemap.xml`, у коме су наведени gzip делови за сваки језик. Адреса текста за `page` изгледа као `/zh/doc/dev.md`, а адреса за `s3` састављена је од `s3.prefix` и назива фајла. Побрините се да текст буде јавно доступан.

Поставке објављивања уписати у `site/site.nt`; `url` служи за генерисање канонских адреса и апсолутних линкова у индексу.

```nt
url: https://webc.site
out: dist/site
from: zh

lang:
  default: en
  order:
    - en
    - zh

preview:
  host: 127.0.0.1
  port: 4173

page:
  prefix: /a/

s3:
  prefix: https://assets.example.org/
  extensionless: true
```

- `out` одређује коренски директоријум за излаз `page` и `app`. `from` одређује изворни језик који се користи при скенирању страница и превођењу.
- `lang.default` je jezik koji se koristi kada jezik posetioca ne odgovara podržanima, podrazumevano `en`, mora biti jezik koji sajt podržava; `lang.order` određuje prioritarni redosled u jezičkom meniju.
- Ако превод објављене странице недостаје, празан је или је означен као нацрт, изградња једном наведе све недостајуће ставке и задржи претходни објављени директоријум.
- `page.prefix` задаје путању ресурса, по подразумеваној вредности `/a/`. Ако се промени на `/static/`, ресурси ће се такође сачувати у `page/static/`.
- У `s3.prefix` унесите домену и путању засебне ресурсне домене. Пре објављивања замените пример домена. Постављање `s3.extensionless` на `false` задржава изворне екстензије свих врста датотека.
- За `page` се може подесити `cdn_out` како би се одредио засебан излазни директоријум за ресурсе. Излазни директоријум се разрешава у односу на радни директоријум и брише се током израде, зато користите наменски директоријум.
- Подешавањем `tran: true` на највишем нивоу може се покренути инкрементално превођење пре локалне израде. У S3 режиму читају се само постојећи преводи.

`publish.js` i `site.nt` nalaze se u istom direktorijumu i učitavaju se tokom izgradnje. Donji primer omogućava da Page upakira zavisnosti, a da S3 učitava navedenu verziju `lang` sa jsDelivr. Ako Page takođe koristi istu mapu, dodajte `page: { importmap }` u izvezeni objekat.

```js
const importmap = {
  '@i18n.site/lang/': 'https://cdn.jsdelivr.net/npm/@i18n.site/lang@0.3.0/'
}

export default {
  s3: { importmap }
}
```

- Кључеви у `importmap` могу прецизно одговарати модулима или, помоћу префикса пакета који се завршава са `/`, подударати са подпутањама. Вредности префиксне мапе такође морају да се завршавају са `/`. Ако мапа није наведена, користе се локалне зависности за паковање. App увек спакује зависности.
- U `publish.js` podesite `s3.publish(assets, pages)`. Građala u memoriji skuplja kompletan manifest i čeka da se callback za objavljivanje završi. Oba objekta imaju putanju kao ključ i `[Buffer, MIME tip]` kao vrednost. Ako callback nije definisan, izvršava se samo gradnja.
- S3 generiše i kompresuje HTML po jezicima. Stranice preko fiksne `/B.js` učitavaju stilove, mapiranje uvoza i poslovne skripte. Višejezične veze se upisuju u mapu sajta.
- При објављивању подесите `Content-Type` у складу са врстом објекта. Најпре отпремите ресурс са хешем. При првом повезивању најпре напишите `B.js`, а затим обичну страницу и почетну страницу. При наредним објављивањима, након почетне странице, пребаците `B.js`. За `/B.js` подесите `Cache-Control: no-store` и омогућите CDN-у и раднај нити сервиса да прескоче кеширање.
- `webc site s3 --preview` služi stranice i statičke resurse direktno iz memorije i preskače callback za objavljivanje. Osim korenog puta, adrese koje na kraju imaju kosu crtu usmeravaju 301 na adrese bez nje, uz čuvanje parametara upita.
- Називи ресурса потичу из хеша коначног садржаја. Градитељ најпре обрађује реферисане датотеке, затим преписује референце и израчунава хеш датотека виших нивоа. Ако се због делење на блокове формира циклус, грађење не успева и приказује се ланац референци.

```sh
webc site app
webc site page --preview
webc site s3
```

- `--conf` или `-c` задају датотеку конфигурације сајта; подразумевано се чита `site/site.nt`.
- `--preview` покреће сервис за преглед након грађења; адреса на којој се ослушкује одређена је поставкама `preview.host` и `preview.port`.

### `i18n`

Скенирајте све језичке ставке компоненти у директоријуму и компилујте развојне језичке пакете по модулу компоненте или продукцијске сакупљене хаш-садржаја језичке пакете.

- `--dir`: низ скенираних директоријума, подразумевано `['ui']`
- `--from`: код изворног језика за повратак, подразумевано `zh`
- `--mode`: режим компилације, подржава `prod` и `dev`, подразумевано `prod`
- `--suffix`: суфикс назива фајла продукцијског пакета; постављање на празан низ даје сиромашан хаш назив, подразумевано `.js`
- `--out`: локални директоријум излаза, подразумевано `dist/i18n`
- `--s3`: поставите продукцијске језичке пакете на објектно складиште и упишите вратени линк у `lang_map`, подразумевано `false`
- `--tran`: пре компилације позовите `tran` за превод ставки, подразумевано `false`
- `--include-demo`: да ли укључити ставке из `demo` директоријума, подразумевано `false`

### `tran`

Прво валидирајте једнослојну `.nt` синтаксу и интерполационе променљиве помоћу [@webc.site/compile](https://www.npmjs.com/package/@webc.site/compile), затим изведите превод ставки и документације преко [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

- `--dir`: низ директоријума за превод; када је празан и постоји `i18n.nt`, извршава се по правилима конфигурационог фајла
- `-c, --conf`: наведена путања до конфигурационог фајла задатка
- `--from`: код изворног језика, подразумевано `zh`
- `-t, --to`: наведена листа кодова циљног језика, подржава зарезом раздвојене или поновљене параметаре
- `--api-conf`: путања до конфигурационог фајла интерфејса модела (подразумевано чита `I18N_API_CONF` или системски директоријум `i18n.site/api.nt`)
- `-j, --jobs`: глобални лимит паралелности превода
- `--theirs`: када постоје Git ознаке конфликта, приоритетно узмите умирућу страну, подразумевано `false`
- `--purge`: очистите кеш преводних фајлова циљног директоријума и изађите, без позивања преводног интерфејса, подразумевано `false`
- `--check`: пре превода изведите `.nt` структурну валидацију; можете пропустити са `--no-check`, подразумевано `true`
- `--plain`: форсирајте ред по ред излаз преводног напретка; подразумевано терминал аутоматски освежавајућу траку напретка, подразумевано `false`
- `--quiet`: искључите реално-временски излаз преводног напретка, подразумевано `false`
- `--retry`：Broj runda automatskog dopunskog prevođenja u slučaju neuspeha dela datoteka, podrazumevano `3`

## Програмски интерфејс

Модули поднаредби налазе се у `@webc.site/cli/cmd/`, а њихове подразумевано извезене функције примају објекат опција или аргументе по позицији; називи параметара одговарају змијоликим облицима одговарајућих опција командне линије.

- `cmd/new.js`: `new(name, cwd = process.cwd(), ui_dir = 'ui', from_lang = 'zh')`, генерише директоријум компоненте и враћа његов апсолутни пут.
- `cmd/dev.js`: `dev({ comp, cwd, ui_dir, site_dir, conf, from_lang, cache_dir, port, host })`, подразумевано `comp` је празан, `port` је `3000`, `host` је `127.0.0.1`. Врће `{ web, url }`, цео режим сајта укључује и нормализовани `conf`.
- `cmd/dl.js`: `dl({ ui_dir, cwd, from_lang, out, tran })`, подразумевани излаз је `dist/dl`, а враћа `{ out_dir, comp_li, manifest }`.
- `cmd/pub.js`: `pub({ dl_dir, cwd, out, name, version })`, подразумевано чита из `dist/dl` и излази у `dist/pub`, назив пакета је `@webc.site/ui`, а враћа `{ out_dir, name, version, comp_li }`.
- `cmd/add.js`: `add(name_li = [], { cwd, ext, from, repo, site_dir, pull, spawnFn })` — klonira ili vuče `webc` repozitorijum roditeljske mape i meko povezuje komponente i transitive zavisnosti relativnim putanjama, vraća `{ created, skipped, repo, action }`; takođe izvozi `addCheck(cwd, ext_dir, from)`, `addPrune(cwd, ext_dir, from, site_dir)` i statusne konstante `ST_OK`, `ST_WRONG`, `ST_REAL`, `ST_BROKEN`.
- `cmd/i18n.js`: `i18n({ dir_li, cwd, from_lang, mode, suffix, out, s3, tran, api, to_li, include_demo })`, подразумевано скенира `['ui']`, режим је `prod`, а излаз `dist/i18n`; враћа `{ manifest, lang_map, asset_li, diag_li }`.
- `cmd/tran.js`: `tran({ cwd, conf, dir_li, from_lang, to_li, api, api_conf, jobs, theirs, clear, check, plain, quiet, retry, on_progress })`. Ако је `clear` истинито, враћа `{ cleared }`; у супротном враћа резултате превођења SDK-а. `on_progress(ev)` прима догађаје о напретку, чија поља обухватају `kind`, `done`, `total`, `hit`, `fail`, `out` и `msg`. Модул такође извози `progressRender(plain, out)`, који враћа повратну функцију за приказивање напретка.
- `cmd/site.js`: `site(cwd)` враћа задатак изградње сајта са конфигурисаним повратним функцијама за превођење и објављивање компоненти; након тога могу се наставити ланчана подешавања и позвати `build()`.

Podrazumevane vrednosti opcija centralizovane su u `@webc.site/cli/const.js`, uključujući `DEFAULT_UI_DIR`, `DEFAULT_SITE_DIR`, `DEFAULT_EXT_DIR`, `DEFAULT_FROM`, `DEFAULT_OUT`, `DEFAULT_DL_OUT`, `DEFAULT_PUB_OUT`, `DEFAULT_PKG`, `DEFAULT_WEBC_REPO`, `DEFAULT_SUFFIX` i `DEFAULT_RETRY`.

## Конфигурациони фајлови

### Конфигурација преводних задатака `i18n.nt`

Када се покрене `webc tran` без наведеног `--dir`, тражи `i18n.nt` у радном директоријуму:

```nt
-
  dir: ./**/i18n
  from: zh
  to:
    - en
```

- `dir`: путање или шаблони `i18n` директоријума за скенирање
- `from`: код изворног језика
- `to`: листа кодова циљног језика; када је изостављено, преводи се на све подржане језике

Конфигурација интерфејса модела `api.nt`, глосар `i18n.term.nt` и механизам кеширања превода управља се преко [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

### Вариабле окружења за постављање на објектно складиште

Приликом покретања `webc i18n --s3`, пакети језика отпремају се према хешу садржаја преко [@i18n.site/s3up](https://www.npmjs.com/package/@i18n.site/s3up). Помоћу `--suffix` одређујете да ли се записује објекат са екстензијом или без ње.
