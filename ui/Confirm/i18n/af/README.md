# Wag vir die gebruiker se bevestiging voordat die operasie uitgevoer word

Geskik vir operasies soos die opfris van tokens en die verwydering van rekords wat verdere bevestiging vereis. Klik op Bevestig om `true` terug te gee; kanselleer, druk Esc, klik op die oorlaag of die sluitknoppie onder om `false` terug te gee. Nadat die pop-up gesluit is en die oorspronklike fokus herstel is, besluit die aanroeper of die versoek gestart moet word.

```js
if (await Confirm('Vernuwe token?')) await refresh()
```

## Naam die knoppies volgens die operasie

```js
const accepted = await Confirm(
  'Verwyder token?',
  'Nadat dit verwyder is, kan dit nie herstel word nie; die gekoppelde toepassings sal hul toegang verloor.',
  'Verwyder token',
  'Behou'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)` gee `Promise<boolean>` terug. Die titel is verpligtend; die beskrywing word verstek weggesteek, en die knoppies toon verstek «Bevestig» en «Kanselleer».
- Alle teks word as suiwer teks vertoon. Wanneer dit oopgemaak word, is die fokus op die kanselleerknoppie; gebruik Tab om tussen knoppies te skakel, en Enter of Spasiebalk om die huidige operasie uit te voer.
- Elke aanroep wag onafhanklik. Wanneer dit oorvleuelend oopgemaak word, kanselleer Esc slegs die boonste laag.

## Werk teks by en sluit vooraf

```js
const [result, init, close] = confirmOpen('Verwyder token?')
init('Verwyder token?', 'Nadat dit verwyder is, kan dit nie herstel word nie.', 'Verwyder', 'Behou')
```

- Roep `init(title, detail?, accept?, cancel?)` binne die bladsy se `$i18n`-terugroep aan om die teks ter plekke by te werk en die fokus te behou. Die verstekknoppieteks word volgens die taal bygewerk.
- Roep `close()` aan wanneer die bladsy ontslaan word; dit kanselleer slegs die huidige bevestiging, en herhaalde aanroepe het geen uitwerking nie. Die terugwaarde van `await result` is dieselfde as dié van `await Confirm(...)`.
- Wanneer u 'n pasgemaakte [Box](https://webc.site/zh/ui/Box)-indeling aanpas, gee `confirmMount(card, done)` `[init, unmount]` terug. Wanneer 'n knoppie geklik word, word `done(true)` of `done(false)` aangeroep; die buitenste laag bestuur die sluiting en ontslag.
