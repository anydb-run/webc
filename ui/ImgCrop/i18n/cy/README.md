# Dewiswch y parth torri ar y llun gwreiddiol

Cliciwch ar y llun miniatur uchaf; gellir defnyddio pum cyfradd wahanol i brofi torri ar y llun gwreiddiol. Pan fyddwch yn newid yr enghraifft, dychwelir y ffrâm ddewis i ganol y llun. Gellir dewis llun lleol drwy'r eicon llwytho isod.

Bydd y llun gwreiddiol yn llenwi lled y parth torri yn ôl y gyfradd. Os yw uchder y llun yn fwy na 40% o uchder y ffenestr, gellir sgrolio i'w weld; ar ffonau symudol, gellir llusgo i fyny neu i lawr o'r tu allan i'r ffrâm ddewis. Mae'r botymau rhagolwg a llwytho bob amser yn ymddangos o dan y parth torri.

Dragwch y ffrâm ddewis i newid ei safle, neu dragwch unrhyw gornel neu ddefnyddiwch ddau fys i newid ei maint. Cliciwch y tu allan i'r ffrâm i symud y ffrâm i'r lle hwnnw. Ar y gwaelod, dangosir rhagolwg byw o'r portread cylchog; wrth allforio, cadwir pedair cornel y sgwâr.

## Maint y toriad lleiaf

Y pedwerydd paramedr o `ImgCrop(dom, url, onReady?, min_size?)` yw hyd yr ymyl lleiaf y ffrâm torri ar y llun gwreiddiol, mewn picselau, a rhaid ei basio fel cyfanrif positif. Yn ddiofyn, cyfrifir hyn ar sail portread 128px a ddangosir ar sgrin 2x, felly'r hyd ymyl lleiaf yw 256 picsel. Defnyddir yr un safon ar wahanol ddyfeisiau, a bydd y gwerth a basiir yn cael ei weithredu'n uniongyrchol.

Er enghraifft, mae `ImgCrop(dom, url, undefined, 320)` yn gofyn bod y ffrâm ddewis o leiaf 320 × 320 picsel. Os yw unrhyw ochr o'r llun gwreiddiol yn llai na 320 picsel, bydd y rhyngwyneb yn gofyn i chi ddewis llun arall. Os oes angen sicrhau nad yw'r llun 512 × 512 a allforir yn chwyddo'r llun gwreiddiol, pasiwch `512`.

## Cadw'r llun

Mae'r botwm cadw wedi'i leoli yn y ffurflen allanol. Pan fydd y defnyddiwr yn clicio ar gadw, gall y galwr dynesu'r canlyniad torri drwy `file()`.

Ar ôl ffocysu ar y llun gwreiddiol, defnyddiwch y bysellau cyfeiriad i symud y ffrâm ddewis; cadwch Shift i lawr i wneud addasiadau manwl fesul picsel. Defnyddiwch y bysell plws i ehangu'r ffrâm ddewis a'r bysell minws i'w lleihau.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- Gall `url` fod yn gyfeiriad y portread presennol neu'n gyfeiriad dros dro i ffeil leol. Ar gyfer lluniau traws-domen, mae angen i'r gwasanaeth lluniau ganiatáu i'r dudalen bresennol eu darllen drwy CORS. Cliciwch yr eicon llwytho i'r dde o'r rhagolwg i ddewis llun JPG, PNG neu WebP arall.
- Mae `onReady(ready)` yn dewisol. Pan fydd llwytho neu newid llun yn dechrau, pasiwch `false`. Tra bo'r llun yn cael ei ddehongli, dangosir [Load](https://webc.site/zh/ui/Load); dim ond pan fydd y maint yn bodloni'r gofynion a'r rhagolwg wedi'i lunio'n llawn y basiwn `true`.
- `stage` yn dangos y llun gwreiddiol a'r ffrâm ddewis, ac yn derbyn ffocws y bysellfwrdd. `canvas` yn dangos rhagolwg y torri.
- `file()` yn dychwelyd yn anghyd-ddos ffeil PNG 512 × 512. Os nad yw'r llun yn barod eto, dychwelir `null`. Dim ond torri yw cyfrifoldeb y gydran; y galwr sy'n trin y llwytho.
- `unmount()` yn tynnu'r gydran ac yn rhyddhau'r cyfeiriadau dros dro a grëwyd wrth newid lluniau fewnol. Yr cyfeiriadau dros dro a basiwyd yw'r galwr sy'n eu rhyddhau ar ôl ymdoddi.
