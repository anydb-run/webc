# Kodea erakusteko ontzi arina eta klik batez kopiatzea

Gradiente leuneko beira-itxurako kode-blokeak eta eskaera-bakarrikako koadroak, `Copy` ikonoa duten kopiatu-botoiekin.

## Konexio-puntu nagusiak

Testu-tarte bakarra erakusteko, erabili `Code(dom, text)`. Hizkuntza-adierazpena eta lerro barruko modua bazter daitezke. Agindua aldatzean, deitu zuzenean `setText(next)`-i; kopiatu-botoiak eguneratutako edukia irakurriko du. Kode-blokea kentzean, deitu `unmount()`-i kopiatze-interakzioa garbitzeko.

## Erabilera-adibidea

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## Parametroak eta itzulpenak

- `dom`: muntatzeko nodu nagusia
- `text`：Hasierako kode-katea; ondoren, `setText(text)` bidez bertan eguneratzen da
- `lang`: aukeran, hizkuntza-identifikatzailea
- `inline`: eskaera bakarreko modu trinkoa aktibatu ala ez; balio lehenetsia `false`
- Itzulpena `[setText, unmount]`: edukiak eguneratzeko funtzioa eta desmuntatzeko garbiketa-funtzioa
- Kode-nodo bat badago dagoeneko, erabili esportazio izendatua `codeCopy(root, code)` edukigailari kopiatu-botoia gehitzeko. Itzultzen den garbitze-funtzioa deituz, botoia kendu eta jatorrizko kodea mantendu daiteke.
