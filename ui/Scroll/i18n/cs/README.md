# Lehký kontejner virtuálních překryvných posuvníků

Skryje nativní posuvníky a vykreslí plovoucí posuvné páky v obou osách.

## Klíčové body integrace

Nejprve hostiteli nastavte výšku nebo šířku umožňující posouvání a poté připojte podřízený obsah do vráceného `inner`. Po asynchroním vložení nebo odstranění obsahu či po změně stavu ze skrytého na viditelný zavolejte `sync()` pro aktualizaci posuvníku. Při odpojení nejprve odstraňte podřízený obsah a poté zavolejte `unmount()`.

## Příklad použití

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametry a vrácená hodnota

- `dom`: vnější hostitelský uzel s pevnou výškou nebo šířkou
- `axis`: směr posouvání, `'v'` (svislý) nebo `'h'` (vodorovný)
- `cls` představuje dodatečný název třídy stylu. Pro vertikální seznamy s proměnnou výškou, například rozevírací nabídky, lze použít `Scroll(container, 'v', 'Fit')` a na kořenovém uzlu komponenty pro posouvání `.Scroll.V.Fit` nastavit `max-height`. Při malém množství obsahu se výška přizpůsobí jeho rozsahu; překročí-li obsah stanovený limit, komponenta automaticky uvolní prostor pro posuvník.
- Vrací `[inner, sync, unmount]`: kontejner obsahu, funkce pro přepočítání rozměrů a funkce pro zničení
- Je-li třeba sledovat posouvání, polohu nebo resetování, použijte jmenovaný export `scrollView(inner)` pro získání skutečného uzlu pro posouvání.
