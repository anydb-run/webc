# Centrováný gradientní záhlaví s reliéfním efektem

Slouží k zobrazení centrovací kombinace hlavního titulu a podtitulu v horní části stránky. Pomocí `background-clip: text` a ostrého vnitřního stínu Crisp se vytváří jasná reliéfní textura.

## Klíčové body integrace

Po připojení zavolejte `init(title, brief?)` pro synchronní nastavení názvu a podnadpisu. Vynechání druhého parametru podnadpis vymaže. Při změně jazyka se původní uzly zachovají; při zničení stránky zavolejte `unmount()`.

## Příklad použití

```js
const [init, unmount] = H1(host)
init('WebC', 'Jednoduchá multiplatformní komponentní knihovna')
```

## Parametry a návratové hodnoty

- `dom`: hostitelský uzel pro připojení
- `title`: text hlavního nadpisu
- `brief`: text podpůrného nadpisu
- Vrací `[init, unmount]`, slouží k aktualizaci obsahu a odinstalaci komponenty.
