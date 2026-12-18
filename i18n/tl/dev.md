# Daloy ng Pagbuo ng Komponente

Apat-pangkat na reusable na arkitektura ng komponente at siklo ng pag-unlad.

## 1. Paghihiwalay at Paggamit ng Kabuuang Kodigo

- Antas ng platform primitives [pkg/](../../pkg/): Dito nakalagay ang compiler, mga runtime primitive, at mga build tool; hindi dapat magsulat ng visual theme o business logic dito
- Antas ng mga tool na purong JS (`ui/<name>/`, camelCase naming, halimbawa [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): Dito nakalagay ang mga behavior at tool logic na purong JS at maaaring muling gamitin sa iba't ibang component; walang `_.styl` o `demo/`, at maaaring ituring bilang first-class module sa `webc add` o CDN single-file import. Sa showcase site, inuuri ito ayon sa gamit sa mga kategoryang tulad ng "Purong Script" o "Request at Routing"
- Pangunahing antas ng mga komponente ng estilo (klase na `style`, naka-PascalCase): tulad ng [Lg](../../ui/Lg/) (design token at glass material), [Bg](../../ui/Bg/) (seamless na background ng canvas), [Btn](../../ui/Btn/) (pinag-isang sistema ng mga button), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); walang anumang JS na export sa `_.js`, tanging side-effect import lamang ng sariling `_.styl` at ng mga pangunahing komponente ng estilo
- Interaction at content component layer (`ui` class, PascalCase na pagpangalan): nagre-reuse ng basic style components at puring JS tool modules; nag-e-export ng pure function mount interface at nagbabalik ng unmount handle o control collection (sa multi-handle tuple, ang `unmount` ay huling element; 4 o higit ay nagbabalik ng named object)
- Display site assembly layer [site/](../../site/): pinapanatili ang page config na [site.nt](../../site/site.nt), Pug skeleton at entry scripts; ang general na interaction, primitives at typography ay lahat iiwan sa `ui/` o `pkg/`
- Ibinabahaging layout para sa demo [ui/_demo/](../../ui/_demo/): Ang directory na may prefix na `_` ay ginagamit sa mga `demo/` ng component upang muling gamitin ang mga function para sa pagbuo ng sample data at mga pampublikong layout style (tulad ng `.DemoRow`, `.DemoCol`, `.DemoMsg`). Awtomatikong hindi isinasama ng proseso ng compilation at distribution ang mga directory na may prefix na underscore

## 2. Scaffolding at Directory Planning

- Bago lumikha, suriin ang mga existing na component sa [ui/](../../ui/) at [Component Index](./README.md#内置组件); ang mga reusable na basic capability ay ipinagmumungkahi na muling gamitin o palakasin.
- I-run ang command para gumawa ng directory skeleton; ang pangalan ng component ay gumagamit ng PascalCase:

```sh
bun new Alert
```

- Convention sa directory structure:
  - `ui/<Comp>/_.js`: Main entry ng component
  - `ui/<Comp>/_.styl`: Styles ng component
  - `ui/<Comp>/demo/`: Independent preview entry at `demo/i18n/zh/_.nt` na demo entries (`dl`/`pub` at `add` ay awtomatikong iniiignore)
  - `ui/<Comp>/i18n/zh/_.nt`: Chinese na entries ng component (naglalaman lamang ng mga text na ginagamit ng component body)
  - `ui/<Comp>/i18n/zh/README.md`: Chinese na documentation ng component
  - `ui/<Comp>/svg/`: Sariling SVG icons ng component (nagbibigay kung kinakailangan)

## 3. Pagsusulat ng Component Logic (`ui/<Comp>/_.js`)

- Bago mag-develop, basahin ang [JS Code Standards](../../skill/js.md) (pure functions walang `class`, arrow functions, pinagsasamaang `const` declarations, list variables ay natatapos sa `_li`, English na comments).
- Ang mga node, query, at paglilinis ay pare-parehong ini-import ang mga primitive mula sa [dom](../../ui/dom/) (`../dom/_.js`):
  - Containers at tags: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Mga operasyon at paghahanap: `$txt`, `$cls`, `$join`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Mga event at pag-alis: `$on`, `$esc`, `$root`, `$un` (pinagsasama ang maraming unload function at tinutiyak ang idempotent na paglilinis), `$unPush` (kumokolekta lamang ng mga optional na unload handle na function-type)
- Bawal ang direktang pagtawag sa `document.createElement`; sa pag-cleanup o pag-replace ng dynamic list child nodes, gamitin ang `$rm` o `$clear`, huwag makadepende sa `.textContent = ''`, upang masiguruhang magkakaparehong behavior sa browser at headless test environment.
- Hindi maaaring direktang magpadala ng business request ang mga component. Kung kinakailangan, ipapasa ang interface ayon sa posisyon sa `init(load, submit)`. Para sa parehong optional na feature, ipapasa nang isang beses ang mga callback ayon sa posisyon sa `setXxx(a, b, c)`, at isasagawa ang buong pagpaparehistro at pag-unregister. Nagbibigay ang demo ng lokal na data; sa production site, tatawagin ang `init(url)` ng [api](https://webc.site/zh/ui/api). Ang HTTP, RPC, verification code, at login ay bawat isa'y may kasamang default binding na maaaring baguhin sa pamamagitan ng `default.js`. Tingnan ang [Gabay sa Pag-develop ng Component](../../skill/webc.md) para sa kumpletong halimbawa.
- Ang mga component na tumatanggap ng external list o tag ay dapat sumuporta sa loader na `(lang) => ...` o magbigay ng inline update handler tulad ng `init(title, item_li)`. Ang independent state ay dapat i-update gamit ang `setActive`, upang matiyak na magbabago ito nang walang refresh kapag nagpalit ng wika at mapapanatili ang state ng interaksyon ng user (tingnan ang [Mga Espesipikasyon para sa Multi-language at Dokumentasyon](./i18n.md) para sa detalye).
- Ang cross-component dependencies ay i-import gamit ang relative path (hal. `import '../Btn/_.js'` o `import scrollHide from '../scrollHide/_.js'`); ang [dl.js](../../pkg/cli/src/cmd/dl.js) at `webc add` ay awtomatikong lalapat ang transitive dependencies.

## 4. Pagsusulat ng Styles at Icons (`ui/<Comp>/_.styl`)

- Sundin ang [Style at Seamless Design Standards](./styl.md); ipinagmumungkahi ang pag-reuse ng `Lg` variable tokens at `Btn`/`Badge` class names; bawal ang cross-component na `@import`.

## 5. Pagsusulat ng Independent Demos at Documentation

- Ang demo standards ay nasa [Demo at Debugging Guide](./demo.md); ang entries at README standards ay nasa [Multilingual at Documentation Standards](./i18n.md).

## 6. Testing at Visual Acceptance

1. Dagdagan ang unit tests para sa bagong component sa [ui.components.test.js](../../test/ui.components.test.js); kapag may kasangkayan sa pagdadagdag o pagtatanggal sa `ui/` directory o cross-component dependency changes, i-update nang sabay ang [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) at [cli.test.js](../../test/cli.test.js).
2. Paganahin ang `bun test` upang i-verify ang behavior ng mga komponente, dalhawang-hakbang na build (`dl` -> `pub`), pag-install ng `add` dependencies, at pag-build ng showcase site.
3. Paganahin ang `bun dev <Comp>` at `bun dev`, buksan ang `http://127.0.0.1:3000` sa browser upang suriin ang desktop (`1280x800`) at mobile (`390x844`).

## 7. Pagsusuri at Multi-lengguwaheng Pagsasalin

- Buod sa [JS Code Standards](../../skill/js.md) at [Style at Seamless Design Specs](./styl.md) upang suriin ang duplicated code at class name conflicts.
- Pagkatapos kumpirmahin na final na ang Chinese documentation at mga entry, paganahin ang `bun run tran` upang ma-sync at mag-generate ng mga ibang lengguwaheng bersyon.
