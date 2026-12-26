# webc

Zelo minimalističen sistem funkcionalnih spletnih komponent brez frameworka in veriga gradbenih orodij.

Vsaka komponenta je shranjena v ločenem imeniku z izvirnim kodom, slogi, večjezičnimi vnoski in vstopno točko za predogled; ob fazi gradnje je podprto izpisovanje izvornega ESM izdelka z ničelno odvisnostjo od npm, ki ga je mogoče neposredno prenesti in spremeniti ali uvoziti prek spletnega URL-ja `import`.

Na podlagi [oxc-parser](https://www.npmjs.com/package/oxc-parser) se v fazi prevoza prepišejo klici `$i18n` – med razvojem se besede iščejo po imenu tipke, v produkcijski različici pa po indeksu v seznamu; pri preklopu jezika se besedilo vmesnika osveži na mestu brez ponovnega nalaganja strani.

V razvojnem obdobju se vnosi nalagajo po potrebi za vsako komponento in podpirajo vroče posodabljanje; samostojni objavljeni paketi in demo komponent ločeno leno naložijo ustrezne jezikovne pakete po komponenti; glavno besedilo celotne spletne strani se po jezikih združi v datoteke z vsebinskim kontrolnim seštevom, ki jih je izbirno mogoče naložiti v objektivni shranjevalnik ali zapisati v lokalni imenik.

## Razvojni vodnik

- [Postopek razvoja komponent](./dev.md): štirinivojska arhitektura ponovne uporabe, ustvarjanje ogrodja, pisanje logike in postopek sprejemanja
- [Specifikacija slogov in našivene oblike](./styl.md): osnovni sistem `Lg`/`Bg`/`Btn`, preprečevanje konflikta razrednih imen in specifikacija tekočega stekla
- [Vodnik za pisanje in odpravo napak demo vsebin](./demo.md): predogled brez strežniškega dela, večjezičnost po potrebi, vroče posodabljanje in seznam preverjanja v brskalniku
- [Specifikacija večjezičnosti in dokumentacije v fazi kompilacije](./i18n.md): oblika vnosov, makro `$i18n`, reaktivno osveževanje dinamičnih virov podatkov in prevod

## Namestitev

Globalna namestitev orodij ukazne vrstice (zahteva predhodno namestitev [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Ob razvoju v izvirnem kodu tega skladišča se po namestitvi odvisnosti izvajajo s pomočjo skript:

```sh
bun i
bun dev
bun test
```

## Uporaba

Ustvarjanje komponente, zagon predogleda predstavne spletne strani, dvokoračna gradnja samostojnih paketov komponent in prenos v ciljni projekt:

```sh
# Ustvarjanje ogrodja za novo komponento
webc new Alert

# Zagon predogleda predstavne spletne strani z vsemi komponentami (dostop prek brskalnika na http://127.0.0.1:3000)
webc dev

# Zagon izolirane odprave napak ene komponente (dostop prek brskalnika na http://127.0.0.1:3000)
webc dev Copy

# Gradnja in lokalni predogled samostojne statične predstavne spletne strani (HTML + Islands + leno naloženi jezikovni paketi za demo)
webc site --preview

# Prvi korak: gradnja berljivih, prenosljivih komponent z ničelno odvisnostjo od npm v imenik dist/dl
webc dl

# Drugi korak: gradnja dvozlogovnih paketov za spletno URL-referenco in objavo na npm iz dist/dl v imenik dist/pub
webc pub

# Prenesi komponente in njihove odvisnosti iz CDN-ja ali lokalnega imenika brez npm v ext/webc (ne spreminja package.json)
webc add Copy Toast
```

Izdelke iz druge faze gradnje je mogoče neposredno uvoziti tudi prek spletnega URL-ja v brskalniku ali v sprednjo kodo (čiste stilske komponente se uvozijo zgolj zaradi stranskih učinkov):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## Struktura paketov

- [@webc.site/3d](../../pkg/3d/): stiskalnik WGSL shaderjev, Rspack naloževalnik in WebGPU referenčno orodje za validacijo, podrobnosti v [dokumentaciji tridimenzionalnih orodij](../../pkg/3d/i18n/zh/README.md)
- [@webc.site/cli](../../pkg/cli/): orodje ukazne vrstice, ki združuje ogrodje, odpravo napak, prevod, dvokoračno gradnjo, prenos brez npm in postopek pakiranja statične spletne strani
- [@webc.site/compile](../../pkg/compile/): prevajalnik abstraktnega sintaksnega drevesa `$i18n`, skenirator uvoženih odvisnosti in preverjalnik kompilacije jezikovnih paketov `.nt`
- Pug-ov kompilator predlog, ki generira strežniške funkcije za upodabljanje HTML in brskalniške module za inkrementalni DOM
- [@webc.site/rsbuild](../../pkg/rsbuild/): vtičnik za [Rsbuild](https://rsbuild.dev/), ki združuje preverjanje Stylusa, generator skupnega uvoda in kompilacijsko transformacijo `$i18n`
- [@webc.site/site](../../pkg/site/): Inženire za statične spletne strani in demo pakete na podlagi Pug in Markdown, več v [vmesnik za gradnjo strani](../../pkg/site/i18n/zh/README.md)

## Imenik komponent

- `ui/<ime_modula>/`: vsi moduli prvega reda, ki jih je mogoče samostojno referencirati in prenesti, so enolično razporejeni v isti ravni v [ui/](../../ui/):
  - Čista JS orodja (imena v obliki lowerCamelCase, kot so [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) itd.): privzeto vsebujejo le `_.js` in `i18n/<jezik>/README.md` (moduli, ki zahtevajo interaktivno preizkušanje, kot je `dom`, lahko vključujejo tudi `demo/`), brez `_.styl`
  - Osnovne stilske komponente (razred `style`, imenovanje v slogu PascalCase): vsebujejo le `_.styl` in vhodno datoteko za stranske učinke `_.js` brez JS izvoza (uvozi lastne stile in odvisne osnovne stile), neposredno vključen z `import 'https://.../Load.js'`
  - Interaktivne in komponente za postavitev (razred `ui`, imenovanje v slogu PascalCase): vsebujejo `_.js`, `_.styl`, `i18n/<jezik>/README.md` in `demo/`, ter izvažajo vmesnik za priklop čistih funkcij
  - `i18n/<jezik>/_.nt`: enonivojski ključno-vrednostni vnosi, podpirajo predvaganje predlog s [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt)
  - `demo/`: samostojna vstopna točka za predogled in demo-specifični vnosi `demo/i18n/<jezik>/_.nt`, ki se pri gradnji paketov `dl`/`pub` komponent in jezikovnih paketov glavne strani samodejno izolirajo ter se ne vključijo v glavno stran
- `site/`: sloj sestavljanja predstavne spletne strani komponent, glej [site/](../../site/), na podlagi [site.nt](../../site/site.nt) in Pug predlog sestavi okostje celotne strani in interaktivne otroke

## Vgrajene komponente

### Osnovni slogi

- [Badge](../../ui/Badge/): značka in oznake tekočega stekla
- [Bg](../../ui/Bg/): našivano satenasto platno z mehkim sijajem za ozadje
- [Btn](../../ui/Btn/): enoten sistem gumbov tekočega stekla
- [DocGrid](../../ui/DocGrid/): slogi mrežne razporeditve dokumentov v dveh ali treh stolpcih
- [Hero](../../ui/Hero/): prilagodljiv slog razporeditve za zgornji del zaslona domače strani
- [Lg](../../ui/Lg/): osnovni material in oblikovni žetoni tekočega stekla
- [Load](../../ui/Load/): krožna animacija nalaganja v čistem CSS in nadomestni vsebnik

### Interaktivne komponente

- [Bar](../../ui/Bar/) zgornja vrstica napredka nalaganja, prikazana z zakasnitvijo
- [Back](../../ui/Back/): krožni zamegljen stekleni gumb za povrnitev
- [Box](../../ui/Box/): modalno izskočno okno (podpira prekrivni sloj, gumb za zapiranje in zapiranje s tipko Esc)
- [BoxMd](../../ui/BoxMd/) prikaz večjezične dokumentacije Markdown v pojavnem oknu
- [Auth](../../ui/Auth/) upravlja seje več računov ter po potrebi vključuje e-pošto, mobilni telefon, prijavo prek tretjih ponudnikov, registracijo in ponastavitev gesla
- [Captcha](../../ui/Captcha/) Povezava CAPTCHA s klikom na točke prek povratnega klica, podpira vgrajeno postavitev, modalno okno in predstavitve brez povezave
- [Captcha.api](../../ui/Captcha.api/) Povezava CAPTCHA prek binarnega HTTP, s priloženim primerom strežnika za Bun
- [Card](../../ui/Card/): našivene matirane steklene kartice in seznami
- [CmdTab](../../ui/CmdTab/): posodobje za preklop zavihkov med ukazno vrstico in izvorno namestitve
- [Copy](../../ui/Copy/): komponenta gumba s ikono za kopiranje z enim klikom (z mehurčkom in samodejnim ponastavljanjem)
- [Http404](../../ui/Http404/) ponuja interaktivno stran 404 in povezavo za vrnitev
- [I18n](../../ui/I18n/): gumb za preklop med jeziki in pojavno okno za izbiro z navideznim drsenjem
- [Input](../../ui/Input/): vhodno polje z lebdečo oznako in tekočim steklom (podpira RTL in stanje napake)
- [InputCode](../../ui/InputCode/) pošilja kode za preverjanje in po računu upravlja odštevanje do ponovnega pošiljanja
- [InputPassword](../../ui/InputPassword/) polje za geslo s preklapljanjem med prikazom in skritjem
- [Menu](../../ui/Menu/): stranski navigacijski meni z matiranim steklom
- [Nav](../../ui/Nav/): prosojna plavajoča navigacijska vrstica, ki se pritrdi ob vrhu
- [NavMenu](../../ui/NavMenu/): odzivna zgornja navigacijska vrstica in predalni meni za mobilne naprave
- [LinkMenu](../../ui/LinkMenu/) Meni zunanjih povezav v zgornji vrstici, ki podpira platformne ikone in neposreden dostop do posamezne povezave
- [Pop](../../ui/Pop/): lahka plavajoča mehurčka komponenta v slogu stekla
- [Scroll](../../ui/Scroll/): lahka posodobje s prekrivajočim se navideznim drsnikom
- [Search](../../ui/Search/): komponenta za iskanje v globalnem ukaznem panelu (podpira preklop jezika brez osveževanja)
- [DropMenu](../../ui/DropMenu/) s trikotnim gumbom razpre dejanja, podpira tipkovniško navigacijo in vsebnik za pomikanje
- [DropChoice](../../ui/DropChoice/) spustni meni za eno izbiro, ki s puščico na levi označuje trenutno možnost
- [DropGrid](../../ui/DropGrid/) s trikotnim gumbom razpre samodejno razporejen meni ikon
- [DropBar](../../ui/DropBar/) glede na širino vrstice skrije ikone in gumbe, ki se ne prilegajo, v meni
- [Select](../../ui/Select/): spustni izbirnik s tekočim steklom (podpira dinamično osveževanje možnosti)
- [Side](../../ui/Side/): levi in desni drseči paneli z matiranim steklom
- [Tab](../../ui/Tab/): komponenta za preklop zavihkov (podpira gladke vdolbine, posodabljanje zavihkov in trajnost)
- [TagFilter](../../ui/TagFilter/) filtrira kartice časovnice po oznakah
- [Timeline](../../ui/Timeline/): stranska časovna linija bloga, razdeljena po letih, in predal za mobilne naprave
- [Toast](../../ui/Toast/): zložljiva lahka vrstica za obvestila (podpira običajno in stanje napake)
- [Toc](../../ui/Toc/): plavajoči panel kazala, ki poudarja aktivno vrstico ob pomiku glavnega besedila

### Razporeditev vsebine

- [Code](../../ui/Code/): posodobje za prikaz kode v svetli barvi in kopiranje z enim klikom
- [H1](../../ui/H1/): osredotočena naslovna glava s kovinskim prehodom
- [Md](../../ui/Md/): lahka in varna komponenta za izrisovanje Markdowna (z gumbom za kopiranje hidriranih blokov kode)
- [O](../../ui/O/): podnaslov razdelka z modrim krožnim znakom

### Tridimenzionalna sredstva

- [Logo3d](../../ui/Logo3d/): tridimenzionalni logotip domače strani uradnega spletnega mesta, podpira poševni prerez ob vstopu, elastičen odboj ob lebdenju in ponovno predvajanje ob kliku
- [Stage3d](../../ui/Stage3d/): kontejner za preklop med tridimenzionalnim platnom in statično rezervno sliko
- [Text3d](../../ui/Text3d/): večjezikovno izrisovanje prostorskega besedila
- [TextReveal](../../ui/TextReveal/): animacija razkrivanja po znakih in po besedah
- [Word3d](../../ui/Word3d/): prostorski logotip, sinhroniziran z ikono

### Orodja v čistem JS

- [$i18n](../../ui/$i18n/) nalaga jezikovne pakete, preklaplja jezike in spremlja spremembe jezikovnih vnosov; podrobnosti so v [večjezičnem izvajalnem okolju](../../ui/$i18n/i18n/zh/README.md).

- [dom](../../ui/dom/) ponovno uporablja vozlišča, dogodke in funkcije za razmontiranje
- [ease](../../ui/ease/): napredovanje animacije, interpolacija in funkcije za mehko pospeševanje
- [key](../../ui/key/): zaznavanje stanja tipkovničnih vnosov in dostopno sprožanje
- [lazyMount](../../ui/lazyMount/): leno prikazovanje visoko stroškovnih predstavitev ali modulov prek prekrivanja vidnega polja
- [link](../../ui/link/): zajemanje povezav z iste domene in označevanje zunanjih povezav z `_blank`
- [markdown](../../ui/markdown/): parser Markdowna brez regularnih izrazov na osnovi stroja stanj in varnostni filter
- [math](../../ui/math/): kompajler TeX-a v MathML brez regularnih izrazov, ki se naloži po potrebi
- [net](../../ui/net/): konfigurira predpone API-ja spletnega mesta, funkcije prenosa in povratne klice napak HTTP
- [outTap](../../ui/outTap/): poslušalnik klikov zunaj elementa
- [router](../../ui/router/) obravnava odjemalsko usmerjanje, nalaganje strani in preklapljanje pogledov
- [rx](../../ui/rx/): minimalistično posodobje za reaktivne vrednosti in izpeljane naročnine
- [scrollHide](../../ui/scrollHide/): skrij ob pomiku navzdol, pokaži ob pomiku navzgor
- [scrollSpy](../../ui/scrollSpy/): spremljanje položaja naslovov dokumenta ob pomiku
- [store](../../ui/store/): lokalno trajno branje in pisanje parov ključ–vrednost
- [textFit](../../ui/textFit/): merjenje na izvenzaslonnem platnu in samodejna prilagoditev velikosti pisave z dinamičnim programiranjem
- [textSegment](../../ui/textSegment/): razdeljevanje besedila po besedah in grafemih
- [wgpu](../../ui/wgpu/): lahki runtime primitivi za WebGPU in skupni delci shaderjev

## Testiranje in preverjanje

V korenski imenik repozitorija zaženite `bun test`, da zaženete celoten nabor testov, ki pokrije:

- prevajanje `$i18n` v času prevajanja, iskanje odvisnosti, izolacijo meja zapisov v `demo/` in preverjanje datotek `.nt`
- delovanje komponent brez glave, parserje Markdowna/MathML brez regularnih izrazov in preklop med jeziki v realnem času
- dvokoračno distribucijsko gradnjo (`dl` -> `pub` -> `add`), potek CLI-ja in gradnjo samostojne statične predstavitvene strani

## Nastavitve prevajanja

Ko zaženete `webc tran` ali v gradbeni ukaz dodate `--tran`, se zapisi `.nt` in dokumenti prevajajo prek [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk).

Primer datoteke [i18n.nt](../../i18n.nt) v korenski imeniku repozitorija:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`: predloga za imenike, ki jih je treba preiskati in prevesti
- `from`: koda izvornega jezika
- `to`: seznam kod ciljnih jezikov; če ni naveden, se prevaja v vse vgrajene ciljne jezike orodja

Vmesniki posameznih podpaketov in celoten seznam parametrov ukazne vrstice najdete v [dokumentaciji CLI-ja](../../pkg/cli/i18n/zh/README.md).
