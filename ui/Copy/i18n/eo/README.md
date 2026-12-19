# Unuklika kopi-ikona butonkomponanto (kun ŝpruca konsilo kaj aŭtomata restarigo)

Kiam la kursoro supermetas la elementon, montru「Kopii」. Post skribo al la elklipo, montru「Kopiita」; se la retumilo rifuzas skribi, montru「Kopio malsukcesis」. La mesaĝo aŭtomate revenas al la defaŭlta stato post du sekundoj.

## Ĉefaj punktoj de integriĝo

Transdonu la funkcion por akiri tekston al `Copy(dom, textGet)`. Ekzemple, por kopii la enhavon de eniga kampo, uzu `Copy(dom, () => input.value)`; la aktualan valoron oni legas nur je la alklako. Tekstŝanĝoj ne postulas denovan montadon. Kiam oni forlasas la paĝon, alvoku la redonitan malmuntan funkcion.

## Ekzemplo de uzado

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Parametra priskribo

- `dom`：monto-celo nodo
- `textGet()`：funkcio, kiu ĉiufoje je klako legas la tekston por kopii kaj devas returni ĉenon
- Redona valoro: `unmount()` puriga funkcio, kiu detruas eventojn, tempigilojn kaj lingvajn abonojn
