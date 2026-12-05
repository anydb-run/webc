# Een-klik-kopieerknoppiekomponent (met suksesstatusaansporing en outomatiese herstel)

Kruisplatform-kopieerbeheer wat onder Web en Lynx met dieselfde stel funksionele primitiewe funksioneer.

## Voorbeeldgebruik

```js
import Copy from './Copy/_.js'

const unmount = Copy(container, () => 'https://webc.site')
```

## Parameterbeskrywing

- `dom`: die teikennode waaraan gekoppel word
- `textGet`: die funksie `() => string` wat die teks lees wat gekopieer moet word wanneer daar geklik word
- Terugwaarde: `unmount()`-opruiingsfunksie wat gebeurtenisse en taalintekeninge vernietig
