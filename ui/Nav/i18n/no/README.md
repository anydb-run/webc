# Gjennomsiktig, flytende taknavigasjonslinje

En gjennomsiktig, rammeløs navigasjonslinje med spor på begge sider, som automatisk trekkes sammen når rullebeholderen rulles ned, og vises når den rulles opp.

## Brukseksempel

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametere og returverdier

- `dom`: Vertsnoden som monteres
- `scroll_view`: Valgfri rullebeholder for overvåking; når den angis, aktiveres sammentrekning ved nedrulling og visning ved opprulling.
- Returnerer `[left, right, unmount]`: venstre og høyre sporbeholdere og oppryddingsfunksjon ved avmontering.
