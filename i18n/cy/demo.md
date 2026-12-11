# Canllaw ar gyfer ysgrifennu a chibio arddangosiadau

Mae pob cydran yn cynnwys rhagolwg hunan-gynhwysol annibynnol o dan `ui/<Comp>/demo/`, heb unrhyw gysylltiad blaenllaw ar y gwasanaeth cefndir ac yn addasol i amlieithoedd, gan hwyluso cibio annibynnol a chadarnhau awtomeiddiedig drwy'r porwr.

## 1. Safonau ysgrifennu arddangosiadau (`ui/<Comp>/demo/`)

- Mae'r ffeil mynediad `demo/_.js` yn allforio ffwythiant pur `(dom) => unmount`; wrth ddadgosod, defnyddiwch `$un([...], () => $rm(dom, wrap))` i lanhau'r gydran, tanysgrifiadau `i18n` a nodau DOM.
- Sgrifennir destun yr arddangosiad yn `demo/i18n/zh/_.nt` ac fe'i diweddylir ar y safle drwy `$i18n` (rhagorir rhwystro llinellau iaith naturiol wedi'u harddullio'n galed, ac ni chaniateir aildefnyddio `_.nt` corff y gydran y tu hwnt i'r ardal pan nad oes `demo/i18n/` ar gael).
- Ar gyfer cynllunio cynhwysyddion cyffredinol, rhagorir aildefnyddio [ui/_demo](../../ui/_demo/_.js) (e.e. `DemoRow`, `DemoCol`, `DemoMsg`); sgrifennir arddulliau penodol i arddangosiad y gydran yn `demo/_.styl`, rhagorir ychwanegu pellteroedd, cefndiroedd neu fframiau ar gyfer arddangos i ffeil `_.styl` y gydran ei hun.
- Rhagorir ysgrifennu `@import '../_.styl'` neu `@import` rhwng cydrannau yn `demo/_.styl`; dylid mewnforio'r gydran dan arddangos a'i chydrannau dibynnol drwy `import` JS.
- Defnyddiwch ddata ffug i ddangos y prif gyflyrau a rhyngweithiadau nodweddiadol, gan osgoi elfennau ailadroddus:
  - Peidiwch â hailadrodd enwau cydrannau, cyflwyniadau hir, na botymau newid iaith 「Tsieineeg / Saesneg」 yn y demo
  - Mae bar top y safle arddangos eisoes wedi integreiddio [I18n](../../ui/I18n/); wrth bibio un gydran drwy `bun dev <Comp>`, mae [dev.js](../../pkg/cli/src/cmd/dev.js) yn hongian newidydd iaith cyffredinol yn y gornel dde uchaf yn awtomatig
  - Sbardiennir cydrannau ffenestri modwl (e.e. [Box](../../ui/Box/)) trwy glicio botwm; peidiwch â'u hagor yn awtomatig wrth eu hongian, gan orchuddio'r dudalen gyfan

## 2. Comiadau cibio lleol

- Cychwyn rhagolwg safle arddangos y llyfrgell gyfan (wrth ychwanegu neu newid cydrannau `ui/` ac eitemau, ail-lunir y mynegai ac adnewyddir yn boeth yn awtomatig):

```sh
bun dev
```

- Cychwyn rhagolwg arwahanol un gydran (cynhaliir HMR ac adnewyddu eitemau'n boeth):

```sh
bun dev Copy
```

- Defnyddiwch `http://127.0.0.1:3000` i gynrysgu'r porwr (defnyddiwch `127.0.0.1` yn hytrach na `localhost`).

## 3. Rhestr wirio ar gyfer cadarnhau ar y porwr

- Gwiriwch nad oes gwallau 4xx/5xx nac eithriadau sgript yn y console na'r gofyniadau rhwydwaith.
- Nid oes unrhyw ddifrod troli llorweddol na yn y fersiwn bwrdd gwaith (`1280x800`) na yn y fersiwn symudol (`390x844`).
- Wrth newid rhwng ieithoedd gwahanol (e.e. Tsieinëeg / Saesneg / Japaneg / Arabeg RTL), mae teitl y demo, y botymau a'r testun cyflwr yn diweddaru ar y pryd.
- Mae tabiau, dewisiadau gwlith, agor pob-blân a chau trwy Esc/gorchwêl, adborth copïo, hidlo chwiliad a llywio bysellfwrdd i gyd yn gweithredu'n gywir.
- Mae rhestrau cardiau, fframiau mewnbwn, fframiau cod a botymau eiconau â ffiniau wedi'u cyfartal, heb unrhyw destun wedi'i wasgu i linellau newydd.
