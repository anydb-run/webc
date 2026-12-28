# Pilstyrd rullgardinsmeny med enstaka val

Kör `webc add DropChoice`. Lämplig för att växla mellan ett läge bredvid en fast rubrik. Det aktuella valet visas med blå text och en SVG-pil till vänster. När menyn expanderas igen hamnar fokus på det aktuella valet.

```js
import DropChoice from './ui/DropChoice/_.js'

const [init, unmount] = DropChoice(tab, [byPassword, bySms])
init('Mobilinloggning', ['Lösenordsinloggning', 'SMS-inloggning'], 0)
```

- `DropChoice(dom, pick_li, cls?)` tar emot optionens returfunktioner i ordning. Standardstilen för utlösarknappen är `BtnIco`.
- `init(title, label_li, index?)` ställer in skärmläsningsnamn, optionstexter och det valda indexet räknat från noll. Första gången väljs den första optionen som standard. Vid språkväxling bevaras valet om indexet utelämnas.
- När ett val gjorts stängs menyn och motsvarande returfunktion anropas. Piltangenterna upp och ner flyttar fokus, och Esc avbryter. `unmount()` tar bort knappen, panelen och lyssnarna.
- För engångsoperationer, använd [DropMenu](https://webc.site/zh/ui/DropMenu). För ikonrutnät, använd [DropGrid](https://webc.site/zh/ui/DropGrid).
