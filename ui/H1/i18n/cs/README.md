# Centrováný gradientní záhlaví s reliéfním efektem

Slouží k zobrazení centrovací kombinace hlavního titulu a podtitulu v horní části stránky. Pomocí `background-clip: text` a ostrého vnitřního stínu Crisp se vytváří jasná reliéfní textura.

## Příklad použití

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', 'Minimalistická multiplatformní knihovna komponent')
```

## Parametry a návratové hodnoty

- `dom`: hostitelský uzel pro připojení
- `title`: text hlavního nadpisu
- `brief`: text podpůrného nadpisu
- Vrací `[setTitle, setBrief, unmount]`: funkce pro aktualizaci nadpisu, aktualizaci úvodu a vyčištění při odpojení
