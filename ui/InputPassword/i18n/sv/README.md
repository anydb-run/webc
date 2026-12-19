# Inmatningsfält där lösenordet kan visas

Kör `webc add InputPassword`. Komponenten återanvänder de flytande etiketterna och det inbyggda inmatningsfältet från [Input](https://webc.site/zh/ui/Input). Klicka på ögonikonen till höger för att växla mellan att visa och dölja, medan inmatat värde och markörens position bevaras.

```js
import InputPassword from './ui/InputPassword/_.js'

const [input, init, unmount] = InputPassword(form)
input.name = 'new_password'
input.autocomplete = 'new-password'
input.required = true
init('Nytt lösenord', 'Ange nytt lösenord')
```

- `InputPassword(dom, value?, cls?)` döljer lösenordet som standard och initialvärdet är tomt. `cls` stöder [Input-stilar](https://webc.site/zh/ui/Input) som `Sm` och `Err`.
- Inloggning använder `current-password` som standard. Vid registrering eller återställning av lösenord, ställ in `input.autocomplete` till `new-password`.
- `init(label, hint?)` uppdaterar etikett och fokusmeddelande i ett anrop. Om meddelandet utelämnas tas det tidigare meddelandet bort. Kan anropas i `$i18n`-återkallelse. Texten för skärmläsare på visningsknappen uppdateras av komponenten.
- När `input.disabled = true` ställs in döljs visningsknappen. Anrop av `unmount()` rensar lösenordet, borttar noden och alla lyssnare.
