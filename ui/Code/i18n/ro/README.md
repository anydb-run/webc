# Container pentru afișarea codului pe fundal deschis și copiere cu un singur clic

Blocuri de cod și casete de comandă pe o singură linie, cu textură de sticlă și gradient subtil pe fundal deschis, cu buton de copiere integrat (pictogramă `Copy`).

## Exemplu de utilizare

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametri și valori returnate

- `dom`: nodul gazdă de atașare
- `textGet`: șirul de caractere al codului sau funcția de obținere care returnează un șir `() => string`
- `lang`: identificator opțional pentru limbă
- `inline`: dacă se activează modul compact pe o singură linie, implicit `false`
- Returnează `[setText, unmount]`: funcția de actualizare a conținutului și funcția de curățare la dezmontare
