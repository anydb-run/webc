# Centrirano embosirano gradijentno zaglavlje

Kombinacija centriranog velikog naslova i podnaslova za vrh stranice, koja pomoću `background-clip: text` i Crisp unutrašnje sjene postiže jasnu gravirsku teksturu.

## Primjer uporabe

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistička multiplatformna biblioteka komponenti')
```

## Parametri i povratne vrijednosti

- `dom`: domaći čvor za montažu
- `title`: tekst glavnog naslova
- `brief`: tekst podnaslova
- Vraća `[setTitle, setBrief, unmount]`: funkcije za ažuriranje naslova, ažuriranje podnaslova i čišćenje pri demontaži
