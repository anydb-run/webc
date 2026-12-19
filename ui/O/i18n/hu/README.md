# Kék gyűrűs fejezetcímke

`#0071e3` kék, üres gyűrűjelöléssel ellátott könnyű fejezetcímke, amely a jobb oldali kiegészítő vezérlőcsatlakozók csatolását teszi lehetővé.

## Csatlakozási kulcspontok

Csak az `O(dom, title)` megadása elegendő a fejezetcím létrehozásához. Ha a jobb oldalon műveleti gombokat kell elhelyezni, adja meg a `rightRender(extra)` függvényt, és a visszaadott esemény-leválasztó függvényt a címkomponens takarítására bocsássa. A `setTitle(text)` címfrissítéskor megőrzi a jobb oldali tartalmat.

## Használati példa

```js
const [setTitle, unmount] = O(section_el, 'Komponensdokumentáció')
```

## Paraméterek és visszatérési érték

- `dom`: csatolási gazdacsomópont
- `title`: cím szövege
- `rightRender(extra)`: opcionális jobb oldali csatlakozó renderelőfüggvény, amely visszaállítási függvényt is visszaadhat
- `[setTitle, unmount]` értéket ad vissza: címfrissítő és leszerelési visszaállítási függvény
