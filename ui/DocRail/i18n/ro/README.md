# Bară laterală fixă care își ajustează poziția și înălțimea în funcție de navigarea superioară

Adăugați barei laterale clasa `.DocRail` pentru a o plasa alături de textul principal. La derularea paginii, bara laterală rămâne fixată sub bara de navigare; dacă conținutul este prea lung, se poate derula independent.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Pentru navigarea documentelor, cuprinsul articolelor și cronologia blogului, utilizați lista derulantă [Scroll](https://webc.site/zh/ui/Scroll), care menține titlul și bara de filtrare fixate în partea de sus. Când lista depășește înălțimea disponibilă, derulați sau mutați cursorul peste zona glisorului pentru a vedea bara de derulare. La comutarea între articole, elementul curent va fi adus automat în vizor.
- `--nav-top` controlează poziția de fixare, cu o valoare implicită de 82px.
- `--rail-gap` controlează marja de jos, cu o valoare implicită de 20px. Înălțimea maximă se calculează scăzând aceste două distanțe din `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) și [Timeline](https://webc.site/zh/ui/Timeline) includ deja stiluri pentru bara laterală. Layout-urile cu mai multe coloane pot fi combinate cu [DocGrid](https://webc.site/zh/ui/DocGrid).
