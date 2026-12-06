# Središnji naslov s metalnim gradijentom

Kombinacija središnjeg velikog naslova i podnaslova na vrhu stranice, s finim metalnim gradijentom i ležernom tipografijom lagane težine.

## Primjer uporabe

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistička multiplatformna biblioteka komponenti')
```

## Parametri i povratne vrijednosti

- `dom`: domaći čvor za montažu
- `title`: tekst glavnog naslova
- `brief`: tekst podnaslova
- Vraća `[setTitle, setBrief, unmount]`: funkcije za ažuriranje naslova, ažuriranje podnaslova i čišćenje pri demontaži
