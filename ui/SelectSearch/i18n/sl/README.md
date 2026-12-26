# En sam izbera (spustni seznam) z iskanjem po imenu, kratki oznaki in vzdevkih

Vnesite ključne besede za filtriranje možnosti; za potrditev uporabite puščične tipke in Enter ali pa kliknite z miško oziroma na zaslonu na dotik. Z Esc prekličete urejanje in obnovite prvotno možnost. Ko zapustite polje za vnos, se popolno ujemanje samodejno potrdi. Plavajoče okno se položi s pomočjo [dropPanel](https://webc.site/zh/ui/dropPanel); pri dolgih seznamih se ponovno uporabi virtualni drsnik iz [Scroll](https://webc.site/zh/ui/Scroll), po filtriranju pa se višina prilagodi vsebini.

```js
const city = SelectSearch(form)
city.init('Mesto', [['tokyo', 'Tokio'], ['paris', 'Pariz']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Letališče', [
  ['pudong', 'Šanghaj Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` se namesti v `dom`. Ko uporabnik potrdi novo možnost, se pokliče `onChange(value)`. Plavajoče okno je privzeto enako široko kot polje za vnos; kot element poravnave je mogoče predati tudi vrstico kombiniranega obrazca.
- `init(label, item_li, value?)` na mestu posodobi oznako in možnosti. Vsaka možnost je oblike `[edinstvena vrednost, ime, kratka oznaka?, seznam vzdevkov?]`; vsa polja so nizovi, seznam vzdevkov pa je polje nizov. Ime podpira delno ujemanje, kratka oznaka in vzdevki pa predgonsko ujemanje. Če je nastavljena kratka oznaka, se po izboru prikaže kratka oznaka, ime pa lebdi nad njo.
- Če `value` ni podan, se ohrani trenutna izbira; če je možnost neveljavna, se izbere prva možnost. Prazen seznam onemogoči polje za vnos. Ob posodobitvi seznama se ohranijo ključne besede, ki jih uporabnik trenutno vnosa.
- `input` je izvorno polje za vnos. `getVal()` vrne potrjeno vrednost; pri praznem seznamu vrne prazen niz. `isEditing()` označuje, ali trenutno obstaja nepotrjen vnos.
- `setVal(value, notify = false)` nastavi možnost; privzeto ne sproži povratnega klica. Neobstoječe vrednosti se prezrejo.
- `unmount()` zapre plavajoče okno ter počisti vozlišča, poslušalce in naročnine na jezik.
