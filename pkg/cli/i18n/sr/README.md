# @webc.site/cli

`webc` alat komandne linije, zadužen za generisanje skela komponenti, toplotno ažuriranje i debugovanje, dvokoračnu izgradnju samostalnih Web komponenti, sinhronizaciju komponenti putem Git-a i relativnih putanja mekih veza, kompilaciju prevoda na više jezika i izgradnju statičkih izložbenih sajtova.

Скрипт за изградњу користи интерфејс сајта преко `@webc.site/site`. Конфигурација провере пројекта увози се из `@webc.site/cli/knip.js`.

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
# Први корак: компајлирати ui/ у преузимањиве компоненте које су читљиве, користе релативне путање и задржавају неопходне спољне зависности (dist/dl)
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

# Изградити и прегледати статички сајт
webc site --preview
```

## Аргументи командне линије

### Креирати сајт

```sh
webc init demo --pages home,doc,blog,about
cd demo
bun install
bun run add
bun run check
bun run build
```

Повезати локални пакет алата помоћу `--local /path/to/webc`. Компоненте се повезују симболичким везама са истог изворног кода; када радите ван мреже, покрените `bun run add --no-pull`. Ако су потребни списак компоненти и странице са детаљима, додајте `ui` у `--pages`. Нове компоненте су подразумевано нацрти и прво се могу отклањати помоћу `webc dev Alert`.

### `new <name>`

Prvo slovo određuje tip skela. Postojeći direktoriji se ne prepisuju.

- `webc new motionCurve` koristi camelCase imenovanje i generiše ulaz čiste skripte `_.js` i `i18n/<from>/README.md` sa odloženom objavom.
- `webc new Alert` koristi PascalCase imenovanje i generiše ulaz komponente, stilove, dokumentaciju, terminološki unos komponente i nezavisnu demonstraciju.

- `<name>`: обавезан позициони параметар, име компоненте
- `--ui-dir`: корен директоријум библиотеке компоненти, подразумевано `ui`
- `--from`：изворни језик, подразумaвано се користи `from` сајта, а ако није конфигурисан, користи се `zh`
- `--cat`: Уписује назив категорије у `site/compGroup.js`. Подразумева се да се алатке у нижњем камелу сврставају у `cat_js`, а компоненте у горњем камелу у `cat_ui`. Адаптери `.api` прате компоненту истог имена.

### `check`

`webc check` и hook за commit деле заједничке провере јединица стилова, кодинг норма, зависности компоненти, симболичких веза и Knip. Станица за приказ компоненти проверава да ли јавне компоненте и њихови примери зависе од нацрта. Приликом креирања и провере компоненти чита се низ `GROUP_LI` из `site/compGroup.js`; називи у коментарима не сматрају се регистрованим.

- `import-cycle` наводи затворене циклусе настале статичким увозима и поновним извозима. Динамички увози, позиви `require` и ресурси учитани по изворном тексту или адреси не учествују у процени.
- `import-layer` указује на међуслојне референце. Компонента не сме да референцира сајт, позадински систем или алате за изградњу; сајт не сме директно да референцира позадински систем; алатни пакет не сме да референцира пројекат сајта или позадински систем. Динамички увози такође поштују ове границе.

Датотека `knip.config.js` у коренском директоријуму пројекта увози заједничку конфигурацију из `@webc.site/cli/knip.js`. `siteKnip(import.meta.dirname)` региструје стварне тачке улаза за изградњу и приказе које су омогућене прелазним путевима. Knip препознаје тестове преко `bun test` у `package.json`. Компоненте се наводе као засебни модули тек након омогућавања приказивања компонената. Помоћне функције и даље морају имати стварне позиваоце.

### `dev [comp]`

Покрените изолацијско отклањање грешака једне компоненте или развојни сервер за сајт приказа. Ако `--from` није наведен, користи се изворни језик сајта; независна библиотека компоненти подразумевано користи `zh`.

- `[comp]`: опционално име компоненте; када је изостављен, покренуће се цео изложбени сервис
- `--ui-dir`: корен директоријум библиотеке компоненти, подразумевано `ui`
- `--site-dir`: директоријум изворног кода изложбеног сајта, подразумевано `site`
- `--conf, -c`: путања до конфигурационе датотеке сајта; подразумевано се чита `<site-dir>/site.nt`
- `--from`：изворни језик, подразумaвано се користи `from` сајта, а ако није конфигурисан, користи се `zh`
- `--port`: Web порт за отклањање грешака, подразумевано `3000`
- `--host`: адреса домаћина за слушање, подразумевано `127.0.0.1`

### `dl`

Стање објављивања одређује се на основу `i18n/<from>/README.md` изворног језика. Компоненте са `publish: false` не улазе у пакет за преузимање. Ако јавна компонента директно или индиректно зависи од нацрта, команда генерише грешку пре чишћења излазног директоријума и наводи ланац зависности.

Компајлирати компоненте које могу да се објаве у читљиве, независне ESM директоријуме који задржавају неопходне спољне зависности (`<Comp>/_.js`, `<Comp>/_.css`, `<Comp>/i18n/<lang>.js`, заједничко рунтајм окружење `_/` и `manifest.json`).

- `--ui-dir`: корен директоријум библиотеке компоненти, подразумевано `ui`
- `--from`：изворни језик, подразумaвано се користи `from` сајта, а ако није конфигурисан, користи се `zh`
- `--out`: директоријум излаза, подразумевано `dist/dl`
- `--tran`: пре изградње изведите инкрементални превод `tran`, подразумевано `false`

### `pub`

Према именима датотека и резимеима у `dl/manifest.json`, учитати пакет за преузимање и занемарити датотеке ван списка. Ако нека датотека недостаје, путања је неважећа или резиме не одговара, процес се прекида. Генерисати двослојни пакет за објављивање: у корену сажети `<Comp>.js` (инлайновани CSS, уједињени и раздвојени `svg/<hash>.js`, директоријум `i18n/<Comp>/<lang>.js` за појединачну компоненту) и поддиректоријум `dl/`.

- `--dl`: директоријум резултата прве фазе изградње, подразумевано `dist/dl`
- `--out`: директоријум излаза објавног пакета, подразумевано `dist/pub`
- `--name`: назив генерисаног `package.json` пакета, подразумевано `@webc.site/ui`
- `--ver`: наведена верзиона број пакета; када је изостављен, чита се из тренутног радног директоријума `package.json` или се враћа на `0.1.0`

### `add [comp..]`

У родитељском директоријуму хост-пројекта аутоматски клонирајте или брзо повуците репозиторијум `webc` (подразумевано `../webc`), скенирајте пројекат ради проналажења конфигурисаних стилова и омогућених уграђених приказа, а затим потребне компоненте и њихове транзитивне зависности повежите симболичким линковима помоћу релативних путања у директоријум `ext` датотеке `site.nt`. При чишћењу симболичких линкова користите исти скуп улазних тачака. Прескочите повлачење ако у радном простору постоје неотправљене измене. Неуспело повлачење доводи до грешке; можете експлицитно изабрати локалну копију помоћу `--no-pull`.

- `[comp..]`: opcioni pozicioni parameter; ako se izostavi, automatski se skeniraju reference u projektu; ako se navede, meko se povezuju date komponente i njihove transitive zavisnosti
- `--ext, --out`: циљни директоријум, који преписује директоријум `ext` сајта; ако није конфигурисан, користи се `ext/webc`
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
- `page` деплоује цео `page/` у корен сајта. Сервер мора да мапира `/zh/doc/dev` на `/zh/doc/dev.html`. Унутарсајтовске везе учитавају JSON по потреби. Одржати 404, RSS, мапу сајта и иконе. Пакет компоненти у `/c/` генерише се само када је омогућен приказ компоненти и постоје компоненте које могу да се објаве.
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
- `page` може да подеси `cdn_out` како би одредио засебан излазни директоријум за ресурсе. Излазни директоријум разрешава се у односу на радни директоријум. Користите посебан директоријум; након успешне изградње биће у целини замењен.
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

При формалном прављењу изградње, локалне и спољашње компоненте се филтрирају у складу са описом изворног језика; при скенирању коренског директоријума пројекта такође се искључују нацрти. Експлицитно навођење директоријума са нацртима доводи до грешке. Развојни речник може садржати нацрте, али се они не могу отпремити. Овде се наводе пресликавања језика излаза команде и назива датотека.

- `--dir`: низ скенираних директоријума, подразумевано `['ui']`
- `--from`: изворни језик; подразумевано се користи вредност `from` сајта, а ако није конфигурисана, користи се `zh`
- `--mode`: режим компајлирања; подржани су `prod`, `comp` и `dev`, а подразумевани је `prod`
- `--suffix`: суфикс назива фајла продукцијског пакета; постављање на празан низ даје сиромашан хаш назив, подразумевано `.js`
- `--out`: локални излазни директоријум; у развојном режиму подразумевано `.cache/i18n`, а у осталим режимима подразумевано `dist/i18n`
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
