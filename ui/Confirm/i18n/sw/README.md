# Subiri uthibitisho wa mtumiaji kabla ya kutekeleza hatua

Inafaa kwa hatua zinazohitaji uthibitisho wa pili, kama vile kusasisha tokeni au kufuta rekodi. Kubofya kitufe cha uthibitisho kurudisha `true`; kughairi, kubonyeza Esc, kubofya tabaka au kitufe cha kufunga kilicho chini yake kurudisha `false`. Baada ya dirisha kufungwa na kurejesha mkazo wa awali, upande unaoitisha ndio unaamua kama kuanzisha ombi.

```js
if (await Confirm('Sasisha tokeni?')) await refresh()
```

## Taja vitufe kwa hatua

```js
const accepted = await Confirm(
  'Futa tokeni?',
  'Baada ya kufutwa haiwezi kurejeshwa; programu zinazohusiana zitapoteza idhini ya kufikia.',
  'Futa tokeni',
  'Hifadhi'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` inarudisha `Promise<boolean>`. Kichwa ni lazima; maelezo huwa yamefichwa chini ya kawaida, na vitufe vya kawaida huonyesha「Uthibitisha」na「Ghairi」.
- Maandishi yote huonyeshwa kama maandishi safi. Inapofunguliwa, mkazo huwa kwenye kitufe cha kughairi; bonyeza Tab kubadilisha kati ya vitufe, na Enter au nafasi kutekeleza hatua ya sasa.
- Kila uaitishaji husubiri kivyake. Dirisha linapofunguliwa kwa mfululizo, Esc inaghairi tu lile la juu kabisa.

## Sasisha maandishi na kufunga mapema

```js
const [result, init, close] = confirmOpen('Futa tokeni?')
init('Futa tokeni?', 'Baada ya kufutwa haiwezi kurejeshwa.', 'Futa', 'Hifadhi')
```

- Itisha `init(title, detail?, accept?, cancel?)` ndani ya kauli ya kurudisha ya `$i18n` ya ukurasa ili kusasisha maandishi mahali pake huku ukihifadhi mkazo. Maandishi ya kawaida ya vitufe husasishwa kulingana na lugha.
- Ukurasa unapofutwa, itisha `close()` ili kughairi uthibitisho huu tu; kuuitisha tena hakuna athari. Thamani inayorudishwa na `await result` ni sawa na ya `await Confirm(...)`。
- Unapozibua mpangilio wa [Box](https://webc.site/zh/ui/Box), `confirmMount(card, done)` inarudisha `[init, unmount]`. Kubofya kitufe huaitisha `done(true)` au `done(false)`, na tabaka la nje ndilo linalosimamia kufungwa na kufutwa.
