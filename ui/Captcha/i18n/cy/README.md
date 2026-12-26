# Captcha Hedfan Nebwla

Edrychwch ar y llun dynamiig oren ar y cerdyn gwyn, llusgwch yr aerwr isod i amcanu ar y blwch sydd gyda'r un patrwm, a dalwch i saer. Os byddwch yn daro'r un blwch yn barhaus am 300 milieiliad, tynnir un graddfa. Pan rydwch yn gollwng, yn symud neu'n newid targed, bydd y rhan a arosodd o'r bar iechyd yn pwrw yn ôl. Ar ail daro, bydd y blwch yn dewis un o'r pedair blwch eraill yn ar hap i gyfnewid lleoliad. Dilymwch y mynn gloyw i ail-amcanu ar y patrwm gwreiddiol; tynnwch pedair graddfa i ddinistrio. 25 eiliad fesul gêm. Mae'r bar cyfrifnais yn troi o gwyrdd i melyn, ac yn troi yn goch gyda pwer yn y 5 eiliad olaf. Ar ôl dinistrio targed anghywir, methu gwrthbrawf neu oresgyn y terfyn amser, bydd y cerdyn gwyn yn dangos "Gwrthbrawf wedi methu". Pwyswch "Cliciwch yma am gem arall" i gymryd cais newydd.

- Ar sgrin cyffwrdd, gellir defnyddio ddwy deigryn yn un amser i amcanu a saer. Ar ddesg, llusgwch yr aerwr gyda llygoden, dalwch F neu botwm saer i saer.
- Os yw cymryd cais, dadcodi'r hanes neu arhosyn ar gyfer cyflwyno'n gwneud mwy na 8 eiliad, caiff y gweithred gyfredol ei chadw i'w gwybodaeth. Pwyswch "ailbrawf" i gymryd cais newydd. Ni chyllid gweithrediadau wedi'u cyflwyno yn awtomatig.
- Pan fydd y ffenestr yn golli ffocws, stopiwch sgmario a dynnu. Wrth aros am y ffenestr i'w actifadeiddio, dangoswch y botwm cychwyn; ar ôl ail-focysu, parhewch yn awtomatig. Mae'r cyfrifnais yn parhau; os yw'r terfyn amser wedi ei dilyn, byddwch yn aros ar y dudalen ailbrawf pan fyddwch yn dychwelyd i'r dudalen.
- Mae'r saeth oren yn pwyntio at y llun 2D SVG. Mae patrwm gronynnau 3D y blwch yn dechrau o ongl ar hap, yn troi cylch llawn o amgylch echel fertigol, yn ailadrodd. Mae'r gem yn cael ei ddelwedru drwy [Captcha3d](../Captcha3d); wrth newid iaith, gadewch y cais cyfredol, lleoliad amcanu a'r cynnydd ar waith.

## Integreiddio

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` yn dychwelyd `[id, hint, field]`. Mae rhif y cwestiwn yn 16 beit, mae'r legand yn SVG Blob, ac mae data'r gêm yn Uint8Array.
- `submit(id, commands, trace, signal)` yn dychwelyd `[PASS]` neu `[RETRY]`. Nid oes cais newydd yn cael ei gyflenwi gyda ateb methu. Mae gwallau rhwydwaith yn cael eu taflu'n uniongyrchol.
- Mae `commands` yn un beit bob 50 miliseg. Y trac yw `[math y mewnbwn, amser mewn milisegau, pwyntiau samplu]`, ac mae pob pwynt yn cynnwys y milisegau ers cyflwyno, y cyfesurynnau x ac y mewn perthynas â'r canfas, a marciwr toriad. Dim ond yn ystod gweithgaredd y cwestiwn hwn y cofnodir pwyntydd y dudalen gyfan, a chedwir hyd at 63 pwynt. Pan na dderbynnir digwyddiad symud, mae'r golofn pwyntiau yn wag.
- Galw `unmount()` i lanhau gwrandawyr, animeiddiadau, cyfeiriad y legand a cheisiadau heb eu cwblhau. Mae cau'r ffenestr bop yn dychwelyd false, a phan fydd yn llwyddo, mae'n dychwelyd true.

Mae'r demo lleol yn galw Wasm yn Worker, sy'n addas ar gyfer rhoi cynnig ar y gweithrediadau. Pan fo angen gwiriad ar y gweinydd, defnyddiwch [Captcha.api](../Captcha.api).
