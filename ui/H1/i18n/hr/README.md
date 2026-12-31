# Centrirano embosirano gradijentno zaglavlje

Kombinacija centriranog velikog naslova i podnaslova za vrh stranice, koja pomoću `background-clip: text` i Crisp unutrašnje sjene postiže jasnu gravirsku teksturu.

## Ključne točke integracije

Nakon montiranja pozovite `init(title, brief?)` kako biste sinkronizirano postavili naslov i podnaslov. Ako se drugi argument izostavi, podnaslov se briše. Pri promjeni jezika zadržite izvorni čvor, a pri uništavanju stranice pozovite `unmount()`.

## Primjer uporabe

```js
const [init, unmount] = H1(host)
init('WebC', 'Jednostavna biblioteka komponenti za više platformi')
```

## Parametri i povratne vrijednosti

- `dom`: domaći čvor za montažu
- `title`: tekst glavnog naslova
- `brief`: tekst podnaslova
- Vraća `[init, unmount]`, za ažuriranje sadržaja i deinstalaciju komponente
