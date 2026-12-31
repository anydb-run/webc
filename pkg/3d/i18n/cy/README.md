# @webc.site/3d

Pwysiadur WGSL, llwythwr Rspack, ac offeryn llinell gorchymyn ar gyfer prawf-radd dilysu WebGPU, wedi'u cyfeirio at asynau WebC 3D. Dim dibyniadau amser rhedeg; nid oes angen daddalco gan y porwr.

Mae rhagolwg y gydran a chynllunio'r safle yn rhannu'r un rhesymeg cywasgu shader. Cynhyrchir porth y rhagolwg yn y cof heb ysgrifennu sgript dros dro. Defnyddir y cywasgydd drwy allforio rhagosodedig `import pack from '@webc.site/3d'` yn y sgript.

## Gosiad a chywasgu awtomatig

Gosod fel dibyniad datblygu detholus:

```sh
bun i -D @webc.site/3d
```

Ar ôl i'r prosiect osod `@webc.site/3d`, bydd `@webc.site/rsbuild` yn defnyddio `@webc.site/3d/loader.js` yn awtomatig i gywasgu pob ffeil `*.wgsl.js` wrth adeiladu cynhyrchu; nid yw unrhyw wefan nad yw wedi gosod y pac yn cael effaith arni o gwbl.

## Llinell gorchymyn

- `webc-3d mesh <cyfeiriadur assetau...>`: Gwiriwch yr arllwydd a gynhyrchwyd, ffiniau'r segmentau a chydgynhaleddiant Safari, heb angen agor porwr
- `webc-3d pack <shader.wgsl.js> [-o <out>]`: cywasgu'r sgleidiwr ac allbwn maint raw / gzip / Brotli a chymhareb cywasgu
- `webc-3d check <shader.wgsl.js...>`: ddefnyddio `--browser chrome|webkit|safari|both|all` i ddewis porwr (rhagosodiad: `chrome`; mae `both` yn golygu `chrome` heb ffinestr a `webkit` tu allan i'r sgrin), cyrchu'r fformat wedi'i ehangu a'r fformat gwasgedig ar yr un pryd, ac allu gyda chyflwr an-nol os oes gwall neu rhybudd
- `webc-3d bench <assetDir> [--browser chrome|webkit|safari] [--dpr 2,3] [--frames 30] [--dev] [-o <json>]`: darllen `bench.js` o fewn y directory asedau, mesur maint y shader, amser dechrau, amser CPU ac amser WebGPU
- `webc-3d shot <assetDir> [--browser chrome|webkit|safari] [-o <dir>] [--diff <baseDir>] [--dpr 2] [--dev]`: allforio screenshotiau pob cam yn unol â `bench.js`; pan nodir `--diff`, cynhyrchu ystadegau gwall picsel
- `webc-3d preview <assetDir> [-p 3200]`: yn cychwyn gwasanaeth rhagolwg byw gydag osgiliad cefndir golau/dŵl a dangos cyfradd fframiau
- `webc-3d audit <target>`: gwirio directory adeiladu neu gyfeiriad gefn; defnyddir `chrome` heb ffinestr ar gyfer (yn rhagosodol); gellir defnyddio `--browser webkit` i redeg WebKit tu allan i'r sgrin ar macOS, a `--browser both` i redeg y ddwy einjin heb ffinestr; defnyddio `--paths` i nodio tudalennau, `--viewports` i nodio ffinestri golwg, a `--wait` i nodi millieiliadau o aros ar ôl i fod yn barod; bydd tudalen flaenol sydd â phenawd stereo wedi'i amgylchynu yn gwirio cyferbyniad llythrennau ar ôl gorffen y llinellu (nid yw modd cyfeiriad gefn yn gallu dal camgyrriadau cyfnod llwytho cynnar)
- `webc-3d verify ui/Captcha3d -o /tmp/captcha-check` cadarnha'r cydran yn uniongyrchol, gan drawsio adeiladu'r safle ac erfyliad tudalennau. I weld yr animeiddiad ar wahân, gallwch reoli `webc-3d preview ui/Captcha3d`, ac yna cliciwch y sgrin i ailddarllen. Gall `bench.js` y cydran bennu uchder drwy `cssHeight`, a chynhyrchu sampl bythedd trwy `fixture()` yn Bun; derbyn `poseMake(data)` y porwr y sampl honno.
- `webc-3d verify <directory adeiladu> <directory asedau...> -o <directory allforio>`: cyn cyflwyno, gwirio mesh, shader, prawf safonol, fframau allweddol a thudalen wir; aildefnyddir porwr unig heb ffinestr neu ffenestr awtomeiddio Safari yn yr un olwyn ac ychwastrwyir ar ddiwedd, gwall, neu ar dderbyn signal interu; defnyddir `both` heb ffinestr (`chrome` + `webkit` tu allan i'r sgrin) ar gyfer; dim ond pan nodir `--browser safari` neu `all` yn amlwg y caiff ffenestr wir o Safari eu hacio; cefnogir `WEBC_SAFARI_DRIVER=mcp` i alw gyrrwr MCP systemig a `WEBC_SAFARI_DRIVER=tp` i ddilysu rhagddangos technegol yn unig; dychwelyd cyflwr an-nol ar fethiant
- Mae cod ffynhonnell y gyrrwr `webkit` tu allan i'r sgrin wedi'i leoli yn `native/webkit/`; ar y gweithrediad cyntaf defnyddir `zig cc` yn awtomatig (gyda `/usr/bin/clang` fel cwblyd) i gyrchu a chachedig mewn `.cache/webkit-runner`
- Pan na chaiff awtomateiddio Safari awdurdod, mae'r offeryn ond yn ceisio awdurdodiad heb rhyngweithio; os oes awdurdodion coll neu os gofynnir am fewnosod paswedd, rhoddir gwall yn uniongyrchol

## Cyfyngiadau sgleidiwr

- Defnyddiwch identfyddion Saesneg, cysonion pwynt glith degol a chomenteau llinell yn unig; bydd comenteau bloc yn achos i'r cywasgu methu
- Cadw enwau mewnbwn (`vertex`, `fragment`, `flatVertex`, `flatFragment`, `compute`), enwau priodweddau a chydrannau fectorau
- Ar ôl newid rheolau cywasgu, defnyddiwch `webc-3d check` a `webc-3d shot --diff` i ddilysu cyfaddawedd cyfuno a chyfaddawedd delweddu
