# Sernavê biçûk ê parçeya xeleka şîn

Sernavê sivikê beşê bi nîşana xeleka şîn a vala ya `#0071e3`; piştgirî dide girandina slotên kontrolên zêde li aliyê rastê.

## Xalên girîng ên girêdanê

Bi tenê `O(dom, title)` bişîne da ku sernava beşê were çêkirin. Dema ku divê li aliyê rastê bişkojka çalakiyê were danîn, `rightRender(extra)` pêşkêş bike; fonksiyona betalkirina bûyerê wekî nirxa vegerandî bide pêkhateya sernavê da ku were paqijkirin. Dema `setTitle(text)` sernavê nû dike, naveroka aliyê rastê diparêze.

## Mînaka bikaranînê

```js
const [setTitle, unmount] = O(section_el, 'Belgeya pêkhateyê')
```

## Parametre û nirxên vegerandî

- `dom`：nodeya hostê ya girandî
- `title`：nivîsa sernavê
- `rightRender(extra)`：fonksiyona vegerandina slotê ya rastê ya bijarte; dikare fonksiyonek paqijkirinê vegerîne
- Nirxê vegerandî `[setTitle, unmount]`：fonksiyona nûkirina sernavê û fonksiyona paqijkirina rakirinê
