# Sanduku la kuchagua nchi au maeneo linaloweza kutafutwa

Fungua orodha chagu moja kwa moja, au ingiza jina la lugha ya sasa, jina la Kiingereza, kodi ya eneo ya herufani mbili au namba ya eneo la simu ili kuchuja. Tumia kizunguli cha mwelekeo na Enter kuthibitisha, Esc kufuta. Fenu ya kuingiza inaonyesha jina linalotambuliwa kwa kikanda, callback inarudisha kodi ya eneo ya herufani mbili isiyobadilika.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` Kwa utabu husabiri eneo la awali kulingana na lugha ya sasa ya kioo. Wakati wa kubadilisha lugha, chaguzi na neno la utafutaji linaloingizwa huhifadhiwa.
- `input` ni ingizo la asili. `getVal()` inarudisha msimbo wa eneo uliothibitishwa. `isEditing()` inamaanisha inatafuta.
- `setVal(code, notify = false)` inasasisha uchaguzi, kwa chaguo-msingi haifungashi kumbukumbu ya kurudi. `unmount()` inasafisha nodi, uwasilishaji na usajili wa lugha.
- Kikoo kinatumia upya mwingiliano wa kibodi na mshale wa mzunguko wa kito wa [SelectSearch](https://webc.site/zh/ui/SelectSearch). Kinashiriki data ya [country](https://webc.site/zh/ui/country) na [InputPhone](https://webc.site/zh/ui/InputPhone). Eeo moja linawekwa onyeshwa mara moja; maeneo tofauti yanayoshiriki msimbo mmoja wa eneo yanaweza kuchaguliwa tofauti.
