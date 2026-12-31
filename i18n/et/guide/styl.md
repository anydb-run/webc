# Stiili- ja sujuvuse disaininõuded

Vähendatud: põhineb [Lg](../../../ui/Lg/) disainitokenitel, [Bg](../../../ui/Bg/) sujuval lõuendil ja [Btn](../../../ui/Btn/) nuppude süsteemil; hoiab stiili lihtsana ja taaskasutatavana, ei korrata gradientide ega mõõtmete käsitsi kirjutamist.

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
- Rippmenüüde jaoks kasutatakse [Select](../../../ui/Select/) kohandatud uurklaasist hõljukkihti `.SelMenu`, et vältida brauseri loomuliku musta `<select>`-menüü otsest kuvamist, mis rikub disainitunde.
- Mobiiliversiooni ja joonduse üksikasjad:
  - Otsingu hüpikakna nimekirjakonteiner `.CardLi` ja ülemine sisestusväli `.SearchHead` peavad olema vasaku ja parema servaga täpselt joondatud
  - Mobiiliversioonis paigutatakse otsingu hüpikaken ülespoole, et vältida pehme klaviatuuri takistamist; sisestusvälja font ei tohi olla väiksem kui `16px`, et iOS ei suurenda seda automaatselt
  - Kitsa ekraani korral tihendatakse võrk automaatselt üheks veeruks, tagades, et lehekülje `scrollWidth <= innerWidth`

## 4. Stylus, fondide ja ressursside kirjutamise nõuded

- Tavalistes komponentides ja `demo/` kataloogi `.styl`-failides on `font-family` seadistamine keelatud; kogu saidi veebipõhised muudetavad fondid süstitakse ühtselt [site.nt](../../../site/site.nt) `css:` välja kaudu (standardina laaditakse fondipaketi `18s` `t` sans-serif-font ja `c` fikseeritud laiusega font), [Bg](../../../ui/Bg/) seadistab `@layer base` kaudu ühtselt üleüldise fondi, vormielementide fondi pärimise ja `.Mono` fikseeritud laiusega tööriistaklassi (fikseeritud laiusega kuvamiseks või sisestamiseks lisage ühtselt klass `Mono` või kasutage `<code>`/`<pre>`).
- Kirjutage standardeid CSS-i omadusi, ilma ette käsitsi `-webkit-` eesliiteid lisamata; pikkusühikuteks kasutage stiilides ainult `px` (`rem`, `em`, `pt`, `cm` ja muud ühikud on keelatud, välja arvatud protsendid `%` ning vaateakna piirangud `dvh`/`vw`), pikselimõõdud eelistatult täisarvulised; `bun i` installib automaatselt git `pre-commit` konksu, mis kontrollib commit'i tegemisel muudetud `.styl`/`.css` faile ja teatab keelatud ühikutest.
- Stylus'is kasuta ainult põhilist indenteerimist ja muutujaid; keela kohandatud funktsioonid ning keerulised segud.
- Üldotstarbelised murdnooled, kontrollmärgid ja ringikujulised kustutusikoonid pakub `Lg`, kasutades vastavalt `var(--ico-chevron)`, `var(--ico-check)` ja `var(--ico-clear)`. Suunda, suurust ja värvi kohandatakse CSS-iga. Nooled suunduvad vaikimisi paremale; tagasi- ja eduminimeid nuppe tuleb kohandada paremalt vasakule paigutusele.
- Staatilised ikoonid asuvad kausta `ui/<Comp>/svg/` all, demole mõeldud ikoonid aga kausta `demo/svg/` all. Stiilides viidatakse failidele vorminguga `url('./svg/name.svg')`; värvilised ikoonid kasutavad `background-image`-i, tekstivärvi järgi muutuvad ikoonid aga `mask-image`-i ja `background-color currentColor`-t. JS vahetab ainult klassinimesi või dünaamilisi geomeetrilisi parameetreid.

## 5. SVG kompressioon ja levitamine

- Selle hoidla käivitamine käskuga `bun i` installib automaatselt `pre-commit` konksu. Commit'i tegemisel kompressib SVGO ainult ajutiselt salvestatud SVG-d, säilitades elementide ID-d ja eraldi teed. Kui samas failis on ka ajutiselt salvestamata muudatusi, uuendab konks ainult ajutist salvestusala. SVGO-d ei teostata arendus-, koostus- ega brauseri käitusajal.
- Viidake SVG-failidele otse, ilma ette käsitsi Base64-kodeeringut kirjutamata või tähemärke päästma. Koostetööriist kodeerib sisestatud graafika tekstipõhiseks Data URL-iks, päästab värvides `#`-i, mõõtmetes `%`-i ja muid sarnaseid tähemärke ning säilitab failinimele järgneva `#id`-i.
- `webc dl` säilitab SVG-failid ja suhtelised teed. `webc pub` sisestab ühele komponendile omase graafika selle komponenti stiilidesse. Kui mitu komponenti viitavad samale graafikale, luuakse jagatud fail `svg/<hash>.js`, mille asjaomased komponendid impordivad.
- Veebisaidil sisestatakse vaikimisi ainult kuni 4 KiB suurused SVG-d, suuremaid graafikaid väljastatakse eraldi. Korduvaid sisestatud graafikaid taaskasutatakse CSS-i muutujate kaudu. Võrguühenduseta rakendus pakib graafika faili `app.js`.
