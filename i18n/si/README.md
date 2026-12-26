# webc

ඉතා සුළු, ෆ්‍රේම්වර්ක් රහිත ශ්‍රිතානුකෘමිත Web කොම්පෝනට් පද්ධතියක් සහ build toolchain එකක්.

සෑම කොම්පෝනට් එකක්ම වෙන් වෙන් ඩිරෙක්ටරියක source code, styles, බහු භාෂා entries සහ preview entry points ලෙස තබා ඇත; build අදියරේදී zero npm dependency, download කර modify කළ හෝ online URL `import` කළ හැකි native ESM artifacts output කිරීම සපුරාලයි.

[oxc-parser](https://www.npmjs.com/package/oxc-parser) මත පදනම්ව, සංගණක කාලයේදී `$i18n` ඇමැතිමැවුම් නැවත ලියයි, වර්ධනයේදී යතුරු නාමයෙන් වචන ලබා ගනී, විමෝඡනයේදී දළ තන්ත්‍ර සංඛ්‍යාවෙන් වචන ලබා ගනී, භාෂාව මාරු කිරීමේදී පිටුව නැවත පූරණය කිරීමකින් තොරව පරිශීලක අතුරුමුහුණතේ අකුරු ස්ථානාන්තරයෙන් අප්ඩේට් කරයි.

Development phase දී component-පද්ධතියෙන් entry points on-demand load කර hot update සපුරායි; standalone publish packages සහ component demos component-පද්ධතියෙන් on-demand lazy load කරයි; whole site body content language-පද්ධතියෙන් content hash files ලෙස merge කෙරේ, object storage ට upload කිරීම හෝ local directory එකකට write කිරීම optional වේ.

## Development Guide

- [Component Development Process](./dev.md): Four-layer reusable architecture, scaffolding creation, logic writing සහ acceptance process
- [Styling & Seamless Design Specification](./styl.md): `Lg`/`Bg`/`Btn` base system, class name conflict prevention සහ liquid glass specification
- [Demo ලේඛනය හා debug මාර්ගෝපදේශය](./demo.md): zero-backend preview, on-demand බහු භාෂා, hot update සහ browser acceptance checklist
- [Compile-time බහු භාෂා හා documentation specification](./i18n.md): entry format, `$i18n` macro, dynamic data source reactive refresh සහ translation

## ඉනස්ටෝලය

command line tool එක global install කිරීම ([Bun](https://bun.sh/) මුලින්ම install කළ යුතුය):

```sh
bun i -g @webc.site/cli
```

මෙම repository source code දී develop කරන විට, dependencies install කළ පසු scripts මඟින් වේගයෙන් run කළ හැක:

```sh
bun i
bun dev
bun test
```

## භාවිතය

components සාදන්න, demo site preview ආරම්භ කරන්න, two-step build මඟින් independent component packages build කර consumer project එකට download කරන්න:

```sh
# නව component scaffold එකක් සාදන්න
webc new Alert

# සියලු components demo site preview ආරම්භ කරන්න (browser හරහා http://127.0.0.1:3000 පිවිසෙන්න)
webc dev

# සංචිත component isolated debugging ආරම්භ කරන්න (browser හරහා http://127.0.0.1:3000 පිවිසෙන්න)
webc dev Copy

# independent static demo site build කර local preview කරන්න (HTML + Islands + demo lazy-loaded language packs සමඟ)
webc site --preview

# පියවර 1: readable, zero npm dependency download කළ හැකි components dist/dl වෙත build කරන්න
webc dl

# පියවර 2: dist/dl වෙතින් online URL reference සහ npm publishing සඳහා dual-layer packages dist/pub වෙත build කරන්න
webc pub

# CDN හෝ දේශීය අංකූරණයකින්, npm නොභාවිතයෙන් ගුණක සහ ඒවායේ අවශ්‍යතා ext/webc වෙත බාගන්න (package.json වෙනස් නොකර)
webc add Copy Toast
```

සෘජුවම බ්‍රවුසරය හෝ ශ්‍රේෂ්ඨාංග කේතය තුළ දෙවන පියවරේ නිර්මාණ ඵලය ඔන්ලයින් URL මඟින් ආයාත කළ හැකිය (පිරිසිදු ශෛලීය සංරචක අතුරු ආචරණ සඳහා පමණක් ආයාත කරයි):

```js
import Copy from 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Copy.js'
import 'https://cdn.jsdmirror.com/npm/@webc.site/ui@0.1.0/Load.js'
```

## package ව්‍යුහය

- [@webc.site/3d](../../pkg/3d/)：WGSL ශේඩර් සම්පීඩකය, Rspack භාරකය සහ WebGPU පරීක්ෂා පරමාදාන මෙවලම්, විස්තර සඳහා [ත්‍රිමාත්‍රික මෙවලම් ලිපිය](../../pkg/3d/i18n/zh/README.md) බලන්න
- [@webc.site/cli](../../pkg/cli/): command line tool, scaffold, debugging, translation, two-step build, zero npm download සහ static site packaging workflow integrate කරයි
- [@webc.site/compile](../../pkg/compile/): `$i18n` abstract syntax tree compiler, import dependency scanner සහ `.nt` language pack compile validator
- [@webc.site/pugc](../../pkg/pugc/)：Pug ටෙම්ප්ලේට් සංකේතන යන්ත්‍රය, සේවාදායක පැත්තේ HTML රෙන්ඩරින් ශ්‍රිත සහ බ්‍රවුසර පැත්තේ වර්ධිත DOM මොඩියුල් ජනනය කරයි
- [@webc.site/rsbuild](../../pkg/rsbuild/): Stylus validation, public bootstrap generator සහ `$i18n` compile transformation integrate කරන [Rsbuild](https://rsbuild.dev/) plugin
- [@webc.site/site](../../pkg/site/): Pug සහ Markdown මත පදනම් වූ ස්ථාවර වෙබ් අඩවි සහ ප්‍රදර්ශන සබැඳි කිරීමේ ඉන්ජින, විස්තර [වෙබ් අඩවි නිර්මාණ අන්තර්මුඛය](../../pkg/site/i18n/zh/README.md) බලන්න

## component directory

- `ui/<module name>/`: සියලු independent reference සහ download කළ හැකි first-class modules [ui/](../../ui/) යටතේ uniformly flat:
  - ශුද්ධ JS උරමා (කුඩා ඛද්‍ය-කම්බල් නාමකරණය, උදා [dom](../../ui/dom/), [key](../../ui/key/), [lazyMount](../../ui/lazyMount/), [link](../../ui/link/), [router](../../ui/router/), [rx](../../ui/rx/), [scrollHide](../../ui/scrollHide/), [scrollSpy](../../ui/scrollSpy/), [store](../../ui/store/) ආදිය): මූලිකව `_.js` සහ `i18n/<භාෂාව>/README.md` පමණක් අඩංගුය (අතුරුමුහුණත සහිත පරීක්ෂණ අවශ්‍ය මොඩියුල `dom` වැනි `demo/` ද අතුරු කළ හැක), `_.styl` නැත
  - මූලික ශෛලීය සංරචක (`style` පන්තිය, පැස්කල් කේස් නම්කරණය): `_.styl` සහ කිසිදු JS අපනයනයක් නොමැති අතුරු ආචරණ ප්‍රවේශය `_.js` (තම ශෛලීන් සහ රඳා පවතින මූලික ශෛලීන් ආයාත කරයි) පමණක් අඩංගු වේ, `import 'https://.../Load.js'` ආකාරයෙන් සෘජුවම යොදාගත හැක
  - අන්තර්ක්‍රියා සහ වින්‍යාස සංරචක (`ui` පන්තිය, පැස්කල් කේස් නම්කරණය): `_.js`, `_.styl`, `i18n/<භාෂාව>/README.md` සහ `demo/` අඩංගු වන අතර, පිරිසිදු ශ්‍රිත මවුන්ට් අතුරුමුහුණත් අපනයනය කරයි
  - `i18n/<language>/_.nt`: single-layer flat key-value entries, [bfmt](https://www.npmjs.com/package/@i18n.site/bfmt) template interpolation සපුරයි
  - `demo/`: independent preview entry සහ demo-specific `demo/i18n/<language>/_.nt` entries, `dl`/`pub` component packages සහ main site language packs build කරන විට automatically isolate වේ, homepage එකට package නොවේ
- `site/`: component demo site assembly layer, [site/](../../site/) බලන්න, [site.nt](../../site/site.nt) සහ Pug templates මත පදනම්ව full site skeleton සහ interactive islands assemble කරයි

## built-in components

### මූලික styles

- [Badge](../../ui/Badge/): දුබල භාෂ්ම පදක label
- [Bg](../../ui/Bg/): සීලක මෘදු-ආලෝක අකැඩීමක් රහිත canvas පසුබිම
- [Btn](../../ui/Btn/): දුබල භාෂ්ම එකඟ button පද්ධතිය
- [DocGrid](../../ui/DocGrid/)：ද්වි-ස්තම්භ සහ ත්‍රි-ස්තම්භ ලේඛන ජාල සැකසුම් ශෛලීන්
- [Hero](../../ui/Hero/)：ස්වයංක්‍රීය මුල් පිටුව පළමු තිරය වින්යාසයේ ආකෘතිය
- [Lg](../../ui/Lg/): liquid glass මූලික material සහ design tokens
- [Load](../../ui/Load/): පිරිසිදු CSS වළල්ල ආකාරයේ ප්‍රගති චලන සහ ස්ථානග්‍රාහක පාත්‍රය

### interactive components

- [Bar](../../ui/Bar/) ප්‍රමාදව පෙන්වන ඉහළ භාගාකාරී ප්‍රගති තීරුව
- [Back](../../ui/Back/): වටාකාර සුදු භාෂ්ම ආපසු button
- [Box](../../ui/Box/): modal popup (overlay, close button සහ Esc close සපුරයි)
- [BoxMd](../../ui/BoxMd/) ජනලේවයක සංචාරිණි භාෂා Markdown ලේඛන පෙන්වයි
- [Auth](../../ui/Auth/) බහු-ඖයුදීපා සැසි කළමනාකරණය කරයි, අවශ්‍යතාවය අනුව ඊමේල්, දුරකථන, තෘතීය-පාර්ශව පිවිසුම්, ලියාපදිංචිය සහ මුද්‍රක වෙනස් කිරීම සම්බන්ධ කරයි
- [Captcha](../../ui/Captcha/) ප්‍රතිලාභයක් මගින් ඔබා-තෝරා CAPTCHA සම්බන්ධ කරයි; අතුරුපැයුම්, පොප්-අප් සහ ඔෆ්ලයින් ප්‍රදර්ශනය සහාය දක්වයි
- [Captcha.api](../../ui/Captcha.api/) ද්විමාර්ගික HTTP මගින් CAPTCHA සම්බන්ධ කරයි, එක්කරන Bun සර්වර-පැත්තේ උදාහරණයක්
- [Card](../../ui/Card/): seamless frosted glass card සහ list
- [CmdTab](../../ui/CmdTab/)：කමාන්ඩ් රැවියාව සහ ස්ථාපන මූලාශ්‍ර ටැබ් මාරුව කන්ටේනරය
- [Copy](../../ui/Copy/)：එක් ක්ලික් පිටපත් ආයන බොත්තම් සංරචකය (බබල් ඉඟිය සහ ස්වයංක්‍රීය ප්‍රතිස්ථාපනය සහිත)
- [Http404](../../ui/Http404/) අතුරුමුහුණත සහිත 404 පිටුවක් සහ ප්‍රතිපිඩන සබැඳියක් සපුරා ඇත
- [I18n](../../ui/I18n/)：බහුභාෂා මාරුව බොත්තම සහ ව්‍යුහාත්මක ස්ක්‍රෝල් තෝරාගැනීමේ පොප්-අප්
- [Input](../../ui/Input/)：තෙරපෙන ටැග් ද්‍රව වීදුරු ඉන්පුට් කොටුව (RTL සහ දෝෂ තත්ත්ව සඳහා සහාය)
- [InputCode](../../ui/InputCode/) සත්‍යාපන කේතයක් යවන අතර ඖයුදීපා අනුව නැවත යවන පිටුපස ගණනය කළමනාකරණය කරයි
- [InputPassword](../../ui/InputPassword/) පෙන්වීම සහ සඟවීම අතර මාරු කළ හැකි මුද්‍රක ඉදිරිපත් කිරීමේ සැඳෑම
- [Menu](../../ui/Menu/)：ෆ්‍රොස්ට්ඩ් ග්ලාස් පැති ස්තම්භ නැවිගේෂන් මෙනුව
- [Nav](../../ui/Nav/)：පාරදෘශ්‍ය පාවෙන ඉහළට වලංගු නැවිගේෂන් පටිය
- [NavMenu](../../ui/NavMenu/)：ප්‍රතිචාරශීලී ඉහළ නැවිගේෂන් පටිය සහ ජංගම ද්‍රෝණි මෙනුව
- [LinkMenu](../../ui/LinkMenu/) ශීර්ෂක තීරුවේ බාහිර සබඳුනා මෙනුව, ප්‍රතිපාදන ආරම්භක සහ තනි සබඳුනා කෙරෙහි කෙලින්ම ප්‍රවේශය සහාය වේ
- [Pop](../../ui/Pop/)：ලාභුක්ති ග්ලාස්-ස්ටයිල් පාවෙන බබල් ඉඟි සංරචකය
- [Scroll](../../ui/Scroll/)：ලාභුක්ති ව්‍යුහාත්මක අධිවින්‍යාසිත ස්ක්‍රෝල් පටි කන්ටේනරය
- [Search](../../ui/Search/)：සමස්ත කමාන්ඩ් පැනල සෙවුම් සංරචකය (භාෂා මාරුව සහිතව පිටුව නැවත උපුටා නොගෙන යාවත්කාලීන කිරීමට සහාය)
- [DropMenu](../../ui/DropMenu/) ත්‍රිකෝණ බොත්තමෙන් ක්‍රියාමාර්ග පුළුල් කරයි, වීදුරු නැවුම් කිරීම සහ කැරකුම් ඛද්‍යා භාර දර්ශනය
- [DropChoice](../../ui/DropChoice/) වම් පසු තිරස් චිත්‍රකයෙන් දැනට වර්තමාන තේරීම පෙන්වන තනි තේරීමේ බාධා මෙනුව
- [DropGrid](../../ui/DropGrid/) ත්‍රිකෝණ බොත්තමෙන් ඕනූ පෙළි ඉතරණ දර්ශනය
- [DropBar](../../ui/DropBar/) පේළි පළල අනුව සුදුස්නන තරුණ ඉතරණ සංකේත බොත්තම් මෙනුවට එක් කරයි
- [Select](../../ui/Select/)：ද්‍රව වීදුරු ඩ්‍රොප්-ඩවුන් තෝරාගැනීම (ද්‍රව්‍යාදම් විකල්ප යාවත්කාලීන කිරීමට සහාය)
- [Side](../../ui/Side/)：වම හෝ දකුණට ස්ලයිඩ් වන ෆ්‍රොස්ට්ඩ් ග්ලාස් ද්‍රෝණි පැනලය
- [Tab](../../ui/Tab/)：ටැබ් මාරුව සංරචකය (නිර්වානවිත ඇතුළත් කෝණ, ටැබ් යාවත්කාලීන කිරීම සහ ස්ථිරීකරණයට සහාය)
- [TagFilter](../../ui/TagFilter/) ටැග් අනුව කාල රේඛා කාඩ්පත් තේරීම් කරයි
- [Timeline](../../ui/Timeline/)：වර්ෂ අනුව කාණ්ඩගත බ්ලොග් කාලරේඛා පැති ස්තම්භය සහ ජංගම ද්‍රෝණි මෙනුව
- [Toast](../../ui/Toast/)：එකිනෙක මත තැන්පත් ලාභුක්ති පණිවිඩ පටි (සාමාන්‍ය සහ දෝෂ තත්ත්ව දෙකටම සහාය)
- [Toc](../../ui/Toc/)：ප්‍රධාන අන්තර්ගතය සමඟ ස්ක්‍රෝල් වන විට අභින්න වන පාවෙන වගුව පැනලය

### අන්තර්ගත සැකසුම

- [Code](../../ui/Code/)：විවර කේත ප්‍රදර්ශන කන්ටේනරය සහ එක් ක්ලික් පිටපත්
- [H1](../../ui/H1/)：මධ්‍යයේ තැබූ ලෝහ ග්‍රේඩියන්ට් මාතෘකා ශීර්ෂය
- [Md](../../ui/Md/)：ලාභුක්ති සහ ආරක්ෂිත Markdown රැන්ඩරින් සංරචකය (හයිඩ්‍රේට් කළ කේඩ් බ්ලොක් පිටපත් බොත්තම් සහිත)
- [O](../../ui/O/)：නිල් වටකුරු වළලු කොටස් උප-ශීර්ෂකය

### ත්‍රිමාත්‍රික ඓතාන

- [Logo3d](../../ui/Logo3d/)：නිල වෙබ් අඩවියේ මුල් පිටුවේ ත්‍රිමාත්‍රික ලාභ්‍යාංශය, ඇතුළත් වීමේ කැපී, hover කිරීමේ ආපසු ගැස්ම සහ ක්ලික් මගින් නැවත චලනය කිරීම සපුරාලයි
- [Stage3d](../../ui/Stage3d/)：ත්‍රිමාත්‍රික රූප අභ්‍යන්තරය සහ ස්ථිතික පිටුපස රූපය අතර මාරු වීමේ ඛණ්ඩය
- [Text3d](../../ui/Text3d/)：බහු-භාෂා ත්‍රිමාත්‍රික අකුරු ඉදිරිපෙළීම
- [TextReveal](../../ui/TextReveal/)：අකුරු අකුරට සහ වචන වචනයට පෙනී සිටීමේ ආචරණය
- [Word3d](../../ui/Word3d/)：සලකුණු සමඟ සමමුහුර්ත ත්‍රිමාත්‍රික අකුරු ලාභ්‍යාංශය

### ශුද්ධ JS මෙවලම්

- [$i18n](../../ui/$i18n/) භාෂා පැකේජ පූරණය කරයි, භාෂාව මාරු කරයි, සහ පද පෙළඹුම් දායක කරයි, විස්තර [බහු-භාෂා රන්දි](../../ui/$i18n/i18n/zh/README.md) බලන්න.

- [dom](../../ui/dom/) ගැටම්, සිදුවීම් සහ විසන්ධන ශ්‍රැති නැවත භාවිතා කරයි
- [ease](../../ui/ease/)：ආචරණ ප්‍රගතිය, අන්තර් ගණනය සහ මෘදු කිරීමේ ශ්‍රිත
- [key](../../ui/key/)：කීබෝඩ් ඉන්පුට් තත්ත්ව හඳුනාගැනීම සහ ප්‍රවේශගතත්වය ට්‍රිගර්
- [lazyMount](../../ui/lazyMount/)：ක්‍රොස්-ඕවර් විව්පොයින්ට් මඟින් අධික වියදම් සහිත ප්‍රදර්ශන හෝ මොඩියුල් මන්දගාමීව මවුන්ට් කිරීම
- [link](../../ui/link/)：එකම මූලාශ්‍රයේ සබැඳි අහාරණය සහ බාහිර සබැඳි සඳහා `_blank` ලේබල්
- [markdown](../../ui/markdown/)：රෙගුලර් එක්ස්ප්‍රෙෂන් රහිත ස්ටේට් මැෂින් Markdown විශ්ලේෂකය සහ ආරක්ෂිත පෙරහන
- [math](../../ui/math/)：අවශ්‍යතාව අනුව උපුටාගන්නා රෙගුලර් එක්ස්ප්‍රෙෂන් රහිත TeX සිට MathML වෙත පරිවර්තකය
- [net](../../ui/net/): වෙබ් අඩවි API පෙර අගය, ප්‍රවාහ ශ්‍රැති සහ HTTP දෝෂ ප්‍රතිචාර සැකසීම
- [outTap](../../ui/outTap/)：ද්‍රව්‍යයකට වෙන්වූ ක්ලික් අනුබලනය
- [router](../../ui/router/) පාරිභෝගික මාර්ගය, පිටුව පූරණය සහ දෘෂ්‍ය මාරුව කළමනාකරණය කරයි
- [rx](../../ui/rx/)：අතිසරල ප්‍රතිචාරශීලී අගය කන්ටේනරය සහ ව්‍යුත්පන්න සබ්ස්ක්‍රිප්ෂන්
- [scrollHide](../../ui/scrollHide/)：පහළට ස්ක්‍රෝල් කළ විට සඟවා, ඉහළට ස්ක්‍රෝල් කළ විට පෙන්වීම
- [scrollSpy](../../ui/scrollSpy/)：ලේඛන මාතෘකා ස්ථාන ස්ක්‍රෝල් අනුබලනය
- [store](../../ui/store/)：ස්ථානීය ස්ථිරීකරණ key-value කියවීම සහ ලිවීම
- [textFit](../../ui/textFit/)：තිරයෙන් පිටත රූප අභ්‍යන්තරයේ මැනීම සහ සජීවී සැලසුම් කිරීම මගින් අකුරු ආකාරය ස්වයංක්‍රීය වීම
- [textSegment](../../ui/textSegment/)：වචන සහ අකුරු ඒකක අනුව පාඨය බෙදීම
- [wgpu](../../ui/wgpu/)：ලාහී WebGPU ප්‍රායෝගික ආවරණ මූලිකකරණ සහ සමීක්ෂිත ශේඩර් කුඩා කොටස්

## පරීක්ෂණ සහ සත්‍යාපනය

රිපොසිටරි මුල පෙළේ `bun test` ක්‍රියාත්මක කළ විට පහත සියල්ල ආවරණය කරන පරීක්ෂණ සම්පූර්ණ කට්ටලය ක්‍රියාත්මක වේ:

- `$i18n` පරිවර්තන කාලීන ප්‍රතිලිඛනය, රඳාපැවැත්මේ ස්කෑන්, `demo/` පද සීමා වෙන්කිරීම සහ `.nt` සත්‍යාපනය
- හෙඩ්ලෙස් සංරචක ක්‍රියාකාරී කාලය, රෙගුලර් එක්ස්ප්‍රෙෂන් රහිත Markdown/MathML විශ්ලේෂක සහ බහුභාෂා සජීවී මාරුව
- දෙ-පියවර ව්‍යාප්ති ගොඩනැගීම (`dl` -> `pub` -> `add`), CLI ක්‍රියාවලිය සහ ස්වාධීන ස්ථිතික ප්‍රදර්ශන වෙබ් අඩවි ගොඩනැගීම

## පරිවර්තන සැකසුම

`webc tran` ක්‍රියාත්මක කළ විට හෝ ගොඩනැගීමේ කමාන්ඩයට `--tran` සපයාගත් විට, [@i18n.site/sdk](https://www.npmjs.com/package/@i18n.site/sdk) මඟින් `.nt` පද සහ ලේඛන පරිවර්තනය කෙරේ.

රිපොසිටරි මුල පෙළේ [i18n.nt](../../i18n.nt) උදාහරණය:

```nt
-
  dir: ./**/i18n
  from: zh
-
  dir: site/doc
  from: zh
```

- `dir`：ස්කෑන් කිරීමට නියමිත පරිවර්තන නිෂ්පාදන පෙළ වයිල්ඩ්කාඩ්
- `from`：මූල භාෂා කේතය
- `to`：ලක්ෂ්‍ය භාෂා කේත ලැයිස්තුව; නොසඳහන් නම් මෙවලමේ ඇතුළත් සියලුම ලක්ෂ්‍ය භාෂාවලට පරිවර්තනය කෙරේ

ඕනෑම උප-පැකේජ අතුරුමුහුණත් විස්තර සහ කමාන්ඩ්-ලයින් සම්පූර්ණ පරාමිති ලැයිස්තුව සඳහා [CLI ලේඛනය](../../pkg/cli/i18n/zh/README.md) බලන්න.
