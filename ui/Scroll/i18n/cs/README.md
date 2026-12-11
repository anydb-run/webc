# Lehký kontejner virtuálních překryvných posuvníků

Skryje nativní posuvníky a vykreslí plovoucí posuvné páky v obou osách.

## Příklad použití

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametry a vrácená hodnota

- `dom`: vnější hostitelský uzel s pevnou výškou nebo šířkou
- `axis`: směr posouvání, `'v'` (svislý) nebo `'h'` (vodorovný)
- `cls`: dodatečný třídní identifikátor stylu
- Vrací `[inner, sync, unmount]`: kontejner obsahu, funkce pro přepočítání rozměrů a funkce pro zničení
