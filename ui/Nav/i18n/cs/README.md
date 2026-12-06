# Průhledná plovoucí navigační lišta ukotvená k hornímu okraji

Průhledná navigační lišta bez rámečků s oboustrannými sloty, která se při posouvání kontejneru dolů automaticky sbalí a při posouvání nahoru se znovu objeví.

## Příklad použití

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametry a návratové hodnoty

- `dom`: hostitelský uzel pro připojení
- `scroll_view`: volitelný kontejner pro sledování posouvání; po předání se aktivuje sbalení při posouvání dolů a zobrazení při posouvání nahoru
- Vrací `[left, right, unmount]`: kontejnery pro levý a pravý slot a funkce pro odpojení a vyčištění
