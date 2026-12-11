# Stiili- ja sujuvuse disaininõuded

Vähendatud: põhineb [Lg](../../ui/Lg/) disainitokenitel, [Bg](../../ui/Bg/) sujuval lõuendil ja [Btn](../../ui/Btn/) nuppude süsteemil; hoiab stiili lihtsana ja taaskasutatavana, ei korrata gradientide ega mõõtmete käsitsi kirjutamist.

## 1. Põhistiili komponentide ja muutujatokenite taaskasutamine

- Mitmes kohas korduvat värvi, üleminekut ja paigutuse parameetrit tuleb eelistatult kasutada `Lg`-i `:root`-is lihtsustatult defineeritud põhivariableid (varuväärtustega, et võimaldada ka üksikkomponendi iseseisvat eelvaadet); ainult ühele komponendile mõeldud kohalikud visuaalsed väärtused kirjutatakse otse komponendi `_.styl`-i:
  - Värvitasemed: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Esiletõst ja tagasiside: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Pinnad ja pealkirjad: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Paigutuse rütm: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Nuppude stiilid imporditakse ühtselt JS-is `import '../Btn/_.js'` ja klassinimesi taaskasutatakse; ärikomponentides ega failis `demo/_.styl` ei tohi ümbermäärata nuppude mõõtmeid ega tausta:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: tavaline, põhivärviline ja hoiatav nupp
  - `.BtnC`: `44x44px` ümmargune püsieelvaate tööriistanupp (ühist kasutust `Back`, `I18nBtn` ja `SearchBtn`)
  - `.BtnIco`: `32x32px` reasisesine ikooninupp (automaatne `flex-shrink: 0`, et vältida kokkusurumist ja reavahetust)
- Lehekülje või üksiku komponendi silumiseks kasuta ühtselt JS-i kaudu `import '../Bg/_.js'` sujuvat siidpehme valgusega lõuendit, ära kopeeri ja kleepi gradienttausta.

## 2. Mõjupiirkond ja klassinimede konfliktide vältimine

- Kogu stiil kirjutatakse komponendi enda juurklassinime alla (nt `.Card`, `.Tab`, `.Box`).
- Komponendi siselementide klassinimed ei tohi olla samad teiste komponentide juurklassinimedega, et vältida stiilide ristumist komponentide kombineeritud paigaldamisel:
  - `Box` hüpikakna sisukarbis kasutatakse klassi `.BoxCard`, mis ei kattu `Card` komponendi klassiga `.Card`
  - `Tab` vahekaardiribal kasutatakse klassi `.TabNav`, mis ei kattu `Nav` komponendi klassiga `.Nav` (et vältida `pointer-events: none` pärimist)
  - `Scroll` näidiselemendid kasutavad klassi `.Item`, mis ei kattu klassiga `.Card`
- Komponentidevaheline `@import` failides `_.styl` või `demo/_.styl` on keelatud; sõltuvad stiilid tuuakse automaatselt sisse JS-i kaudu `import '../Other/_.js'`.

## 3. Sujuva vedeliku-prisma disaini üksikasjad

- Kõrvalda suured valged kastid: sisu paigutatakse otse `Bg` voolavale lõuendile, vältides massiivseid valgetaustaga paneele ja üle kogu laiuse ulatuvaid valgeid ülaosasid.
- Rippmenüüde jaoks kasutatakse [Select](../../ui/Select/) kohandatud uurklaasist hõljukkihti `.SelMenu`, et vältida brauseri loomuliku musta `<select>`-menüü otsest kuvamist, mis rikub disainitunde.
- Mobiiliversiooni ja joonduse üksikasjad:
  - Otsingu hüpikakna nimekirjakonteiner `.CardLi` ja ülemine sisestusväli `.SearchHead` peavad olema vasaku ja parema servaga täpselt joondatud
  - Mobiiliversioonis paigutatakse otsingu hüpikaken ülespoole, et vältida pehme klaviatuuri takistamist; sisestusvälja font ei tohi olla väiksem kui `16px`, et iOS ei suurenda seda automaatselt
  - Kitsa ekraani korral tihendatakse võrk automaatselt üheks veeruks, tagades, et lehekülje `scrollWidth <= innerWidth`

## 4. Stylus, fondide ja ressursside kirjutamise nõuded

- Tavalistes komponentides ja `demo/` kataloogi `.styl`-failides on `font-family` seadistamine keelatud; kogu saidi veebipõhised muudetavad fondid süstitakse ühtselt [site.nt](../../site/site.nt) `css:` välja kaudu (standardina laaditakse fondipaketi `18s` `t` sans-serif-font ja `c` fikseeritud laiusega font), [Bg](../../ui/Bg/) seadistab `@layer base` kaudu ühtselt üleüldise fondi, vormielementide fondi pärimise ja `.Mono` fikseeritud laiusega tööriistaklassi (fikseeritud laiusega kuvamiseks või sisestamiseks lisage ühtselt klass `Mono` või kasutage `<code>`/`<pre>`).
- Kirjuta standardseid CSS-i atribuute, ära kasuta käsitsi `-webkit-` eesliiteid; pikslimõõtmed võta võimaluse korral täisarvulistena `px` ühikuga.
- Stylus'is kasuta ainult põhilist indenteerimist ja muutujaid; keela kohandatud funktsioonid ning keerulised segud.
- Komponendiikoonid paigutatakse kausta `ui/<Comp>/svg/` ja neile viidatakse failis `_.styl` suhtelise teega `./svg/xxx.svg`; `webc dl` ja `webc pub` skaneerivad need automaatselt, integreerivad sisse või eraldavad ja eemaldavad dubleeringud.
