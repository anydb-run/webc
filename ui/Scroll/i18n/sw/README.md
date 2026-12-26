# Kikoa cha uzito hafifu cha mstari wa kuteleza wa utupu unaotulia

Afiche mstari wa kuteleza wa asili na uchore vipeperushi vinavyovutwa vinavyoelea kwenye mhimili wa usukani na wima.

## Mambo muhimu ya kuunganisha

Kwanza toa mwenyeji urefu au upana unaoweza kuteleza, kisha uunganishe maudhui ya ndani kwenye `inner` inayorudishwa. Baada ya kuingiza au kufuta maudhui kwa njia isiyo ya moja kwa moja, au kubadilisha kutoka kufichwa hadi kuonekana, ita `sync()` kusasisha upau wa kuteleza. Wakati wa kuondoa, kwanza safisha maudhui ya ndani, kisha ita `unmount()`.

## Mfano wa matumizi

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Vigezo na thamani zinazorudishwa

- `dom`: nodi ya mwenyeji ya nje yenye urefu au upana uliowekwa
- `axis`: mwelekeo wa kuteleza, `'v'` (wima) au `'h'` (mlalo)
- `cls` ni jina la darasa la mitindo ya ziada. Orodha wima zenye urefu usiobadilika, kama vile beseni la kuchagulia, zinaweza kutumia `Scroll(container, 'v', 'Fit')`, huku `max-height` ikiwekwa kwenye kiungo cha mizizi cha kijenzi cha kuteleza `.Scroll.V.Fit`. Maudhui machache yana urefu hupungua kulingana na maudhui; ukizidi kikomo, nafasi ya upau wa kuteleza hupatikana kiotomatiki.
- Inarudisha `[inner, sync, unmount]`：kisanduku cha maudhui, utendaji wa kukokotoa upya ukubwa, na utendaji wa kuangamiza
- Uhitaji kusikiliza kuteleza, kuweka nafasi au kurekebisha, tumia uagizaji ulio na jina `scrollView(inner)` ili kupata kiungo halisi cha kuteleza.
