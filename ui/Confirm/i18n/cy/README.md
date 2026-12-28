# Arhobe cyn i'r defnyddiwr gadarnhau cyn gweithredu'r cam

Yn gymwys i weithrediadau sydd angen ail-gadarnhau, megis diweddaru tocynnau a dileu cofnodion. Mae clicio ar gadarnhau yn dychwelyd `true`, ac mae canslo, pwyso Esc, clicio ar y gorchudd neu'r botwm cau isod i gyd yn dychwelyd `false`. Ar ôl i'r ffenestr bop-up gau a'i ffocws dychwelyd i'r lleoliad gwreiddiol, penderfynir gan y galwr a yw'n anfon cais neu beidio.

```js
if (await Confirm('Diweddaru tocyn?')) await refresh()
```

## Enwogi botymau yn ôl y gweithred

```js
const accepted = await Confirm(
  'Dileu tocyn?',
  'Ni ellir ei adfer ar ôl ei ddileu; bydd yr apiau cysylltiedig yn colli eu hawliau mynediad.',
  'Dileu tocyn',
  'Cadw'
)
if (accepted) await removeToken()
```

- Mae `Confirm(title, detail?, accept?, cancel?)` yn dychwelyd `Promise<boolean>`. Mae'r teitl yn orfodol; mae'r manylion wedi'u guddio'n ddiofyn, ac mae'r botymau'n dangos «Cadarnhau» a «Canslo» yn ddiofyn.
- Dangosir pob testun fel testun pur. Pan fydd yn agor, mae'r ffocws ar y botwm canslo; defnyddiwch Tab i symud rhwng botymau, a phwyswch Enter neu'r allwedd gofod i weithredu'r gweithred bresennol.
- Mae pob galwad yn aros yn annibynnol. Pan fydd ffenestri yn cael eu hagor ar draws ei gilydd, dim ond y ffenestr uchaf y mae Esc yn ei chanslo.

## Diweddaru testun a chau ymlaen llaw

```js
const [result, init, close] = confirmOpen('Dileu tocyn?')
init('Dileu tocyn?', 'Ni ellir ei adfer ar ôl ei ddileu.', 'Dileu', 'Cadw')
```

- Galwch `init(title, detail?, accept?, cancel?)` o'r callback `$i18n` ar y dudalen i ddiweddaru'r testun ar y safle a chadw'r ffocws. Diweddarir testun diofyn y botymau yn ôl yr iaith.
- Pan fydd y dudalen yn cael ei dadlwytho, galwch `close()` i ganslo'r cadarnhad hwn yn unig; nid oes gan alwadau ailadroddol unrhyw effaith. Mae gwerth dychwelyd `await result` yr un fath â gwerth dychwelyd `await Confirm(...)`.
- Pan fyddwch yn addasu cynllun [Box](https://webc.site/zh/ui/Box), mae `confirmMount(card, done)` yn dychwelyd `[init, unmount]`. Pan fydd rhywun yn clicio ar botwm, gelwir `done(true)` neu `done(false)`; y haen allanol sy'n rheoli'r cau a'r dadlwytho.
