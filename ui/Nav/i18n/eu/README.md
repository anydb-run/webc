# Nabigazio-barraren adabaki gardena, flotatzailea eta goian finkatua

Gardena eta markorik gabeko bi aldeko sartzailuen nabigazio-barra; biraketa-kontainerarekin beherantz irristatzean automatikoki biltzen da eta gorantz irristatzean flotatuz agertzen da.

## Erabilera-adibidea

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Parametroak eta itzulketa-balioak

- `dom`: muntatzeko nodo nagusia
- `scroll_view`: aukeran, biraketa-entzulearen kontainera; ematean, beherantz irristatzean biltzeko eta gorantz irristatzean erakusteko aukera gaitzen da
- Itzultzen du `[left, right, unmount]`: ezkerreko eta eskuineko sartzailuen kontainerrak, baita deskonpilatzeko garbiketa-funtzioa ere
