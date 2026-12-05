# Componentă buton de copiere cu un clic (cu indicarea stării de succes și resetare automată)

Control de copiere multiplatformă, care rulează pe Web și Lynx prin același set de primitive funcționale.

## Exemplu de utilizare

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Descrierea parametrilor

- `dom`: nodul țintă de montare
- `textGet`: funcția `() => string` care citește textul de copiat la apăsarea butonului de copiere
- Valoare returnată: funcția de curățare `unmount()`, care distruge evenimentele și abonamentele la limbă
