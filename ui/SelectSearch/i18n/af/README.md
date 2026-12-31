# Enkeelkeuse-afrollys wat soek volgens naam, afkorting en bynaam ondersteun

Voer sleutelwoorde in om opsies te filter; gebruik pyltjies en Enter om te bevestig, of kies met die muis of aanraakskerm. Esc kanselleer redigering en herstel die oorspronklike opsies. Wanneer jy die invoerveld verlaat, word die volledige passing outomaties bevestig. Die oorvleuel word met [dropPanel](https://webc.site/zh/ui/dropPanel) geposisioneer; lang lyste hergebruik die virtuele skuifbalk van [Scroll](https://webc.site/zh/ui/Scroll), en die hoogte pas ná filtering by die inhoud aan.

```js
const city = SelectSearch(form)
city.init('Stad', [['tokyo', 'Tokio'], ['paris', 'Parys']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Lughawe', [
  ['pudong', 'Sjanghai Pudong', 'PVG', ['Sjanghai', 'Pudong']],
  ['haneda', 'Tokio Haneda', 'HND', ['Tokio', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` word in `dom` gemonteer. Wanneer die gebruiker 'n nuwe opsie bevestig, word `onChange(value)` geroep. Die drywende laag is by verstek ewe breed as die insetkassie, en 'n gekombineerde vormry kan ook as belyningselement deurgegee word.
- `init(label, item_li, value?)` werk die etiket en opsies in plek by. Elke item is `[unieke waarde, naam, kortkode?, aliaslys?]`, al die velde gebruik stringe, en die aliaslys is 'n string-array. Die naam ondersteun gedeeltelike passing, kortkode en aliasse ondersteun voorvoegselpassing. Wanneer 'n kortkode gestel word, word die kortkode na keuse vertoon, en die naam dryf bo.
- As `value` weggelaat word, word die huidige keuse behou; as dit ongeldig is, word die eerste item gekies. 'n Leë lys deaktiveer die insetkassie. Wanneer die lys opgedateer word, word die sleutelwoord wat tans ingetik word, behou.
- `input` is die oorspronklike insetkassie. `getVal()` gee die bevestigde waarde terug, en by 'n leë lys gee dit 'n leë string terug. `isEditing()` dui aan dat daar tans onbevestigde inset is.
- `setVal(value, notify = false)` stel die opsie, en aktiveer by verstek nie die terugroep nie. Waardes wat nie bestaan nie, word geïgnoreer.
- `unmount()` sluit die drywende laag en maak nodes, luisteraars en taalinskrywings skoon.
