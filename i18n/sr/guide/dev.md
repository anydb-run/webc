# Ток развоја компоненти

Архитектура компонента за вишеструку реупотребу на четири нивоа и затворени циклус развоја.

## 1. Слови и поновна употреба заједничког кода

- Слој платформских примитива [pkg/](../../../pkg/): садржи компилатор, примитиве времена извршавања и алате за изградњу; без визуелних тема и пословне логике
- Слој алата у чистом JS-у（`ui/<name>/`, camelCase именујење, попут [dom](../../../ui/dom/)、[key](../../../ui/key/)、[lazyMount](../../../ui/lazyMount/)、[link](../../../ui/link/)、[outTap](../../../ui/outTap/)、[router](../../../ui/router/)、[rx](../../../ui/rx/)、[scrollHide](../../../ui/scrollHide/)、[scrollSpy](../../../ui/scrollSpy/)、[store](../../../ui/store/)）: садржи понашања и алате у чистом JS-у који се поново користе преко компоненти; не садржи `_.styl` нити `demo/`, може учествовати као првостепени модул у `webc add` и једнодатотечном CDN увозу; на демонстрационом сајту сврстава се по намени у категорије попут „чисти скриптови“ или „захтеви и рутирање“
- Основни стилски слој компоненти (`style` класа, ПаскалCase именовање): нпр. [Lg](../../../ui/Lg/) (дизајнерски токени и стаклени материјал), [Bg](../../../ui/Bg/) (позадина платна без шавова), [Btn](../../../ui/Btn/) (уједињен систем дугмића), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); `_.js` нема ниједан JS извоз, служи само за увоз са нежељеним ефектима сопственог `_.styl` и основних стилских компоненти
- Слој интерактивних и садржајних компоненти (`ui` класе, PascalCase именовање): поново користи основне стилске компоненте и модуле чистих JS алата, извози интерфејс за монтирање чистих функција и враћа хендл за одмонтирање или скуп контрола (када је кортеж са више хендлова, `unmount` иде на крај; при 4 или више ставки враћа објекат са именованим пољима)
- Слој састављања презентационог сајта [site/](../../../site/): задржава конфигурацију странице [site.nt](../../../site/site.nt), Pug скелет и улазне скрипте; опште интеракције, примитиви и распоред у потпуности се спуштају у `ui/` или `pkg/`
- Заједнички распоред демонстрација [ui/_demo/](../../../ui/_demo/): директоријуми са префиксом `_` служе за поновну употребу у `demo/` компоненти — генерисање примера података и јавни стилови распореда（попут `.DemoRow`、`.DemoCol`、`.DemoMsg`）; процеси компилације и дистрибуције аутоматски занемарују директоријуме са префиксом `_`

## 2. Оквир и планирање директоријума

- Пре стварања новог, прво погледајте постојеће компоненте у [ui/](../../../ui/) и [Индекс компоненти](../README.md#уградене-компоненте); поновну употребу или проширење постојећих основних способности преферирајте.
- Scaffolding automatski ažurira [grupiranje komponenti](../../../site/compGroup.js). Alati u camelCase notaciji svrstavaju se u `cat_js`, a komponente u PascalCase notaciji u `cat_ui`; postojeću grupu može se navesti i opcijom `--cat`. U korenu repozitorijuma pokrenite `bun new motionCurve` da biste kreirali čistu skriptnu komponentu u camelCase notaciji. Scaffolding generiše samo `_.js` i `i18n/zh/README.md`. Zamenite primer funkcije i, odvojeno, proverite samostalni uvoz i stvarne pozivače. Za referencu pogledajte [ease](../../../ui/ease/) i [textSegment](../../../ui/textSegment/).
- Komponente sa stilovima i demonstracijama nazivaju se u PascalCase formatu — pokrenite sledeću komandu da generišete kompletnu direktoriju.

```sh
bun new Alert
```

- Договорена структура директоријума:
  - `ui/<Comp>/_.js`: главни улазни модул компоненте
  - `ui/<Comp>/_.styl`: стилови компоненте
  - `ui/<Comp>/demo/`: засебан улаз за преглед и демонстрациони уноси у `demo/i18n/zh/_.nt` (`dl`/`pub` и `add` се аутоматски игноришу)
  - `ui/<Comp>/i18n/zh/_.nt`: кинески текстови компоненте (садрже само текстове које користи само тело компоненте)
  - `ui/<Comp>/i18n/zh/README.md`: кинески документ са описом компоненте
  - `ui/<Comp>/svg/`: SVG иконе за сопствену употребу компоненте (стварати по потреби)

## 3. Писање логике компоненте (`ui/<Comp>/_.js`)

- Пре развоја прочитайте [JS стандард кода](../../../skill/js.md) (чисте функције без `class`, стреличне функције, спојене `const` декларације, променљиве за листе завршавају се са `_li`, енглески коментари).
- Чворови, упити и чишћење се увозе као примитиви искључиво из [dom](../../../ui/dom/) (`../dom/_.js`):
  - Контејнери и ознаке: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Операције и упити: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Догађаји и уклањање: `$on`, `$esc`, `$root`, `$un` (обједињује више функција за уклањање и обезбеђује идемпотентно чишћење), `$unPush` (прикупља само опционалне хендлере за уклањање функцијског типа)
- Забрањено је директно позивање `document.createElement`; при чишћењу или замени подређених чворова динамичке листе користите `$rm` или `$clear`, не ослањајте се на `.textContent = ''`, како би понашање било једнако у прегледачу и у окружењу за headless тестирање.
- Komponenta ne sme direktno da šalje poslovne zahteve. Obavezni interfejsi prosleđuju se po poziciji funkciji `init(load, submit)`, pozivne funkcije za istu opcionalu funkcionalnost sve odjednom prosleđuju se po poziciji funkciji `setXxx(a, b, c)`, a čitava grupa se zajedno registruje i odjavljuje. Demonstracija obezbeđuje lokalne podatke, zvanični sajt samostalno ubacuje pozivne funkcije za zahteve. Kompletan primer vidi se u [Vodiji za razvoj komponenti](../../../skill/webc.md).
- Компоненте које прихватају спољне листе или ознаке морају подржавати учитавач `(lang) => ...` или обезбедити хендлере за ажурирање на месту, попут `init(title, item_li)`; независно стање ажурира се преко `setActive`, како би се приликом промене језика промене синхронизовале без освежавања и сачувало корисничко интерактивно стање（више у [Спецификацији за више језика и документацију](./i18n.md)）.
- Преко-компонентне зависности се директно увозе преко релативних путања (нпр. `import '../Btn/_.js'` или `import scrollHide from '../scrollHide/_.js'`); [dl.js](../../../pkg/cli/src/cmd/dl.js) и `webc add` аутоматски решавају транзитивне зависности.

## 4. Писање стилова и икона (`ui/<Comp>/_.styl`)

- Пратите [Стил и смернице за беспрекорни дизајн](./styl.md), дајте предност поновној употреби токена променљивих `Lg` и назива класа `Btn`/`Badge`, забрањен је `@import` између компоненти.

## 5. Писање независне демонстрације и документације

- Стандард демонстрације види [Водич за демонстрацију и отклањање грешака](./demo.md); стандард за ставове и README види [Мултијезички и документациони стандард](./i18n.md).

## 6. Тестирање и визуелна пријемка

1. Dodati unitarne testove za nove komponente u [ui.component.test.js](../../../test/ui.component.test.js); kada se tiče dodavanja ili uklanjanja u direktorijumu `ui/` ili promena u zavisnostima između komponenti, istovremeno ažurirati [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js) i [cli.test.js](../../../test/cli.test.js).
2. Покујте `bun test` за верификацију понашања компоненти, двокорачног изградње (`dl` -> `pub`), инсталације зависности `add` и изградње сајта за приказ.
3. Извршите `bun dev <Comp>` и `bun dev`, у прегледачу отворите `http://127.0.0.1:3000` и проверите десктоп (`1280x800`) и мобилни (`390x844`).

## 7. Преглед и мултијезички преводи

- Упоредити са [JS стандард кода](../../../skill/js.md) и [Стандард стилова и бесшовног дизајна](./styl.md) и проверити дуплирање кода и сукобе класа.
- Након потврде коначне кинеске документације и ставова, покунити `bun run tran` за синхрону генерисање осталих језичких верзија.
