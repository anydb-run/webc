# Sökbar valruta för land eller region

Expanderar listan för att välja direkt, eller ange namnet på det aktuella språket, det engelska namnet, en tvåsiffrig regionkod eller en telefonröskod för att filtrera. Använd piltangenterna och Enter för att bekräfta, Esc för att avbryta. Inmatningsfältet visar det lokaliserade namnet, och återkallelsen returnerar en stabil tvåsiffrig regionkod.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` härleder som standard den initiala regionen utifrån gränssnittets aktuella språk. Vid språkbyte behålls valet och den söktext som skrivs in.
- `input` är ett nativt inmatningsfält. `getVal()` returnerar den bekräftade regionkoden. `isEditing()` indikerar att en sökning pågår.
- `setVal(code, notify = false)` uppdaterar valet utan att som standard utlösa återkallelsen. `unmount()` tar bort noden, lyssnarna och språkprenumerationen.
- Väljaren återanvänder tangentbordsinteraktionen och den virtuella scrollbar från [SelectSearch](https://webc.site/zh/ui/SelectSearch). Den delar [country](https://webc.site/zh/ui/country)-data med [InputPhone](https://webc.site/zh/ui/InputPhone). En region visas endast en gång, och regioner som delar samma röskod kan väljas var för sig.
