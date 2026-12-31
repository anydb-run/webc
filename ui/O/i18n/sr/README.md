# Поднаслов за одељак са плавим прстеном

Лаган наслов одељка са плавим празним прстеном ознаке `#0071e3`, који подржава причвршћивање додатних слотова за контроле са десне стране.

## Кључне тачке повезивања

Prosleđite samo `O(dom, title)` da bi se generisao naslov podnaslova. Kada je potrebno postaviti dugme za akciju sa desne strane, pružite `rightRender(extra)` i kao povratnu vrednost predajte funkciju za odjavu događaja koju će komponenta naslova koristiti za čišćenje. Ažuriranje naslova putem `setTitle(text)` čuva sadržaj sa desne strane.

## Пример употребе

```js
const [setTitle, unmount] = O(section_el, 'Документација о компоненти')
```

## Параметри и повратна вредност

- `dom`: чвор домаћин за причвршћивање
- `title`: текст наслова
- `rightRender(extra)`: опционална функција за рендеровање десног слота, која може да врати функцију за чишћење
- враћа `[setTitle, unmount]`: функцију за ажурирање наслова и функцију за чишћење при уклањању
