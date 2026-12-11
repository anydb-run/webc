# Rund knap med frosted glas-effekt til tilbage

En rund knap med frosted glas-effekt, der er i overensstemmelse med specifikationerne for globale værktøjsknapper, og understøtter linknavigation samt brugerdefinerede klikhåndlinger.

## Brugseksempel

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametre og returnværdier

- `dom`: Værtsnode til montering
- `href`: Adresse til navigationslink, standardværdi `'/'`; når en tom streng overføres, renderes den som en klikbar knap
- `onTap(e)`: Valgfri klikhændelse
- Returnværdi: `unmount()`-rydningsfunktion, der fjerner noden og frigiver hændelses- og sprogabonnementer
