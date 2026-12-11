# Kodea erakusteko ontzi arina eta klik batez kopiatzea

Gradiente leuneko beira-itxurako kode-blokeak eta eskaera-bakarrikako koadroak, `Copy` ikonoa duten kopiatu-botoiekin.

## Erabilera-adibidea

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametroak eta itzulpenak

- `dom`: muntatzeko nodu nagusia
- `textGet`: kode-katea edo katea itzultzen duen balio-funtzioa `() => string`
- `lang`: aukeran, hizkuntza-identifikatzailea
- `inline`: eskaera bakarreko modu trinkoa aktibatu ala ez; balio lehenetsia `false`
- Itzulpena `[setText, unmount]`: edukiak eguneratzeko funtzioa eta desmuntatzeko garbiketa-funtzioa
