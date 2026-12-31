# Redigeer en stoor op die oorspronklike reël

Links word die veldnaam en huidige waarde vertoon; by 'n leë waarde word slegs die veldnaam vertoon. Klik op die potlood om die vorm uit te vou, druk Enter om te stoor of Esc om te kanselleer. Veldvalidering word deur [Input](https://webc.site/zh/ui/Input) hanteer. Indien indiening geweier word of 'n versoek 'n uitsondering veroorsaak, word 'n kennisboodskap bo die bedieningsknoppie vertoon, en die konsep word behou vir 'n nuwe probeerslag.

```js
const editor = (form, value) => {
    const [input, label, drop] = Input(form, value)
    label('Stad')
    inputRequired(input)
    return [input, () => input.value.trim() || null, drop]
  },
  [init, start, unmount] = EditRow(dom, 'Lisbon', editor, onSaved)

init('Huidige stad', 'Voer asseblief die stadnaam in')
```

- `EditRow(dom, value, editor, onSaved?, render?)` ontvang die huidige tekenreeks en die redigeerder. Standaard word dit as teks vertoon; jy kan ook `render(dom, value)` gebruik om profielfoto's en ander inhoud te vertoon, en dit gee opsioneel 'n skoonmaakfunksie terug.
- `editor(form, value)` gee `[die eerste invoerveld, submit, unmount]` terug. Roep `submit()` tydens indiening aan; indien dit suksesvol is, word die nuwe vertoontekenreeks teruggegee, indien dit geweier word, word `null` teruggegee, en indien 'n uitsondering voorkom, word dit direk gegooi. Asinchronêe indiening word ondersteun, en die invoer word behou indien dit misluk.
- `init(title, invalid?, action?)` werk die veldnaam, afwysingsboodskap en ikoonwenk by, terwyl die tans redigeerde inhoud behou word. 'n Eksterne knoppie kan ook `start(button)` aanroep om redigering te begin.
- Nadat dit suksesvol voltooi is, word `onSaved(value)` aangeroep. Roep `unmount()` aan om die vorm en vertooninhoud skoon te maak; reeds gestoorde inhoud sal steeds die aanroeper in kennis stel.

## Gebruik vertoonreëls en vorme afsonderlik

- `editLine(dom, onEdit, pos?)` gee 'n vertoonreël terug. Roep `init(title, value, action)` aan om die teks by te werk. Die `leading`-gedeelte aan die linkerkant kan 'n profielfoto bevat, en `current` vertoon die huidige waarde. Die potlood gebruik [Pop](https://webc.site/zh/ui/Pop) om bedieningswenke te vertoon, standaard aan die linkerkant. Klik op die potlood om `onEdit` aan te roep; wanneer jy die bladsy verlaat, word `unmount()` aangeroep.
- `editForm(dom, editor, value, onSaved, onCancel)` koppel die vorm aan die aangeduide houer en gee `[init, unmount]` terug. Roep `init(invalid)` aan om die afwysingsboodskap in te stel. Die redigeerder kan 'n derde parameter vir die stoorknoppie ontvang; stel dit op `disabled` voordat die inhoud gereed is.
- Wanneer slegs een kort teksreël verander word, kan jy direk [InlineEdit](https://webc.site/zh/ui/InlineEdit) gebruik.
