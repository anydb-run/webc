# webc

Minimalista, keret nélküli, funkcionális webkomponens-rendszer és építőeszközlánc.

Minden komponens saját könyvtárban tárolja forráskódját, stílusait, többnyelvű szócikkeit és előnézeti belépőpontját; az építési fázisban nulla npm-függőséget igénylő, natív ESM-terméket állít elő, amelyet közvetlenül letölthet, módosíthat, vagy online URL-ről `importálhat`.

Az [oxc-parser](https://www.npmjs.com/package/oxc-parser) segítségével fordítási időben alakítja át a `$i18n` hívásokat: fejlesztési módban kulcsnévvel, élesített módban tömbindexsel hivatkozik a szövegekre, nyelvkapcsoláskor pedig oldalbetöltés nélkül, helyben frissíti a felületi szövegeket.

Fejlesztés közben a szócikkeket komponensenként igény szerint tölti be, és forrófrissítést támogat; az önállóan közzétett csomagok és a komponensbemutatók is komponensenként igény szerint lustán töltik be a megfelelő nyelvcsomagokat; az egész weboldal fő szövege nyelvenként egyetlen tartalmi hash-fájlba kerül, amely opcionálisan objektumtárhelyre tölthető fel vagy helyi könyvtárba írható.

## Fejlesztési útmutató

- [Komponensfejlesztési folyamat](./dev.md): négyrétegű újrafelhasználási architektúra, vázlatkészítés, logikaírás és elfogadási folyamat
- [Stílus- és zökkenőmentes tervezési szabályzat](./styl.md): `Lg`/`Bg`/`Btn` alrendszer, osztálynév-ütközésmentesítés és folyékonyüveg-szabályzat
- [Bemutatóírás és hibakeresési útmutató](./demo.md): háttérrendszer nélküli előnézet, igény szerinti többnyelvűség, forrófrissítés és böngészőbeli elfogadási ellenőrzőlista
- [Fordítási idejű többnyelvűség- és dokumentációs szabályzat](./i18n.md): szócikkformátum, `$i18n` makró, dinamikus adatforrások reaktív frissítése és fordítás

## Telepítés

A parancssori eszköz globális telepítése (először a [Bun](https://bun.sh/) telepítése szükséges):

```sh
bun i -g @webc.site/cli
```

E tároló forráskódjának fejlesztésekor a függőségek telepítése után a szkript segítségével gyorsan elindítható:

```sh
bun i
bun dev
bun test
```

## Használat

Hozzon létre komponenst, indítsa el a bemutatóoldal előnézetét, majd két lépésben építsen meg egy önálló komponenscsomagot, és töltse le a felhasználóprojektbe:

```sh
# Új komponensvázlat létrehozása
webc new Alert

# Az összes komponens bemutatóoldalának előnézetének elindítása (a böngészőben nyissa meg: http://127.0.0.1:3000)
webc dev

# Egyetlen komponens izolált hibakeresésének elindítása (a böngészőben nyissa meg: http://127.0.0.1:3000)
webc dev Copy

# Önálló statikus bemutatóoldal építése és helyi előnézete (HTML + Islands + lustán betöltött bemutató-nyelvcsomagok)
webc site --preview

# Első lépés: olvasható, nulla npm-függőséget igénylő komponens letölthető verziójának létrehozása a dist/dl könyvtárba
webc dl

# Második lépés: a dist/dl könyvtárból online URL-referenciát és npm-közzétételhez szánt kétrétegű csomag létrehozása a dist/pub könyvtárba
webc pub

# npm-mentes komponens- és függőség-letöltés CDN-ről vagy helyi könyvtárból az ext/webc mappába (a package.json módosítása nélkül)
webc add Copy Toast
```

A második lépés build termékeit közvetlenül böngészőben vagy front-end kódban is importálhatjuk online URL-en keresztül (a tisztán stíluskomponensek csak mellékhatás-szerű importként használhatók):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Csomagszerkezet

- [@webc.site/3d](../../pkg/3d/): WGSL shader-tömörítő, Rspack-betöltő és WebGPU-validációs referenciaeszköz, lásd a [térbeli eszközök dokumentációja](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): parancssori eszköz, amely integrálja a vázlatkészítést, a hibakeresést, a fordítást, a kétlépcsős építést, a nulla npm-függőséges letöltést és a statikus oldal csomagolását
- [@webc.site/compile](../../pkg/compile/): `$i18n`-absztrakt szintaxisfa-fordító, importált függőségek szkennelője és `.nt` nyelvcsomag-ellenőrző
- [@webc.site/pugc](../../pkg/pugc/): A Pug sablonfordító, amely szerveroldali HTML-kijelölési függvényeket és böngészőoldali inkrementális DOM-modulokat generál.
- [@webc.site/rsbuild](../../pkg/rsbuild/): a Stylus-ellenőrzést, a közös indítógenerátort és a `$i18n`-fordítást integráló [Rsbuild](https://rsbuild.dev/) bővítmény
- A Pug és a Markdown alapú statikus webhely- és bemutató-csomagoló motor, lásd a [webhelyépítő interfészt](../../pkg/site/i18n/zh/README.md)

## Komponenskönyvtár

- `ui/<modulnév>/`: minden önállóan hivatkozható és letölthető elsőrangú modul egységesen, laposan az [ui/](../../ui/) alatt található:
  - Tiszta JS eszközök (kis csomós nevvel, pl. [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) stb.): alapértelmezetten csak `_.js` és `i18n/<nyelv>/README.md` (interaktív kipróbálást igénylő modulok, pl. `dom`, opcionálisan tartalmazhatnak `demo/` mappát), `_.styl` nélkül
  - Alap stíluskomponensek (`style` típus, PascalCase névadász): csak `_.styl` és JS exportok nélküli mellékhatás-szerű belépési pont `_.js` (saját stílusa és a függő alapstílusok importálása), közvetlenül `import 'https://.../Load.js'` módon hivatkozva
  - Interaktív és tipográfiai komponensek (`ui` típus, PascalCase névadász): tartalmazza a `_.js`-t, a `_.styl`-t, az `i18n/<nyelv>/README.md`-t és a `demo/` mappát, tisztán függvényes bekötési interfészt exportálva
  - `i18n/<nyelv>/_.nt`: egyszintű, laposan elrendezett kulcs-érték szócikkek, amelyek támogatják a [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) sablonos interpolációját
  - `demo/`: önálló előnézeti belépőpont és a bemutatóra vonatkozó külön `demo/i18n/<nyelv>/_.nt` szócikkek; a `dl`/`pub` komponenscsomagok és a főoldal nyelvcsomagjainak építésekor automatikusan elkülönülnek, és nem kerülnek be a kezdőoldalba
- `site/`: a komponensbemutató oldal összeállító rétege, lásd [site/](../../site/); a [site.nt](../../site/site.nt) és a Pug-sablonok alapján állítja össze az egész oldal vázát és interaktív szigeteit

## Beépített komponensek

### Alapstílusok

- [Badge](../../ui/Badge/): folyékonyüveg-címkék
- [Bg](../../ui/Bg/): zökkenőmentes, selyemfényű vászonháttér
- [Btn](../../ui/Btn/): folyékonyüveg-egységes gombrendszer
- [DocGrid](../../ui/DocGrid/)：Két- és háromoszlopos dokumentumrács-elrendezés
- [Hero](../../ui/Hero/): A főoldal első képernyőjének adaptív elrendezési stílusa
- [Lg](../../ui/Lg/): folyékonyüveg-alapanyagok és tervezési tokenek
- [Load](../../ui/Load/): tisztán CSS gyűrűs betöltési animáció és helytartó konténer

### Interaktív komponensek

- A [Bar](../../ui/Bar/) késleltetett megjelenítésű felső betöltési folyamatjelző
- [Back](../../ui/Back/): kör alakú, mattüveg-vissza gomb
- [Box](../../ui/Box/): modális megjelenítőablak (támogatja a fedőréteget, a bezáró gombot és az Esc gombbal történő bezárást)
- A [BoxMd](../../ui/BoxMd/) többnyelvű Markdown-dokumentumok modalsábliban történő megjelenítése
- Az [Auth](../../ui/Auth/) több fiókos munkameneteket kezel; e-mail-, mobil- és harmadik féltől származó bejelentkezést, regisztrációt és jelszó-újrasztállítást igény szerint csatlakoztathat
- [Captcha](../../ui/Captcha/) Kattintásos captcha callbackon keresztüli integrálása; beágyazott, felugró és offline bemutató módot támogat
- [Captcha.api](../../ui/Captcha.api/) Captcha bináris HTTP-n keresztüli integrálása, mellékelt Bun szerveroldali példával
- [Card](../../ui/Card/): zökkenőmentes, mattüveg-kártyák és listák
- [CmdTab](../../ui/CmdTab/)：Parancssori és telepítési forrásfülek váltókonténere
- [Copy](../../ui/Copy/)：Egykattintásos ikonmásoló gombkomponens (buborékjelzéssel és automatikus visszaállítással)
- Az [Http404](../../ui/Http404/) interaktív 404-es oldalt és visszatérési hivatkozást biztosít
- [I18n](../../ui/I18n/)：Többnyelvű váltógomb és virtuális görgetésű kiválasztási pop-up
- [Input](../../ui/Input/)：Lebegő címkés, folyékony üvegű beviteli mező (RTL-t és hibaállapotot is támogat)
- Az [InputCode](../../ui/InputCode/) CAPTCHA-kódot küld, és fiókonként kezeli az újraküldés visszajáratózását
- Az [InputPassword](../../ui/InputPassword/) átkapcsolható megjelenítős/elrejtéses jelszóbeviteli mező
- [Menu](../../ui/Menu/)：Homályosított oldalmenü
- [Nav](../../ui/Nav/)：Áttetsző, lebegő, rögzíthető navigációs sáv
- [NavMenu](../../ui/NavMenu/)：Reszponzív felső navigációs sáv és mobilos fiókmenu
- Felső sáv külső hivatkozás menüje, platformikonok és egyedi hivatkozás közvetlen elérésének támogatásával
- [Pop](../../ui/Pop/)：Könnyű, üveghatású lebegő buborékjelző komponens
- [Scroll](../../ui/Scroll/)：Könnyű, virtuálisan felülírt görgetősávú konténer
- [Search](../../ui/Search/)：Globális parancspanel-kereső komponens (nyelvváltást frissítés nélkül támogat)
- A [DropMenu](../../ui/DropMenu/) háromszög-megnyitó gombbal kinyitható műveletek; billentyűzetes navigációval és görgethető tartállyal
- A [DropChoice](../../ui/DropChoice/) bal oldali nyíllal az aktuális opciót jelölő egysébválasztó legördülő menü
- A [DropGrid](../../ui/DropGrid/) háromszög-megnyitó gombbal kinyitható, automatikus elrendezésű ikonmenü
- A [DropBar](../../ui/DropBar/) a sor szélessége alapján a nem beférő ikongombokat menübe szedi
- [Select](../../ui/Select/)：Folyékony üvegű legördülő választó (dinamikus opciófrissítést támogat)
- [Side](../../ui/Side/)：Balra és jobbra kihúzható, homályosított fiókpanelek
- [Tab](../../ui/Tab/)：Fülkapcsoló komponens (zökkenőmentes bevágott sarkokat, fülfrissítést és állapotmegőrzést támogat)
- A [TagFilter](../../ui/TagFilter/) címkék alapján szűri az idővonal-kártyákat
- [Timeline](../../ui/Timeline/)：Évek szerint csoportosított blogidővonal-oldalsáv és mobilos fiók
- [Toast](../../ui/Toast/)：Halmozott, könnyű értesítősáv (normál és hibaállapotot is támogat)
- [Toc](../../ui/Toc/)：A szöveggel együtt görgőző, kiemelő tartalomjegyzék-panel

### Tartalomelrendezés

- [Code](../../ui/Code/)：Világos kód megjelenítő konténer egykattintásos másolással
- [H1](../../ui/H1/)：Középre igazított, fémes átmenetű címsor
- [Md](../../ui/Md/)：Könnyű, biztonságos Markdown-renderelő komponens (hidratált kódrészlet-másoló gombbal)
- [O](../../ui/O/)：Kék kör alakú szakaszcím

### Térbeli erőforrások

- [Logo3d](../../ui/Logo3d/): A hivatalos weboldal főoldali térbeli logója; támogatja a ferde beugrást, a rugó-efektes hovert és a kattintásra újrajátszást
- [Stage3d](../../ui/Stage3d/): Térbeli vászon és statikus tartalék kép váltó konténere
- [Text3d](../../ui/Text3d/): Többnyelvi térbeli szövegrenderelés
- [TextReveal](../../ui/TextReveal/): Karakter- és szó szerinti megjelenítési animáció
- [Word3d](../../ui/Word3d/): Ikonhoz szinkronizált térbeli szó embléma

### Tiszta JS-eszközök

- A [$i18n](../../ui/$i18n/) nyelvcsomagokat tölt be, nyelvkapcsolást végez és szövegmodosításokra előfizet, lásd a [többnyelvű futtatókörnyezet](../../ui/$i18n/i18n/zh/README.md) részleteit.

- A [dom](../../ui/dom/) csomópontokat, eseményeket és leépítési függvényeket újrafelhasznál
- [ease](../../ui/ease/): Animációs haladás, interpoláció és easing függvények
- [key](../../ui/key/)：Billentyűzetbemenet-állapot-ellenőrzés és akadálymentes aktiválás
- [lazyMount](../../ui/lazyMount/)：Nézetablak-keresztmetszés alapú lusta csatolás nagy terhelésű demókhoz vagy modulokhoz
- [link](../../ui/link/)：Azonos forrású hivatkozások blokkolása és külső hivatkozások `_blank` megjelölése
- [markdown](../../ui/markdown/)：Reguláris kifejezések nélküli, állapotgépes Markdown-feldolgozó és biztonsági szűrő
- [math](../../ui/math/)：Igény szerinti betöltésű, reguláris kifejezések nélküli TeX–MathML-compiler
- A [net](../../ui/net/): webhely-API-élőtagot, továbbítási függvényt és HTTP-hibakezelő visszahívást állíthat be
- [outTap](../../ui/outTap/)：Elemen kívüli kattintások figyelése
- A [router](../../ui/router/) kliensoldali útvonalvezetést, oldalbetöltést és nézetváltást kezel
- [rx](../../ui/rx/)：Minimális, reaktív érték-konténer és származtatott előfizetések
- [scrollHide](../../ui/scrollHide/)：Lefelé görgetéskor elrejt, felfelé görgetéskor megjelenik
- [scrollSpy](../../ui/scrollSpy/)：Dokumentumfejezetek pozíciójának figyelése görgetéskor
- [store](../../ui/store/)：Helyi, tartós kulcs-érték olvasása és írása
- [textFit](../../ui/textFit/): Offscreen vászon mérése és dinamikus betűméret-alkalmazkodás
- [textSegment](../../ui/textSegment/): Szó- és graféma szerinti szöveg szegmentálása
- [wgpu](../../ui/wgpu/): Könnyűsúlyú WebGPU futtatókörnyezet prímjai és megosztott shader-fragmentumok

## Tesztelés és ellenőrzés

A tároló gyökérkönyvtárában a `bun test` parancs futtatásával indítható el a teljes tesztcsomag, amely a következőket fedzi:

- `$i18n` fordítási időbeli átírása, függőség-keresés, a `demo/` bejegyzések határainak elkülönítése és `.nt`-ellenőrzés
- Fej nélküli komponens futásidő, reguláris kifejezések nélküli Markdown/MathML-feldolgozó és többnyelvű valós idejű váltás
- Kétlépéses terjesztési build (`dl` -> `pub` -> `add`), CLI-folyamat és önálló statikus bemutatóoldal buildelése

## Fordítási konfiguráció

A `webc tran` parancs futtatásakor, vagy ha a buildparancsban a `--tran` kapcsolót adja meg, a [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) segítségével fordíthatja le a `.nt` bejegyzéseket és dokumentumokat.

Példa a tároló gyökérkönyvtárában lévő [i18n.nt](../../i18n.nt) fájlra:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：A beolvasandó fordítási könyvtárak helyét jelző wildcard
- `from`：Forrásnyelv kódja
- `to`：Célnyelvek kódjainak listája; elhagyás esetén az eszköz beépített összes célnyelvére történik a fordítás

A csomagok interfészeinek leírását és a parancssori paraméterek teljes listáját lásd a [CLI-dokumentációban](../../pkg/cli/i18n/zh/README.md).
