# Enkeltvalgs-rullemenu med søgning efter navn, kortkode og alias

Indtast et søgeord for at filtrere mulighederne. Bekræft med piletaster og Enter, eller vælg med mus eller berøringsskærm. Esc annullerer redigeringen og gendanner den oprindelige mulighed. Når fokus forlader indtastningsfeltet, bekræftes fuldstændigt matchende indhold automatisk. Det flydende panel positioneres med [dropPanel](https://webc.site/zh/ui/dropPanel), og lange lister genbruger den virtuelle rullebjælke fra [Scroll](https://webc.site/zh/ui/Scroll). Højden justeres efter indholdet efter filtrering.

```js
const city = SelectSearch(form)
city.init('By', [['tokyo', 'Tokyo'], ['paris', 'Paris']])
```

```js
const airport = SelectSearch(form, onChange, form)
airport.init('Lufthavn', [
  ['pudong', 'Shanghai Pudong', 'PVG', ['Shanghai', 'Pudong']],
  ['haneda', 'Tokyo Haneda', 'HND', ['Tokyo', 'Haneda']]
], 'haneda')
```

- `SelectSearch(dom, onChange?, anchor?)` knyttes til `dom`. Når brugeren bekræfter en ny mulighed, kaldes `onChange(value)`. Det flydende panel har som standard samme bredde som indtastningsfeltet, men man kan også angive en kombineret formularlinje som justeringselement.
- `init(label, item_li, value?)` opdaterer mærkningen og mulighederne på stedet. Hver mulighed er `[unikt værdi, navn, kortkode?, aliasliste?]`. Alle felter er strengtyper, og aliaslisten er et strengarray. Navn understøtter delvis matchning, mens kortkode og alias understøtter præfiksmatchning. Når en kortkode angives, vises den efter valget, og navnet vises over den.
- Hvis `value` udelades, bevares det aktuelle valg; hvis det er deaktiveret, vælges den første mulighed. En tom liste deaktiverer indtastningsfeltet. Ved opdatering af listen bevares det søgeord, der er ved at blive indtastet.
- `input` er et indbygget indtastningsfelt. `getVal()` returnerer den bekræftede værdi; ved en tom liste returneres en tom streng. `isEditing()` angiver, om der aktuelt er en ubekræftet indtastning.
- `setVal(value, notify = false)` indstiller en mulighed. Som standard udløses der ingen callback. Værdier, der ikke findes, ignoreres.
- `unmount()` lukker det flydende panel og rydder knuder, lyttere og sprogabonnementer.
