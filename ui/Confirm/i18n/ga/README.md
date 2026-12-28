# Fanacht go dtí go gcinntíonn an t-úsáideoir sula ndéantar an gníomh

Úsáidtear é le haghaidh gníomhartha ar nós teaglamaí a nuashonrú nó taifeadanna a scriosadh, ar gá iad a dhearbhú arís. Má chliceáiltear ar an gcnaipe deimhnigh, ar aisfóirtear `true`; má cealaítear, má brúítear Esc, má chliceáiltear ar an gceartlann nó ar an gcnaipe dúnta thíos, ar aisfóirtear `false`. Tar éis don bhopal a dhúnadh agus don bhfocas bunaidh a bheith aisithe, cinneann an glaochán an t-iarratas a thionscnamh nó nach ndéanann sé.

```js
if (await Confirm('Teaglama a nuashonrú?')) await refresh()
```

## Cnaipe a ainmniú de réir an ghnímh

```js
const accepted = await Confirm(
  'Teaglama a scriosadh?',
  'Ní féidir lea a aisghabháil tar éis scriovtha; caillfidh na feidhmchláir a bhaineann leis a gcuid ceadanna rochtana.',
  'Scrios teaglama',
  'Coinnigh'
)
if (accepted) await removeToken()
```

- Ar aisfóirtear `Promise<boolean>` ó `Confirm(title, detail?, accept?, cancel?)`. Tá an teideal riachtanach; tá an cur síos i bhfolach go dtí tosaigh, agus taispeántar "Deimhnigh" agus "Cealaigh" mar chnaipe bunaidh.
- Taispeántar an t-ábhar go léir mar theidéal glan. Nuair a osclaítear é, bíonn an fócas ar an gcnaipe "Cealaigh"; brúigh Tab chun idir na cnaipe a athrú, agus Enter nó Spás chun an gníomh reatha a chur i gcrích.
- Fanann gach glao go neamhspleách. Nuair a osclaítear iad ar a chéile, ní chuireann Esc deireadh ach leis an gceann is airde.

## Nuashonrú ar an ábhar agus dúnta luath

```js
const [result, init, close] = confirmOpen('Teaglama a scriosadh?')
init('Teaglama a scriosadh?', 'Ní féidir lea a aisghabháil tar éis scriovtha.', 'Scrios', 'Coinnigh')
```

- Glaoigh ar `init(title, detail?, accept?, cancel?)` laistigh de chúlghlao `$i18n` an leathanaigh chun an t-ábhar a nuashonrú in situ agus an fócas a choinneáil. Nuashonraítear ábhar na gcnaipe bunaidh de réir na teanga.
- Glaoigh ar `close()` nuair a dhíthéantar an leathanach chun deireadh a chur leis an deimhniú seo amháin; ní bhíonn aon éifeacht ar ghlao a dhéantar arís. Tá an luach ar ais ó `await result` mar an gcéanna le `await Confirm(...)`.
- Nuair a shaincheapann tú leagan amach [Box](https://webc.site/zh/ui/Box) do dhéanamh féin, ar aisfóirtear `[init, unmount]` ó `confirmMount(card, done)`. Nuair a chliceáiltear ar chnaipe, glaoitear ar `done(true)` nó `done(false)`; is é an sraith sheachtrach a bhainistíonn an dúntú agus an díthéamh.
