# Gesentreerde gegraveerde gradiënt-koptekst

Vir 'n gesentreerde hoof- en subtitelkombinasie bo-oorde van die bladsy, wat `background-clip: text` en Crisp se binnenskaduwe gebruik om 'n helder, gegraveerde tekstuur te skep.

## Gebruiksvoorbeeld

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistiese multiplatform-komponentbiblioteek')
```

## Parameters en teruggawes

- `dom`: die gasherelement waaraan dit geheg word
- `title`: die hooftitelteks
- `brief`: die bytitelteks
- Gee `[setTitle, setBrief, unmount]` terug: funksies vir titelopdatering, bytitelopdatering en ontkoppel-opsruiming
