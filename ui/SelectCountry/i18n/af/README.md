# Soekbare land- of streekkieser

Vou die lys uit om direk te kies, of voer die naam in die huidige taal, die Engelse naam, die tweekarakter-streekkode of die telefoonvoorvoegsel in om te filtreer. Gebruik die pyltjessleutels en Enter om te bevestig, en Esc om te kanselleer. Die invoerveld vertoon die gelokaliseerde naam, terwyl die terugroepfunksie die stabiele tweekarakter-streekkode teruggee.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)` skat standaard die aanvanklike streek op grond van die huidige koppelvlaktaal. By taalwissel bly die opsies en die soekterm wat tans ingetip word behoue.
- `input` is 'n inheems invoerveld. `getVal()` gee die bevestigde streekkode terug. `isEditing()` dui aan dat 'n soektog aan die gang is.
- `setVal(code, notify = false)` werk die keuse by en aktiveer standaard nie die terugroep nie. `unmount()` ruim die node, luisteraars en taalintekeninge op.
- Die keuser hergebruik die sleutelbordinteraksie en virtuele rolbalk van [SelectSearch](https://webc.site/zh/ui/SelectSearch). Dit deel [country](https://webc.site/zh/ui/country)-data met [InputPhone](https://webc.site/zh/ui/InputPhone). Een streek word net een keer vertoon; streke wat dieselfde voorvoegsel deel, kan afsonderlik gekies word.
