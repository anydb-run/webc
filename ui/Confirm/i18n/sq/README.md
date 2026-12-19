# Prisni konfirmimin e përdoruesit përpara se të ekzekutoni veprimin

Përdoret për veprime që kërkojnë konfirmim të mëtejshëm, si rifreskimi i tokenit ose fshirja e regjistrave. Klikimi mbi konfirmim kthen `true`; anulimi, shtypja e Esc-it, klikimi mbi maskë ose mbi butonin e mbylljes poshtë kthen `false`. Pas mbylljes së dritares dhe rikthimit të fokusit fillestar, thirrësi vendos nëse do të nisë kërkesën.

```js
if (await Confirm('Rifreskoni tokenin?')) await refresh()
```

## Emërtoni butonat sipas veprimit

```js
const accepted = await Confirm(
  'Fshini tokenin?',
  'Pas fshirjes nuk mund të rivendoset; aplikacionet e lidhura do të humbasin lejen e qasjes.',
  'Fshirje tokeni',
  'Mbajeni'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` kthen `Promise<boolean>`. Titulli është i detyrueshëm; shpjegimi fshihet si parazgjedhje, ndërsa butonat janë «Konfirmo» dhe «Anulo» si parazgjedhje.
- Të gjitha tekstet shfaqen si tekst i thjeshtë. Kur hapet, fokusi është te butoni i anulimit; me Tab ndërrohen butonat, ndërsa Enter-i ose hapësira ekzekutojnë veprimin aktual.
- Çdo thirrje pritet në mënyrë të pavarur. Kur dritaret hapen shtresë mbi shtresë, Esc-i anulon vetëm dritaren më të sipërme.

## Përditësoni tekstin dhe mbyllni paraprakisht

```js
const [result, init, close] = confirmOpen('Fshini tokenin?')
init('Fshini tokenin?', 'Pas fshirjes nuk mund të rivendoset.', 'Fshirje', 'Mbajeni')
```

- Në kthimin e `$i18n` të faqes, thirrni `init(title, detail?, accept?, cancel?)` për të përditësuar tekstin në vend dhe për të ruajtur fokusin. Tekstet e butonave përditësohen automatikisht sipas gjuhës.
- Kur faqja çinstalohet, thirrni `close()` për të anuluar vetëm këtë konfirmim; thirrjet e përsëritura nuk kanë efekt. Vlera e kthyer nga `await result` është e njëjtë me atë nga `await Confirm(...)`.
- Kur personalizoni layout-in [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` kthen `[init, unmount]`. Klikimi mbi buton thërret `done(true)` ose `done(false)`; mbyllja dhe çinstalimi menaxhohen nga shtresa e jashtme.
