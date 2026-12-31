# Canllaw ar gyfer Ysgrifennu a Thrio Arddangosiadau

Mae pob cydran yn cynnwys rhagolwg annibynnol o dan `ui/<Comp>/demo/`, heb unrhyw gysylltiad blaenllaw ar y gwasanaeth cefndir a wedi'i addasu i amlieithoedd, gan hwyluso tria annibynnol a chadarnhau awtomeiddiedig ar y porwr.

## 1. Safonau Arddangosiad (`ui/<Comp>/demo/`)

- Mae'r ffeil fynedfa `demo/_.js` yn allforio ffwythiant pur `(dom) => unmount`; wrth ddadhosod, defnyddiwch `$unRoot(wrap, [...])` i lanhau'r gydran, tanysgrifiadau `i18n` a nodau DOM.
- Sgrifennir testun yr arddangosiad yn `demo/i18n/zh/_.nt` ac fe'i ddiweddir ar y safle drwy `$i18n` (rhagorir rhwystro llinellau iaith naturiol wedi'u codi'n galed; hefyd, ni chaniateir aildefnyddio ffeil `_.nt` corff y gydran pan nad oes `demo/i18n/` ar gael).
- Ar gyfer cynllun cynhwysyddion cyffredinol, rhagoriaethwch aildefnyddio [ui/_demo](../../../ui/_demo/_.js) (fel `DemoRow`, `DemoCol` a `DemoMsg`); ysgrifennir arddulliau penodol i arddangosiad y gydran yn `demo/_.styl` (rhagorir ychwanegu pellteroedd arddangos, cefndiroedd neu fframiau i ffeil `_.styl` y gydran ei hun).
- Rhagorir defnyddio `@import '../_.styl'` neu `@import` rhwng cydrannau yn `demo/_.styl`; dylid mewnforio'r gydran a ddangosir a'i chydrannau dibynnol drwy `import` JS.
- Defnyddiwch ddata simwladu i ddangos y prif gyflyrau a rhyngweithiadau nodweddiadol, gan osgoi elfennau ailadroddus:
  - Peidiwch ag ailadrodd enw'r gydran, paragraffau hir o gyflwyniad neu fotymau newid iaith 「中文 / English」 yn yr arddangosiad
  - Mae'r bar uchaf y safle arddangos eisoes wedi integreiddio [I18n](../../../ui/I18n/); wrth drio un gydran drwy `bun dev <Comp>`, mae [dev.js](../../../pkg/cli/src/cmd/dev.js) yn hongian newidydd iaith cyffredinol yn y gornel dde uchaf yn awtomatig
  - Dylai cydrannau ffenestri modwl (fel [Box](../../../ui/Box/)) gael eu sbarduno gan glicio botwm; peidiwch â'u hagor yn awtomatig wrth eu hongian, gan orchuddio'r dudalen gyfan

## 2. Comiadau Tria Lleol

- Cychwyn rhagolwg y safle arddangos cyfan (pan ychwanegir neu newir cydrannau neu eitemau yn `ui/`, ail-lunir y mynegai ac adnewyddir yn boeth yn awtomatig):

```sh
bun dev
```

- Cychwyn rhagolwg arwahanol ar gyfer un gydran (cynhaliir HMR ac adnewyddu eitemau yn boeth):

```sh
bun dev Copy
```

- Ar y porwr, defnyddiwch `http://127.0.0.1:3000` (defnyddiwch `127.0.0.1` yn hytrach na `localhost`).

## 3. Rhestr Wirio Cadarnhau ar y Porwr

- Gwiriwch nad oes gwallau 4xx/5xx nac eithriadau sgript yn y console na mewn ceisiadau rhwydwaith.
- Ni ddylai fod yna srolbâr llorweddol na gorgyffwrdd naill ai ar ddeisciau (`1280x800`) neu ar ddyfeisiau symudol (`390x844`).
- Wrth newid rhwng ieithoedd gwahanol (fel Tsieineaeg / Saesneg / Japaneg / Arabeg RTL), dylai teitlau'r arddangosiad, botymau a thestunau cyflwr ddiweddaru ar y safle ar yr un pryd.
- Dylai tabiau, rhestrau gollwng, agoriad ffenestri, cau drwy Esc/nebwl, adborth copïo, hidlo chwiliad a llywio bysellfwrdd gydweithio'n iawn.
- Dylai ymylon rhestrau cardiau, ffeiliau mewnbwn, fframiau cod a photymau eiconau fod yn aliniad, heb destun gwasgedig na throi llinell.
