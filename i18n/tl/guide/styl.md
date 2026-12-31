# Pamantayan sa Disenyo ng Istilo at Seamless Integration

Batay sa design token ng [Lg](../../../ui/Lg/), seamless canvas ng [Bg](../../../ui/Bg/), at sistema ng button ng [Btn](../../../ui/Btn/), panatilihing simple at muling-magamit ang istilo, at huwag muling isulat ang gradient at sukat.

## 1. Muling Paggamit ng Pangunahing Estilo Component at Variable Token

- Mga parameter ng kulay, gradient, at layout na ginagamit sa maraming lugar — unahing gamitin ang mga pangunahing variable na tinukoy nang simple sa `:root` gamit ang `Lg` (may kasamang fallback default value upang magsuporta sa independiyenteng preview ng iisang component); mga lokal na visual value na para lamang sa iisang component — isulat nang direkta sa `_.styl` ng component:
  - Hierarkiya ng kulay: `var(--c-ink, #111)`、`var(--c-txt, #333)`、`var(--c-sub, #666)`、`var(--c-meta, #86868b)`、`var(--c-line, #00000014)`
  - Pagbibigay-diin at feedback: `var(--c-main, #0071e3)`, `var(--c-ok, #0a7c50)`, `var(--c-err, #dc2626)`
  - Surface at heading: `var(--bg-glass)`、`var(--bg-main)`、`var(--bg-head)`、`var(--sh-head)`
  - Ritmo ng layout: `var(--w-max)`、`var(--pad-x)`、`var(--inset-x)`、`var(--sp-sec)`
- Ang istilo ng button ay dapat i-uniporme sa pamamagitan ng `import '../Btn/_.js'` sa JS at muling gamitin ang class name. Ipinagbabawal ang muling pagsulat ng sukat at background ng button sa mga business component o sa `demo/_.styl`:
  - `.Btn` / `.Btn.Main` / `.Btn.Err`: karaniwan, pangunahing kulay, at alerto na button
  - `.BtnC`: `44x44px` na bilog na floating tool button (pinagsasaluhan ng `Back`, `I18nBtn`, at `SearchBtn`)
  - `.BtnIco`: `32x32px` na inline icon button (awtomatikong may `flex-shrink: 0` para maiwasan ang pag-ipit at paglipat sa susunod na linya)
- Para sa background ng pahina o isang component habang nagde-debug, unipormeng gamitin ang seamless silk soft-light canvas sa pamamagitan ng `import '../Bg/_.js'` sa JS; huwag kopyahin at idikit ang gradient background.

## 2. Scope at Pag-iwas sa Salungatan ng Class Name

- Isulat ang lahat ng istilo sa ilalim ng sariling root class name ng component (tulad ng `.Card`, `.Tab`, `.Box`).
- Mahigpit na ipinagbabawal na magkapareho ang class name ng mga sub-element sa loob ng isang component at ang root class name ng ibang component, upang maiwasan ang paghahalo ng istilo kapag pinagsama-sama ang mga ito:
  - Ang content shell ng `Box` popup ay gumagamit ng `.BoxCard`, at hindi kapareho ng `.Card` ng `Card` component
  - Ang tab bar ng `Tab` ay gumagamit ng `.TabNav`, at hindi kapareho ng `.Nav` ng `Nav` component (upang maiwasan ang pagmana ng `pointer-events: none`)
  - Ang mga demo item ng `Scroll` ay gumagamit ng `.Item`, at hindi kapareho ng `.Card`
- Ipinagbabawal ang cross-component `@import` sa `_.styl` o `demo/_.styl`; ang mga dependent style ay dapat awtomatikong isama sa pamamagitan ng `import '../Other/_.js'` sa JS.

## 3. Mga Detalye ng Seamless Liquid Glass Design

- Alisin ang magkakapatong na malalaking puting kahon: direktang i-layout ang content sa `Bg` fluid canvas, at iwasan ang makakapal na puting panel at full-width na puting top bar.
- Ang dropdown menu ay gumagamit ng custom frosted glass overlay na `.SelMenu` mula sa [Select](../../../ui/Select/), upang maiwasang mapagod ng orihinal na itim na `<select>` menu ng browser ang visual quality.
- Mga detalye para sa mobile at pag-align:
  - Ang list container na `.CardLi` at ang input field sa itaas na `.SearchHead` sa loob ng search popup ay dapat magkaroon ng zero-deviation alignment sa kaliwa at kanang gilid
  - Ang search popup sa mobile ay dapat naka-align sa itaas upang maiwasan ang soft keyboard, at ang font size ng input field ay hindi bababa sa `16px` para maiwasan ang auto-zoom ng iOS
  - Ang grid sa makitid na screen ay awtomatikong mag-collapse sa iisang column, upang matiyak na `scrollWidth <= innerWidth` ang pahina

## 4. Mga Kinakailangan sa Pagsulat ng Stylus, Font, at Resource

- Ipinagbabawal ang pagtatakda ng `font-family` sa mga ordinaryong component at sa `.styl` ng `demo/`; ang online variable font para sa buong site ay i-inject nang pare-pareho sa pamamagitan ng `css:` field ng [site.nt](../../../site/site.nt) (sa default, i-lo-load ang `t` sans-serif at `c` monospace font mula sa `18s` font package). Sa pamamagitan ng `@layer base`, i-set nang pare-pareho ng [Bg](../../../ui/Bg/) ang global font, ang font inheritance ng form control, at ang `.Mono` monospace utility class (para sa monospace display o input, idagdag ang `Mono` class o gumamit ng `<code>`/`<pre>`).
- Isulat ang standard na CSS property, huwag i-handcode ang `-webkit-` prefix; sa lahat ng unit ng haba sa style, gamitin ang `px` (ipagbawal ang `rem`, `em`, `pt`, `cm` at iba pang unit, maliban sa percentage `%` at viewport constraint na `dvh`/`vw`); ang pixel dimension ay lalampasin na integer. Ang `bun i` ay awtomatikong nagsi-install ng git `pre-commit` hook; sa pag-commit, awtomatikong susuriin ang mga binagong `.styl`/`.css` file at ipapaalam ang mga bawal na unit.
- Sa Stylus, gamitin lamang ang pangunahing indentation at mga variable; ipinagbabawal ang mga custom function o kumplikadong mixin.
- Ang mga generic na chevron arrow, checkmark, at circular na clear icon ay ipinagbibigay ng `Lg`, gumagamit ng `var(--ico-chevron)`, `var(--ico-check)`, at `var(--ico-clear)`, pagkatapos. Gamitin ang CSS upang baguhin ang direksyon, laki, at kulay. Ang arrow ay default sa kanan; ang back button at forward button ay dapat magpaayon sa right-to-left na layout.
- Ang mga static na icon ay nakalagay sa `ui/<Comp>/svg/`; ang mga demo-only icon ay sa `demo/svg/`. Ang style ay tumutukoy sa file gamit ang `url('./svg/name.svg')`. Ang mga may-kulay na icon ay gamit ang `background-image`; ang mga sumasabay sa kulay ng teksto ay gamit ang `mask-image` at `background-color currentColor`. Ang JS ay nagsasaklap lang ng class name o dynamic geometry parameter.

## 5. Pagcompress at Pagdistribusyon ng SVG

- Ang pagpapa-run ng `bun i` sa repository na ito ay awtomatikong nagsi-install ng `pre-commit` hook. Sa pag-commit, ang SVGO ay nagco-compress lamang ng mga staged na SVG, na pinapanatili ang mga element ID at individual na path. Kung may hindi pa staged na pagbabago pa sa parehong file, ang hook ay nag-u-update lamang ng staging area. Ang SVGO ay hindi ginagawa sa development, build, at browser runtime.
- Tumutukoy direktang sa SVG file, hindi kailangang mag-handcode ng Base64 o escaping. Ang build tool ay nagsi-encode ng inline na graphic bilang text Data URL, nagsi-escape ng `#` sa kulay, `%` sa dimension, atbp., at pinapanatili ang `#id` pagkatapos ng filename.
- Ang `webc dl` ay pinapanatili ang SVG file at relative path. Ang `webc pub` ay nagsasama ng graphic na ginagamit lamang ng isang component sa style ng component na iyan. Kapag tinutukoy ng maraming component ang parehong graphic, gumagawa ng shared na `svg/<hash>.js`, na ini-import ng mga kaugnay na component.
- Ang online site ay default na nagsasama ng SVG na hindi higit sa 4 KiB; ang mas malaking graphic ay iniiwan sa ibang output. Ang paulit-ulit na inline na graphic ay naiaayon gamit ang CSS variable. Ang offline App ay nagsasama ng graphic sa `app.js`.
