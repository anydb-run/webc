# Styl- en naatlose ontwerpstandaard

Gebaseer op [Lg](../../../ui/Lg/) se ontwerptokens, [Bg](../../../ui/Bg/) se naatlose canvas en [Btn](../../../ui/Btn/) se knoppiesisteem, behou 'n eenvoudige, hergebruikbare styl – handskryf graderings en groottes nie dubbel.

## 1. Hergebruik basiese stilkomponente en veranderlike tokens

- Vir kleure, gradiënte en uitlegparameters wat op verskeie plekke hergebruik word, moet die kernvariabele wat met `Lg` in `:root` beknopt gedefinieer is, voorkeur geniet (met noodstandaardwaardes om onafhanklike voorskou van individuele komponente moontlik te maak); plaaslike visuele waardes wat slegs deur een komponent gebruik word, moet direk in die komponent se `_.styl` geskryf word:
  - Kleurvlakke: `var(--c-ink, #111)`, `var(--c-txt, #333)`, `var(--c-sub, #666)`, `var(--c-meta, #86868b)`, `var(--c-line, #00000014)`
  - Klem en terugvoer: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Oppervlakke en opskrifte: `var(--bg-glass)`, `var(--bg-main)`, `var(--bg-head)`, `var(--sh-head)`
  - Uitlegritme: `var(--w-max)`, `var(--pad-x)`, `var(--inset-x)`, `var(--sp-sec)`
- Knoppiesstyle word eenvormig in JS beheer deur `import '../Btn/_.js'` te gebruik en klassenames te hergebruik; dit word verbode om knoppiegrootte en -agtergrond in bedryskomponente of `demo/_.styl` te herskryf:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: gewone, hoofkleur- en waarskuwingsknoppies
  - `.BtnC`: `44x44px` sirkelvormige swewe-gereedskapknoppie (gedeel met `Back`, `I18nBtn`, `SearchBtn`)
  - `.BtnIco`: `32x32px` inlyn-ikoonknoppie (outomatiese `flex-shrink: 0` teen pers-omwikkeling)
- Pagina- of enkelkomponent-ontwerp-agtergrond word eenvormig deur JS `import '../Bg/_.js'` se naatlose sykie-weerglans-canvas hergebruik – kopieer en plak nie graderings-agtergrond nie.

## 2. Bereik en klassenaam-konflikvoorkoming

- Alle style word onder die komponent se eie wortelklassenaam geskryf (bv. `.Card`, `.Tab`, `.Box`).
- Binneste sub-element klassenames word streng verbode om met ander komponente se wortelklassenames dieselfde naam te hê, om styloortdra by kombinasie-aanhegging te voorkom:
  - `Box` se pop-inhoudskors gebruik `.BoxCard`, nie dieselfde naam as die `Card` komponent se `.Card` nie
  - `Tab` se etiketbalk gebruik `.TabNav`, nie dieselfde naam as die `Nav` komponent se `.Nav` nie (voorkom `pointer-events: none` erfenis)
  - `Scroll` se demodrukke gebruik `.Item`, nie dieselfde naam as `.Card` nie
- Kruiskomponent-`@import` in `_.styl` of `demo/_.styl` word verbode; afhanklike style word outomaties ingesluit deur JS `import '../Other/_.js'`.

## 3. Naatlose vloeibare glasontwerpdetaille

- Verwyder groot wit-boks-nestings: rangskik inhoud direk op die `Bg` vloeistof-canvas, om swaar wit-agtergrondpanele en volbreedte wit-balk-kopstukke te voorkom.
- Gebruik die pasgemaakte melkglasvlootlaag `.SelMenu` van [Select](../../../ui/Select/) vir uittrekkeuselys, om te voorkom dat die blaaier se ingeboude swart `<select>`-keuselys direk verskyn en die visuele gehalte benadeel.
- Mobiele toestelle en uitlyningdetaille:
  - Soekpop se lys-houer `.CardLi` en bo-ingsveld `.SearchHead` behou linksregs-randlyn nulafwyking-uitlyning
  - Mobiele soekpop is bo-uitgelik om die sagte sleutelbord te vermy; insveld-lettergrootte is nie kleiner as `16px` nie om iOS-outomatiese vergroting te verhoed
  - Smal-skerm rooster skuif outomaties na 'n enkele kolom; verseker dat die bladsy se `scrollWidth <= innerWidth`

## 4. Stylus, lettertipes en hulpbronnvereistes

- Verbied die opstel van `font-family` in gewone komponente en die `.styl`-lêers van `demo/`; die webwerwwide aanlyn veranderbare lettertipes word eenvormig ingespuit via die `css:`-veld van [site.nt](../../../site/site.nt) (standaard laai dit die `t`-skriflose lettertipe en `c`-monospasiellettertipe van die `18s`-lettertipepakket), [Bg](../../../ui/Bg/) stel via `@layer base` die globale lettertipe, die lettertipe-erfenis van vormbehelelemente en die `.Mono`-monospasiel hulpsklas eenvormig vas (vir monospasiel vertoning of invoer, voeg die `Mono`-klas by of gebruik `<code>`/`<pre>`).
- Skryf standaard CSS-eienskappe sonder om `-webkit-`-voorsels handmatig te skryf; gebruik uitsluitlik `px` as lengte-eenheid vir style (skakel `rem`, `em`, `pt`, `cm` en ander eenhede uit, met die uitsondering van persentasies `%` en viewport-beperkings `dvh`/`vw`), en gebruik sover moontlik heelgetal-pikselafmetings; `bun i` installeer outomaties die git `pre-commit`-haak en sal tydens plasing die gewysigde `.styl`/`.css`-lêers outomaties toets en enige onvanpaste eenhede aandui.
- Stylus gebruik slegs basiese inspring en veranderlikes; aangepaste funksies of komplekse mixins word verbode.
- Algemene lynpylpunte, merktekens en ronde-uitveegikone word deur `Lg` verskaf en gebruik onderskeidelik `var(--ico-chevron)`, `var(--ico-check)` en `var(--ico-clear)`. Pas die rigting, grootte en kleur met CSS aan. Pylpunte wys standaard na regs; terug- en vorentoe-knoppies moet aangepas word vir regter-na-links-uitleg.
- Plaas statiese ikone in `ui/<Comp>/svg/` en demonstrasie-ikone in `demo/svg/`. Verwys na die lêers met `url('./svg/name.svg')`; gebruik `background-image` vir gekleurde ikone en `mask-image` saam met `background-color currentColor` vir ikone wat saam met die teks van kleur verander. JS moet slegs klassename of dinamiese geometriese parameters omskakel.

## 5. SVG-kompressie en -verspreiding

- Wanneer `bun i` in hierdie stoorplek uitgevoer word, word die `pre-commit`-haak outomaties geïnstalleer. Tydens plasing komprimeer SVGO slegs die gestageerde SVG-lêers en behou dit element-ID's en afsonderlike paaie. As dieselfde lêer ook ongestageerde wysigings bevat, werk die haak slegs die gestageerde area by. SVGO word nie tydens ontwikkeling, bou of tydens bedryf in die blaaier uitgevoer nie.
- Verwys direk na SVG-lêers sonder om Base64 handmatig te skryf of karakters te ontsnap. Die bouhulpmiddel kodeer ingeslote grafika as teks-Data-URL's, ontsnap karakters soos `#` in kleure en `%` in afmetings, en behou `#id` wat op die lêernaam volg.
- `webc dl` behou SVG-lêers en relatiewe paaie. `webc pub` sluit grafika wat slegs deur een komponent gebruik word, by die komponent se style in. Wanneer verskeie komponente dieselfde grafika gebruik, word 'n gedeelde `svg/<hash>.js` gegenereer wat deur die betrokke komponente ingevoer word.
- Die aanlynwerf sluit standaard slegs SVG's van hoogstens 4 KiB in; groter grafika word afsonderlik uitgevoer. Herhaalde ingeslote grafika word deur middel van CSS-variabels hergebruik. Die aflyn-toepassing pak die grafika in `app.js` in.
