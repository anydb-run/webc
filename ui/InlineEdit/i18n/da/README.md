# Rediger en enkelt linje på stedet

Velegnet til kort tekst såsom brugernavne og kallenavne. Klik på blyanten, eller dobbeltklik på den aktuelle værdi, så erstattes visningen af en indtastningsboks, og den oprindelige tekst markeres. Tryk på Enter, eller klik på fluebenet for at gemme, og tryk på Esc, eller klik på krydset for at annullere. Hvis fokus flyttes væk, forbliver udkastet gemt.

```js
const [init, start, unmount] = InlineEdit(dom, 'Mira', rename, onSaved, 'nickname')
init('brugernavn', 'Dette brugernavn er allerede i brug')
```

- `rename(value)` modtager teksten uden foranstående og efterfølgende mellemrum. Ved vellykket gemning returneres `1`, ved afvisning returneres `0`, og ved netværksfejl udløses en fejl direkte. Asynkron returnering understøttes.
- Tomt indhold kan ikke indsendes. Hvis indholdet ikke ændres, lukkes feltet straks. Ved fejl under gemning bevares indtastningen, og der kan forsøges igen efter ændring. Den valgfrie `onSaved(value)` kaldes kun, når den faktiske ændring er lykkedes.
- Den sidste parameter er den oprindelige indtastningsbokses `autocomplete`, som som standard er `off`.
- `init(title, invalid?)` opdaterer etiketten og afvisningsmeddelelsen. Funktionen kan kaldes igen, når sproget skiftes, mens den aktuelle indtastning bevares.
- En ekstern knap kan kalde `start()` for at påbegynde redigering. Når siden forlades, kaldes `unmount()`.

Når flere indtastningsbokse skal indsendes samlet, kan `editForm` i [EditRow](https://webc.site/zh/ui/EditRow) bruges til at montere formularen på en separat side.
