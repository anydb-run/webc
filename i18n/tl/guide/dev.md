# Proseso ng Pag-develop ng Component

Apat-antash na arkitektura ng reusable component at closed-loop na development.

## 1. Pagpapangatup at Pag-reuse ng Shared Code

- Antas ng platform primitives [pkg/](../../../pkg/): Dito nakalagay ang compiler, runtime primitives, at build tools; hindi dapat magsulat ng visual theme o business logic
- Antas ng pure JS tools (`ui/<name>/`, camelCase na pangalan, tulad ng [dom](../../../ui/dom/), [key](../../../ui/key/), [lazyMount](../../../ui/lazyMount/), [link](../../../ui/link/), [outTap](../../../ui/outTap/), [router](../../../ui/router/), [rx](../../../ui/rx/), [scrollHide](../../../ui/scrollHide/), [scrollSpy](../../../ui/scrollSpy/), [store](../../../ui/store/)): Dito nakalagay ang cross-component na pure JS behavior at tool logic; walang `_.styl` o `demo/`, at maaaring ituring bilang first-class module sa `webc add` at single-file CDN import; sa showcase site, ikinakategorya ayon sa gamit sa ilalim ng "Pure Script" o "Request at Routing"
- Antas ng basic style component (`style` class, PascalCase na pangalan): Tulad ng [Lg](../../../ui/Lg/) (design tokens at glass material), [Bg](../../../ui/Bg/) (seamless canvas background), [Btn](../../../ui/Btn/) (pinag-isang sistema ng button), [Badge](../../../ui/Badge/), [DocGrid](../../../ui/DocGrid/), [Load](../../../ui/Load/); walang JS export ang `_.js`, para lamang sa side-effect import ng sarili nitong `_.styl` at ng mga basic style component
- Antas ng interaction at content component (`ui` class, PascalCase na pangalan): Nagre-reuse ng mga basic style component at pure JS tool module; nag-e-export ng pure function mounting interface at nagbabalik ng unmount handle o control collection (kapag maraming handle, ilagay ang `unmount` sa huli; kung 4 o higit pang item, magbalik ng named object)
- Antas ng pagbuo sa showcase site [site/](../../../site/): Pinapanatili ang page configuration na [site.nt](../../../site/site.nt), Pug skeleton, at entry script; ang lahat ng pangkalahatang interaction, primitives, at layout ay inililipat pababa sa `ui/` o `pkg/`
- Shared demo layout [ui/_demo/](../../../ui/_demo/): Ang directory na may `_` prefix ay ginagamit ng `demo/` ng component upang i-reuse ang mga function para sa pag-generate ng sample data at common layout style (tulad ng `.DemoRow`, `.DemoCol`, `.DemoMsg`); awtomatikong binabalewala ng compilation at distribution process ang mga directory na may underscore prefix

## 2. Scaffold at Pagpaplano ng Directory

- Bago gumawa ng bago, tingnan muna ang mga umiiral na component sa [ui/](../../../ui/) at ang [Component Quick Reference](../../../skill/ls.md); unahing i-reuse o palawakin ang mga reusable na basic capability.
- Awtomatikong ina-update ng scaffold ang [Component Grouping](../../../site/compGroup.js). Ang mga camelCase tool ay inilalagay sa `cat_js`, habang ang mga PascalCase component ay sa `cat_ui`; maaari ring gamitin ang `--cat` para tukuyin ang isang umiiral na grupo. Patakbuhin ang `bun new motionCurve` sa root ng repository para gumawa ng isang camelCase na pure script component. Ang scaffold ay gumagawa lamang ng `_.js` at `i18n/zh/README.md`. Palitan ang sample function at i-verify nang hihiwalay ang standalone import at ang aktwal na caller. Maaaring sumangguni sa [ease](../../../ui/ease/) at [textSegment](../../../ui/textSegment/).
- Ang mga component na may style at demo ay gumagamit ng PascalCase na pangalan; patakbuhin ang sumusunod na command para gumawa ng kumpletong directory.

```sh
bun new Alert
```

- Kasunduan sa istraktura ng directory:
  - `ui/<Comp>/_.js`: Pangunahing entry point ng component
  - `ui/<Comp>/_.styl`: Style ng component
  - `ui/<Comp>/demo/`: Standalone preview entry point at `demo/i18n/zh/_.nt` na demo entries (awtomatikong binabalewala ng `dl`/`pub` at `add`)
  - `ui/<Comp>/i18n/zh/_.nt`: Mga Chinese entry ng component (ilagay lamang ang text na ginagamit mismo ng component)
  - `ui/<Comp>/i18n/zh/README.md`: Chinese na dokumentasyon ng component
  - `ui/<Comp>/svg/`: SVG icon na ginagamit mismo ng component (gawin kung kinakailangan)

## 3. Pagsulat ng Component Logic (`ui/<Comp>/_.js`)

- Bago magsimula ang development, basahin ang [JS Code Standards](../../../skill/js.md) (pure function na walang `class`, arrow function, pagsamahin ang mga `const` declaration, at tapusin ang mga list variable sa `_li`; English na comment).
- Ang mga node, query, at cleanup ay dapat i-import nang pare-pareho mula sa [dom](../../../ui/dom/) (`../dom/_.js`):
  - Container at tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operation at query: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Event at unmount: `$on`, `$esc`, `$root`, `$un` (pinagsasama ang maraming unmount function at tinitiyak ang idempotent cleanup), `$unPush` (kumokolekta lamang ng function-type na optional unmount handle)
- Ipinagbabawal ang direktang pagtawag sa `document.createElement`; kapag naglilinis o nagpapalit ng mga child node sa isang dynamic list, gamitin ang `$rm` o `$clear` at huwag umasa sa `.textContent = ''` para matiyak ang parehong behavior sa browser at headless test environment.
- Ipinagbabawal sa component ang direktang pagpapa-post ng business request. Ang mga kinakailangang interface ay ipinapasa ayon sa posisyon sa `init(load, submit)`; ang mga callback para sa parehong optional feature ay ipinapasa nang isang beses ayon sa posisyon sa `setXxx(a, b, c)` para sa buong registration at unregistration. Ang demo ay nagbibigay ng local data, habang ang production site naman ang mag-i-inject ng request callback. Tingnan ang [Component Development Guide](../../../skill/webc.md) para sa kumpletong halimbawa.
- Ang component na tumatanggap ng external na listahan o tag ay kailangang sumuporta sa `(lang) => ...` loader o magbigay ng in-place update handle tulad ng `init(title, item_li)`. Ang independent state ay i-update gamit ang `setActive` upang matiyak na mag-simultaneous ang pagbabago kapag nagpalit ng wika nang walang refresh, at napanatili ang user interaction state (detalye sa [Multilingual at Dokumentasyon na Pamantayan](./i18n.md)).
- Para sa cross-component dependency, diretang i-import gamit ang relative path (hal. `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`). Awtomatikong ireresolba at ipapasa ng [dl.js](../../../pkg/cli/src/cmd/dl.js) at `webc add` ang mga transitive dependency.

## 4. Pagsulat ng mga style at icon (`ui/<Comp>/_.styl`)

- Sundan ang [Pamantayan sa Style at Seamless Design](./styl.md). Unahing i-reuse ang `Lg` variable tokens at ang mga class name na `Btn`/`Badge`. Ipinagbabawal ang `@import` sa pagitan ng iba't ibang component.

## 5. Pagsulat ng independent na demo at dokumentasyon

- Ang pamantayan sa demo ay nasa [Gabay sa Demo at Debugging](./demo.md). Ang pamantayan sa entry at README ay nasa [Multilingual at Dokumentasyon na Pamantayan](./i18n.md).

## 6. Pagsubok at visual acceptance

1. Magdagdag ng unit test para sa bagong component sa [ui.component.test.js](../../../test/ui.component.test.js). Kapag may pagdaragdag o pagtanggal sa `ui/` directory o may pagbabago sa cross-component dependency, sabay na i-update ang [site.test.js](../../../test/site.test.js), [dist.test.js](../../../test/dist.test.js), at [cli.test.js](../../../test/cli.test.js).
2. Patakbuhin ang `bun test` para i-verify ang behavior ng component, ang two-step build (`dl` -> `pub`), ang pag-install ng dependency gamit ang `add`, at ang build ng demo site.
3. Patakbuhin ang `bun dev <Comp>` at `bun dev`, buksan ang `http://127.0.0.1:3000` sa browser, at suriin ang desktop (`1280x800`) at mobile (`390x844`).

## 7. Rebyu at pagsasalin sa iba't ibang wika

- I-rebyu ang duplicate code at conflict sa class name batay sa [Pamantayan sa JS Code](../../../skill/js.md) at [Pamantayan sa Style at Seamless Design](./styl.md).
- Matapos makumpirma na pinal na ang Chinese na dokumentasyon at mga entry, patakbuhin ang `bun run tran` para sabay na buuin ang mga bersyon sa ibang wika.
