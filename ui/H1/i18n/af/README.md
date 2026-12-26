# Gesentreerde gegraveerde gradiënt-koptekst

Vir 'n gesentreerde hoof- en subtitelkombinasie bo-oorde van die bladsy, wat `background-clip: text` en Crisp se binnenskaduwe gebruik om 'n helder, gegraveerde tekstuur te skep.

## Toegangspunte

Roep ná montering `init(title, brief?)` aan om die titel en subtitel sinchronies in te stel. Indien die tweede parameter weggelaat word, word die subtitel gewis. By taalskakeling bly die oorspronklike nodus behoue; by bladsyvernietiging word `unmount()` aangeroep.

## Gebruiksvoorbeeld

```js
const [init, unmount] = H1(host)
init('WebC', 'Minimalistiese multiplatform-komponentbiblioteek')
```

## Parameters en teruggawes

- `dom`: die gasherelement waaraan dit geheg word
- `title`: die hooftitelteks
- `brief`: die bytitelteks
- Gee `[init, unmount]` terug, gebruik om inhoud by te werk en die komponent af te haal
