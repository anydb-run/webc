# WebC · Framework para sa mga Web Component

Isang minimal at walang framework na functional na sistema para sa mga web component, kasama ang toolchain para sa pagbuo ng static na website sa maraming wika.

Ang bawat module ay may hiwalay na direktoryo para sa source code, style, mga salita sa iba't ibang wika, at entry para sa preview. Maaari itong buuin bilang isang native na ESM artifact na walang npm dependency, na maaaring direktang i-download at baguhin, o i-import gamit ang isang online na address.

Ginagamit ng compiler ang [Yuku](https://www.npmjs.com/package/yuku) para kilalanin at baguhin ang mga tawag sa `$i18n`. Sa development, kinukuha ang salita ayon sa pangalan ng key; sa release, ayon sa index; kapag nagpalit ng wika, inu-update ang teksto sa interface nang hindi nagre-reload.

## Mabilis na Pagsisimula

I-install ang global na command-line tool (kailangan munang i-install ang [Bun](https://bun.sh/)):

```sh
bun i -g @webc.site/cli
```

Simulan ang site, gumawa ng mga component, i-preview nang lokal, mag-import ng mga pampublikong component ayon sa pangangailangan, at buuin ang static na site:

```sh
# I-initialize ang isang bagong site sa workspace directory (sabay-sabay na i-clone/i-update ang webc at skill, at awtomatikong magbubuo ng relative soft link)
webc init my-site

# Gumawa ng bagong scaffolding para sa component
webc new Alert

# Patakbuhin ang demo site o preview ng isang component (bisitahin ang http://127.0.0.1:3000)
webc dev
webc dev Copy

# I-download ang mga pampublikong component at ang mga dependency nito sa ext/webc (hindi binabago ang package.json)
webc add Copy Toast

# Buuin ang isang hiwalay na component package sa dalawang hakbang (ang dist/dl ay naglalaman ng source code na maaaring i-download, habang ang dist/pub ay para sa online na pag-import at npm package)
webc dl
webc pub

# Buuin at i-preview ang static na site
webc site --preview
```

Maaari ring direktang i-import sa browser o sa front-end code ang output ng ikalawang hakbang (ang mga component na puro style lamang ay ini-import para sa side effect):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

Kapag nagde-develop sa loob ng WebC source repository:

```sh
bun i
bun dev
bun test
```

## Navigasyon sa Dokumentasyon

Mabilis na pagsisimula:

- [Paglikha at Pag-develop ng Site](./start/init.md): Pag-install ng tool, pag-initialize ng site, responsibilidad ng bawat direktoryo, at mga command para sa lokal na development
- [Konfigurasyon ng Site at Organisasyon ng Dokumentasyon](./start/site.md): Routing sa `site.nt`, pagpapangkat gamit ang `index.nt` at `name.md`, at pag-override ng template
- [Paggamit Muli ng Component at Pamamahala ng Soft Link](./start/add.md): Paggamit muli ng mga pampublikong component at pagpasa ng mga dependency sa pamamagitan ng `webc add` soft link

Pag-develop ng Component:

- [Proseso ng Pag-develop ng Component](./guide/dev.md): Apat na antas ng arkitektura para sa paggamit muli, paglikha gamit ang scaffolding, pagsulat ng logic, at proseso ng pag-apruba
- [Style at Seamless Design Specification](./guide/styl.md): Pangunahing sistema ng `Lg`/`Bg`/`Btn`, pag-iwas sa conflict ng class name, at liquid glass specification
- [Gabay sa Pagsulat at Pag-debug ng Demo](./guide/demo.md): Preview nang walang backend, on-demand na suporta sa maraming wika, hot update, at checklist para sa pag-apruba sa browser
- [Multilingual sa Panahon ng Compilation at Dokumentasyon](./guide/i18n.md): Format ng mga salita, `$i18n` macro, pag-update ng dynamic na data source, at awtomatikong pagsasalin gamit ang `webc tran`
- [Mga Component Page](../../ui/): Tingnan ang lahat ng nailabas na module at mga real-time na interactive na demo

Pagbuo at Pakikipagtulungan:

- [Dalawang-Hakbang na Pamamahagi ng Component at Online na Pag-import](./ship/pack.md): `webc dl`, `webc pub`, online na pag-import ng URL, at pag-compile ng hiwalay na mga salita
- [Pagbuo at Pag-deploy ng Static na Site](./ship/deploy.md): Tatlong mode—`page`, `s3`, at `app`—pagbuo ng index, at mga pre-commit check
- [Pakikipagtulungan gamit ang Artificial Intelligence at Skill Specification](./ship/skill.md): Awtomatikong pag-embed ng `webc.skill`, listahan ng mga specification, at closed-loop na pakikipagtulungan

## Istraktura ng Package at mga Direktoryo

- [@webc.site/3d](../../pkg/3d/): WGSL shader compressor, Rspack loader, at WebGPU validation tool; tingnan ang [dokumentasyon para sa 3D tools](../../pkg/3d/i18n/zh/README.md) para sa mga detalye
- [@webc.site/cli](../../pkg/cli/): Scaffolding, debugging, pagsasalin, dalawang-hakbang na pamamahagi, pag-download ng component, at command-line para sa pagbuo ng site; tingnan ang [dokumentasyon ng command-line](../../pkg/cli/i18n/zh/README.md) para sa mga detalye
- [@webc.site/compile](../../pkg/compile/): Compiler para sa `$i18n` syntax tree, dependency scanner, at validator para sa `.nt` language pack
- [@webc.site/pugc](../../pkg/pugc/): Isomorphic template compiler para sa Pug, na bumubuo ng HTML para sa server-side at incremental DOM module para sa browser-side
- [@webc.site/rsbuild](../../pkg/rsbuild/): [Rsbuild](https://rsbuild.dev/) plugin na nagsasama ng Stylus validation, bootstrap generator, at `$i18n` compilation conversion
- [@webc.site/site](../../pkg/site/): Static site at multilingual subpackage engine na batay sa Pug at Markdown; tingnan ang [site-building interface](../../pkg/site/i18n/zh/README.md) para sa mga detalye

Mga responsibilidad ng direktoryo:

- `ui/<pangalan ng module>/`: Lahat ng first-class na module na maaaring i-reference at i-download nang hiwalay. Nahahati ito sa mga purong JS tool (camelCase), pangunahing style (PascalCase, na may side-effect entry para sa style lamang), at interactive/layout/3D component (PascalCase, kasama ang `demo/` at `i18n/<wika>/`). Tingnan ang [Component Page](../../ui/) para sa kumpletong listahan.
- `site/`: Ang assembly layer para sa demo site, na gumagamit ng [site.nt](../../site/site.nt) at mga Pug template para buuin ang buong skeleton at interactive island ng site.

## Skill Specification para sa Artificial Intelligence

Ang shared specification repository na `webc.skill` ay naglalaman ng mga pinong tuntunin para sa mga programming agent. Ang pagpapatakbo ng `webc init my-site` o `bun i` sa isang downstream site (na nagti-trigger ng `webc hook install`) ay sabay-sabay na magko-clone o mag-a-update sa parent directory na `../webc` at `../skill`, at awtomatikong gagawa ng mga relative symbolic link. Ang kumpletong listahan ng specification at proseso ng kolaborasyon ay makikita sa [Kolaborasyon sa AI at mga Specification ng Skill](./ship/skill.md). Bago magsimula ang development, patakbuhin ang [`./misc/compList.js`](../../misc/compList.js) sa root directory ng WebC para tingnan ang mga umiiral nang component.

## Pagsusubok at Pagpapatunay

Patakbuhin ang `bun test` at `bun run check` sa root ng repository para masaklaw ang `$i18n` rewriting sa panahon ng compilation, paghihiwalay ng dependency boundary, runtime ng headless component, parser para sa Markdown/MathML, dalawang-hakbang na pamamahagi, at pagbuo ng static na site. Para sa mga detalye sa pagsasalin at pag-deploy, tingnan ang [Multilingual sa Panahon ng Compilation at Dokumentasyon](./guide/i18n.md), [Pagbuo at Pag-deploy ng Static na Site](./ship/deploy.md), at [Dokumentasyon ng Command-Line](../../pkg/cli/i18n/zh/README.md).
