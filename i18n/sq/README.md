# WebC · Kuadër komponentesh web

Sistem funksional, minimalist i komponentëve web pa kuadër dhe zinxhiri i mjetve për faqe statike me shumë gjuhë.

Çdo modul ruhet në një dosje të pavarur me burimin, stilet, terma me shumë gjuhë dhe hyrjen e paraprjes, dhe mund të ndërtohet si produkt natyror ESM pa asnjë varësi npm, i cili mund të shkarkohet dhe ndryshohet direkt ose të importohet përmes një adrese online.

Përdor [oxc-parser](https://www.npmjs.com/package/oxc-parser) për ta rishkruar thirrjen `$i18n` në kohën e kompilimit: gjatë zhvillimit terma merren sipas emrit të çelësit, gjatë publikimit sipas indeksit, ndërsa ndërrimi i gjuhës rifreskon tekstin e ndërfaqes në vend.

## Fillim i shpejtë

Instaloni mjetin global të komandave (duhet të instalohet më parë [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Inicialisimi i faqes, krijimi i komponentëve, paraprja lokale, importimi i komponentëve të përbashkët sipas nevojës dhe ndërtimi i faqes statike:

```sh
# Inicializoni një sit të ri në direktorinë e hapësirës së punës (klonon/azhuron njëkohësisht webc-n dhe skill-in dhe krijon automatikisht lidhje simbole)
webc init my-site

# Krijoni skafandrin për një komponent të ri
webc new Alert

# Nisja e faqes shfaqëse ose paraprja e një komponenti (vizitoni http://127.0.0.1:3000)
webc dev
webc dev Copy

# Shkarkimi i komponentëve të përbashkët dhe varësisë së tyre në ext/webc (pa ndryshuar package.json)
webc add Copy Toast

# Ndërtim me dy hapë i paketeve të pavarura (dist/dl për shkarkim burimi, dist/pub për import online dhe paketë npm)
webc dl
webc pub

# Ndërtimi dhe paraprja e faqes statike
webc site --preview
```

Mund të importohen direkt edhe në shfletues ose në kodin front-end produktet e hapit të dytë të ndërtimit (komponentët vetëm stili importohen si efekt anësor):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Gatë punuar në repozitorin e burimit të WebC:

```sh
bun i
bun dev
bun test
```

## Navigimi i dokumentacionit

Fillim i shpejtë:

- [Krijimi dhe zhvillimi i faqes](./start/init.md): instalimi i mjetve, inicialisimi i faqes, përgjegjësitë e dosjeve dhe komandat lokale të zhvillimit
- [Konfigurimi i faqes dhe organizimi i dokumentacionit](./start/site.md): rrugët e `site.nt`, grupimi i `index.nt` dhe `name.md` dhe mbivendosja e template-ve
- [Përdorimi përsëri i komponentëve dhe menaxhimi i lidhjeve të buta](./start/add.md): përdorimi përsëri i komponentëve të përbashkët dhe varësive transitive përmes `webc add`

Zhvillimi i komponentëve:

- [Procesi i zhvillimit të komponentëve](./guide/dev.md): arkitektura me katër shtresa përdorimi përsëri, krijim me scaffold, skriconj e logjikës dhe procesi i pranimës
- [Stilet dhe specifikimi i dizajnit pa shkëputje](./guide/styl.md): sistemi bazë `Lg`/`Bg`/`Btn`, parandalimi i konflikteve të emrave të klasave dhe specifikimi i xhamit të lëngshëm
- [Udhëzimet për krijimin dhe debugimin e demonstrimeve](./guide/demo.md): paraprja pa backend, shumëgjuhësi sipas nevojës, azhurnim me nxehtësi dhe lista e kontrollit të pranimës në shfletues
- [Shumëgjuhësia në kohën e kompilimit dhe specifikimi i dokumentacionit](./guide/i18n.md): formati i termeve, makroja `$i18n`, azhurnimi i burimeve të të dhënave dinamike dhe përkthimi automatik me `webc tran`
- [Faqja e komponentëve](../../ui/): shfletimi i të gjitha moduleve të publikuara dhe demonstrimet interaktive në kohë reale

Ndërtimi dhe bashkëpunimi:

- [Shpërndarja me dy hapë dhe importi online i komponentëve](./ship/pack.md): `webc dl`, `webc pub`, importi përmes URL online dhe kompilimi i pavarur i termeve
- [Ndërtimi dhe deploy-i i faqes statike](./ship/deploy.md): tre mënyrat `page`, `s3`, `app`, gjenerimi i indeksit dhe porta para dërgimit
- [Bashkëpunimi me inteligjencën artificiale dhe specifikimi i Skill](./ship/skill.md): lidhja automatike e `webc.skill`, lista e specifikimeve dhe cikli i mbyllur i bashkëpunimit

## Struktura e paketave dhe dosjet

- ([@webc.site/3d](../../pkg/3d/): kompresori i shader-ave WGSL, ngarkuesi i Rspack dhe mjetet e verifikimit WebGPU, shih [dokumentacionin e mjetve tre-dimensionale](../../pkg/3d/i18n/zh/README.md))
- ([@webc.site/cli](../../pkg/cli/): scaffold, debug, përkthim, shpërndarje me dy hapë, shkarkim komponentesh dhe komandat e faqes, shih [dokumentacionin e komandave](../../pkg/cli/i18n/zh/README.md))
- ([@webc.site/compile](../../pkg/compile/): kompilues i pemës së sintaksës së `$i18n`, skanues varësish dhe validator i paketave gjuhësore `.nt`)
- ([@webc.site/pugc](../../pkg/pugc/): kompilues izomorfik template-esh Pug, gjeneron HTML server-side dhe module DOM inkrementale në anën e shfletuesit)
- ([@webc.site/rsbuild](../../pkg/rsbuild/): plugin [Rsbuild](https://rsbuild.dev/) që integron verifikimin e Stylus, gjeneruesin e bootstrapping-ut dhe transformimin e kompilimit `$i18n`)
- ([@webc.site/site](../../pkg/site/): motori i faqes statike dhe paketave me shumë gjuhë, bazuar në Pug dhe Markdown, shih [interfaqen e ndërtimit të faqes](../../pkg/site/i18n/zh/README.md))

Përgjegjësitë e dosjeve:

- `ui/<emri_i_modulit>/`: të gjitha modulet e para gradë që mund të referohen dhe shkarkohen në mënyrë të pavarur, të ndara në mjetet vetëm JS (emërtim me camelCase), stilet bazë (hyrje vetëm stili me PascalCase, efekt anësor) dhe komponentët interaktiv/typografi/tre-dimensionalë (PascalCase, përmbajnë `demo/` dhe `i18n/<gjuha>/`). Lista e plotë shih [faqja e komponentëve](../../ui/).
- `site/`: shtresa e montimit të faqes shfaqëse, e bazuar në [site.nt](../../site/site.nt) dhe template-ët e Pug për mbledhjen e skeletit të plotë të faqes dhe ishujt interaktivë.

## Specifikimi i Skill për inteligjencën artificiale

Repozitori i përbashkët i specifikimeve `webc.skill` përmban rregulla të përpunuara për agjentët e programimit; ekzekutimi i `webc init my-site` ose vënia në zbatim e `bun i` në një sit poshtë (duke aktivizuar `webc hook install`) do të klonojë/azhurojë njëkohësisht direktorinë prind `../webc` dhe `../skill` dhe do të krijojë automatikisht lidhje simbole relative. Për listën e plotë të specifikimeve dhe procesin e bashkëpunimit, shihni [Specifikimet e bashkëpunimit me inteligjencë artificiale dhe Skill](./ship/skill.md); përpara zhvillimit, mund të konsultoni drejtpërdrejt [Kontrola e shpejtë e komponentëve të integruar](../../skill/ls.md).

## Testimi dhe vërtetimi

Në rrënën e repozitorit ekzekutoni `bun test` dhe `bun run check`, që mbulojnë rishkrimin në kohën e kompilimit të `$i18n`, izolimin e kufijve të varësive, runtime-un e komponentëve pa kokë, parser-ët e Markdown/MathML, ndërtimin me shpërndarje me dy hapë dhe ndërtimin e faqes statike. Përdorimi i përkthimit dhe deploy-it shih [Shumëgjuhësia në kohën e kompilimit dhe specifikimi i dokumentacionit](./guide/i18n.md), [Ndërtimi dhe deploy-i i faqes statike](./ship/deploy.md) dhe [dokumentacionin e komandave](../../pkg/cli/i18n/zh/README.md).
