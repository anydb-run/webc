# Test seleriog aml-iegithol

Llunio llinellu cydweddu rhwng y testun a'r hwyliol. Yn gyntaf, gosod llinellau traws dros y llais isaf, codi'r gofodwyr byrrach a'r sgetl wag sy'n uchelach yn yr haen uwch, ac yna gwechsu lliw gyfan o dan i uchaf. Ar ôl cydlymu, mae'r llais isaf yn diflannu; dim ond o fewn strôc y llais isaf y mae'r llinellau traws yn ymddangos, ac mae ceffyll y llythrennau yn aros yn drwsadred. Mae'r porwr yn gyfrifol am ffontiau, ligatures a thori llinellau; mewn testun aml-linell, caewir uchder codi yn ôl mympwy uchaf yr hwyliol gwirioneddol.

Mae un `.Brief` sy'n cynnwys testun yn unig ger [marc-geir tri-dimensiwn](../../../Word3d/i18n/zh/README.md) yn ddigonol. Wrth ei ddefnyddio yn annibynnol, darparir y dyfais, [paramedrau'r marc-geir](../../../wgpu/draft/letter.js) a chylch y ffram gan y gartref.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Cyn deillioli, ysgrifennwch dair lliw graddiant yr wyneb a lliw'r wal ochr yn `pose`. Diweddarwch y paramedrau pob ffrâm ac galwch `draw(progress, force)`, mae cynnydd sgrifennu rhwng 0 a 1. Mae newidiadau mewn maint, font a chyfieithiad yn rhyfio'r gwestai i ail-fformata.
- Ar ôl cyflwyno'r canvas, cymryd lle'r nŵd testun gwreiddiol, heb orweddol haen darllen ail. Galwch `hide()` pan fo'r gwestai'n anhynkarol neu'n lleihau effeithiau dynamig, a galwch `dispose()` wrth ddisgwrdd. Mae testun gwag, cynnwys aml nŵd ac amgylcheddau lle nad yw'n bosibl creu canvas yn dilyn y fformatiad gwreiddiol.
- Mae [strôc Tsieineaidd](../../js/han.js) ond yn rheoli trefn ymddangos. Mae pob pâr o ddigidau hecsadegol yn cynrychioli cyfesuriant X a Y mewn dilyniant, mae gofod yn dangos codi'r pen. Mae nodau heb eu gosod yn estyn ar hyd y glif mewn drefn darllen, mae cysylltiadau llythrennol a symbolau cyfunol yn cadw fformatiad linell gyfan.
