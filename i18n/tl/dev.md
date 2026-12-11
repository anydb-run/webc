# Daloy ng Pagbuo ng Komponente

Apat-pangkat na reusable na arkitektura ng komponente at siklo ng pag-unlad.

## 1. Paghihiwalay at Paggamit ng Kabuuang Kodigo

- Platform Primitives Layer [pkg/](../../pkg/): naglalaman ng DOM primitives, reactivity, compiler, at build tools; walang visual theme o business logic
- Puring JS na tool layer (`ui/<name>/`, camelCase na pagpangalan, hal. [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [outTap](../../ui/outTap/), [pjax](../../ui/pjax/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/)): naglalaman ng cross-component na reusable na puring JS na behavior at utility logic; walang `_.styl` at `demo/`, maaaring maglingkod bilang first-class na module sa `webc add`, CDN single-file import, at "Puring JS Tools" category sa display site
- Pangunahing antas ng mga komponente ng estilo (klase na `style`, naka-PascalCase): tulad ng [Lg](../../ui/Lg/) (design token at glass material), [Bg](../../ui/Bg/) (seamless na background ng canvas), [Btn](../../ui/Btn/) (pinag-isang sistema ng mga button), [Badge](../../ui/Badge/), [DocGrid](../../ui/DocGrid/), [Load](../../ui/Load/); walang anumang JS na export sa `_.js`, tanging side-effect import lamang ng sariling `_.styl` at ng mga pangunahing komponente ng estilo
- Interaction at content component layer (`ui` class, PascalCase na pagpangalan): nagre-reuse ng basic style components at puring JS tool modules; nag-e-export ng pure function mount interface at nagbabalik ng unmount handle o control collection (sa multi-handle tuple, ang `unmount` ay huling element; 4 o higit ay nagbabalik ng named object)
- Display site assembly layer [site/](../../site/): pinapanatili ang page config na [site.nt](../../site/site.nt), Pug skeleton at entry scripts; ang general na interaction, primitives at typography ay lahat iiwan sa `ui/` o `pkg/`
- Shared demo na typography [ui/_demo/](../../ui/_demo/): ang `_` prefix na directory ay ginagamit lamang para sa component `demo/` upang mag-reuse ng shared na layout styles (hal. `.DemoRow`, `.DemoCol`, `.DemoMsg`); ang compilation at distribution process ay awtomatikong iniiignore ang underscore prefix na directory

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
  - Operations at queries: `$txt`, `$cls`, `$toggle`, `$attr`, `$get`, `$has`, `$find`, `$style`, `$add`, `$ins`, `$rm`, `$clear`
  - Events at unmount: `$on`, `$esc`, `$root`, `$un` (nag-a-aggregate ng multiple unmount functions at nagsisiguro ng idempotent na cleanup)
- Bawal ang direktang pagtawag sa `document.createElement`; sa pag-cleanup o pag-replace ng dynamic list child nodes, gamitin ang `$rm` o `$clear`, huwag makadepende sa `.textContent = ''`, upang masiguruhang magkakaparehong behavior sa browser at headless test environment.
- Ang data interfaces ay decoupled mula sa backend; ang data fetching at state callbacks ay ipinagdaan sa pamamagitan ng parameters; ang mga component na tumatanggap ng external lists o labels ay dapat mag-support ng `(lang) => ...` loader o magbigay ng `setList`/`setLabels`/`setTitle` atbp. na in-place update handles, upang masiguruhang walang refresh na sync changes sa pag-switchover ng wika at panatilihin ang user interaction state (tingnan ang [Multilingual at Documentation Standards](./i18n.md)).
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
