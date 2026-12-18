# Kikoa cha uzito hafifu cha mstari wa kuteleza wa utupu unaotulia

Afiche mstari wa kuteleza wa asili na uchore vipeperushi vinavyovutwa vinavyoelea kwenye mhimili wa usukani na wima.

## Mfano wa matumizi

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Vigezo na thamani zinazorudishwa

- `dom`: nodi ya mwenyeji ya nje yenye urefu au upana uliowekwa
- `axis`: mwelekeo wa kuteleza, `'v'` (wima) au `'h'` (mlalo)
- `cls`: jina la darasa la ziada la mitindo
- Inarudisha `[inner, sync, unmount]`：kisanduku cha maudhui, utendaji wa kukokotoa upya ukubwa, na utendaji wa kuangamiza
