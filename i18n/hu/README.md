# WebC · Weblapkomponens-keretrendszer

Minimális, keretrendszertől mentes, funkcionális weblapkomponens-rendszer és többnyelvű statikus weboldal-készítő eszközkészlet.

Minden modul saját könyvtárban tárolja a forráskódot, a stílusokat, a többnyelvű szócikkeket és az előnézeti belépési pontokat; a modulok null npm-függőséget igénylő, natív ESM-termékként állíthatók elő, amelyek közvetlenül letölthetők és módosíthatók, vagy online címről importálhatók.

A [oxc-parser](https://www.npmjs.com/package/oxc-parser) segítségével fordítási időben átalakítja a `$i18n`-hívásokat: fejlesztés közben a billentyűnevek alapján, közzétételkor pedig a billentyűindex alapján keresi ki a szövegeket, így nyelv váltásakor a felület szövege helyben frissül.

## Gyors kezdés

A globális parancssori eszköz telepítése (először a [Bun](https://bun.sh/) telepítése szükséges):

```sh
bun i -g @webc.site/cli
```

Webhely inicializálása, komponensek létrehozása, helyi előnézet, közzétett komponensek igény szerinti beimportálása és a statikus webhely összeállítása:

```sh
# Új webhely inicializálása a munkaterület könyvtárában (a webc és a skill párhuzamos klónozása/frissítése, valamint automatikus szoftveres hivatkozás létrehozása)
webc init my-site

# Új komponensvázlat létrehozása
webc new Alert

# Bemutatówebhely vagy egyetlen komponens előnézetének indítása (látogassa meg: http://127.0.0.1:3000)
webc dev
webc dev Copy

# Közzétett komponensek és függőségeik letöltése az ext/webc könyvtárba (a package.json módosítása nélkül)
webc add Copy Toast

# Önálló komponenscsomag összeállítása két lépésben (a dist/dl letöltheti a forráskódot, a dist/pub pedig online importálást és npm-csomagként való közzétételt tesz lehetővé)
webc dl
webc pub

# Statikus webhely összeállítása és előnézete
webc site --preview
```

A második lépésben létrehozott termékek közvetlenül a böngészőben vagy a frontend-kódban is importálhatók (a pusztán stílust biztosító komponenseket mellékhatásos importtal kell betölteni):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

A WebC forráskódtárában történő fejlesztéskor:

```sh
bun i
bun dev
bun test
```

## Dokumentáció navigációja

Gyors kezdés:

- [Webhely létrehozása és fejlesztése](./start/init.md): eszköztelepítés, webhelyinicializálás, a könyvtárak feladatai és a helyi fejlesztési parancsok
- [Webhelykonfiguráció és dokumentációszervezés](./start/site.md): `site.nt` útvonalak, `index.nt` és `name.md` csoportosítás, valamint sablonfelülírás
- [Komponensújrahasználat és szoftveres láncok kezelése](./start/add.md): közzétett komponensek szoftveres láncokkal történő újrahasználat és függőségek átadása a `webc add` paranccsal

Komponensfejlesztés:

- [Komponensfejlesztési folyamat](./guide/dev.md): négyrétegű újrahasználati architektúra, generátorral létrehozott váz, logikakészítés és elfogadási folyamat
- [Stílus- és zökkenőmentes tervezési szabályzat](./guide/styl.md): `Lg`/`Bg`/`Btn` alrendszer, osztálynevek ütközésmentesítése és folyékony üveg szabályzata
- [Bemutatóírás és hibakeresési útmutató](./guide/demo.md): háttérrendszer nélküli előnézet, igény szerinti többnyelvűség, forrófrissítés és böngészőbeli elfogadási ellenőrzőlista
- [Fordítási idejű többnyelvűség és dokumentációs szabályzat](./guide/i18n.md): szócikkformátum, `$i18n` makró, dinamikus adatkészlet-frissítés és az `webc tran` automatikus fordítása
- [Komponensoldalak](../../ui/): az összes közzétett modul megtekintése és valós idejű interaktív bemutatók

Összeállítás és együttműködés:

- [Komponensek kétlépcsős terjesztése és online importálása](./ship/pack.md): `webc dl`, `webc pub`, online URL-import és önálló szócikkfordítás
- [Statikus webhely összeállítása és üzembe helyezése](./ship/deploy.md): `page`, `s3` és `app` üzemmód, indexgenerálás és közzététel előtti ellenőrzés
- [Mesterségesintelligencia-együttműködés és Skill-szabályzat](./ship/skill.md): az `webc.skill` automatikus csatlakoztatása, szabályzatlista és együttműködési zártkörű folyamat

## Csomagszerkezet és könyvtárak

- [@webc.site/3d](../../pkg/3d/): WGSL-shaderkompresszor, Rspack-lader és WebGPU-ellenőrző eszköz; további részletekért lásd a [háromdimenziós eszközök dokumentációját](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): generátor, hibakeresés, fordítás, kétlépcsős terjesztés, komponensletöltés és webhelykészítés parancssori eszközei; további részletekért lásd a [parancssori eszközök dokumentációját](../../pkg/cli/i18n/zh/README.md)
- [@webc.site/compile](../../pkg/compile/): `$i18n`-szintaxisfa-összeállító, függőség-kereső és `.nt`-nyelvi csomag-ellenőrző
- [@webc.site/pugc](../../pkg/pugc/): izomorf Pug-sablonösszeállító, amely kiszolgálói HTML-t és böngészőoldali, inkrementális DOM-modulokat generál
- [@webc.site/rsbuild](../../pkg/rsbuild/): a Stylus-ellenőrzést, az útmutatógenerátort és az `$i18n`-fordítást integráló [Rsbuild](https://rsbuild.dev/) bővítmény
- [@webc.site/site](../../pkg/site/): Pug és Markdown alapú statikus webhely- és többnyelvű alcsomag-motor; további részletekért lásd a [webhely-összeállítási interfészt](../../pkg/site/i18n/zh/README.md)

A könyvtárak feladatai:

- `ui/<modulnév>/`: minden önállóan hivatkozható és letölthető elsőrangú modul; ezek közé tartoznak a tisztán JS-es eszközök (kis kezdőbetűs camelCase), az alapstílusok (nagy kezdőbetűs, kizárólag stílusos mellékhatásos belépési pontok), valamint az interaktív, elrendezési és háromdimenziós komponensek (nagy kezdőbetűs, `demo/` és `i18n/<nyelv>/` könyvtárral). A teljes lista a [komponensoldalakon](../../ui/) található.
- `site/`: a bemutatówebhely összeszerelőrétege, amely a [site.nt](../../site/site.nt) és a Pug-sablonok alapján állítja össze a teljes webhely vázát és interaktív szigeteit.

## Mesterségesintelligenciához készített Skill-szabályzat

A megosztott szabványos tároló, a `webc.skill`, programozási ügynökökhöz készített tökéletesített szabályokat tartalmaz. A `webc init my-site` parancs végrehajtásakor vagy az alsóbb szintű webhelyen futtatott `bun i` parancs (amely elindítja a `webc hook install` műveletet) esetén egyaránt párhuzamosan klónozásra/frissítésre kerül a szülőkönyvtárban található `../webc` és `../skill`, valamint automatikusan relatív szoftveres hivatkozások jönnek létre. A szabványok teljes listáját és az együttműködési folyamatot lásd: [Mesterségesintelligencia-együttműködés és Skill-szabványok](./ship/skill.md). Fejlesztés előtt közvetlenül megtekinthető a [Belső komponensek gyorsreferenciája](../../skill/ls.md).

## Tesztelés és ellenőrzés

A tároló gyökérkönyvtárában futtatott `bun test` és `bun run check` parancsok az `$i18n` fordítási idejű átírását, a függőséghatárok elkülönítését, a fej nélküli komponens futásidejét, a Markdown/MathML-feldolgozót, a kétlépcsős terjesztési összeállítást és a statikus webhely-összeállítást is lefedik. A fordítás és az üzembe helyezés használatáról a [Fordítási idejű többnyelvűség és dokumentációs szabályzat](./guide/i18n.md), a [Statikus webhely összeállítása és üzembe helyezése](./ship/deploy.md), valamint a [Parancssori eszközök dokumentációja](../../pkg/cli/i18n/zh/README.md) ad részletes tájékoztatást.
