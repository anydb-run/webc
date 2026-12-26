# Rund knap med frosted glas-effekt til tilbage

En rund knap med frosted glas-effekt, der er i overensstemmelse med specifikationerne for globale værktøjsknapper, og understøtter linknavigation samt brugerdefinerede klikhåndlinger.

## Nøglepunkter for integration

Ved linkning skal du blot angive `Back(dom, href)`. Ved routerintegration skal du desuden angive `onTap(event)`; komponenten forhindrer linkets standardnavigation, så callbacken afgør destinationen. Brug en tom adresse til rene knapper. Kal den returnerede afmontéringsfunktion ved fjernelse af navigation.

## Brugseksempel

```js
const unmount = Back(nav_left, '/', () => history.back())
```

## Parametre og returnværdier

- `dom`: Værtsnode til montering
- `href`: Adresse til navigationslink, standardværdi `'/'`; når en tom streng overføres, renderes den som en klikbar knap
- `onTap(e)`: Valgfri klikhændelse
- Returnværdi: `unmount()`-rydningsfunktion, der fjerner noden og frigiver hændelses- og sprogabonnementer
