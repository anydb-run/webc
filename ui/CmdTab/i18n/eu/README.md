# Iturri anitzeko komandoak txandatzeko panela

`Tab`, `Select`, `Code` eta `store` konbinatzen dituen komando konposatuen erakusketa-panela; fitxaren izenburuetan beherako aukerak integratzea, komandoen irteerarekin errealitatean lotutako koordinazioa eta tokiko hobespenen iraunkortasuna ahalbidetzen ditu.

## Konexio-puntu nagusiak

Fitxa bakoitzak `renderCmd(value)` funtzioa eskaini behar du, aukera unekoari dagokion agindu-katea itzultzeko. Aukera erorkorrik ez dagoenean, zerrenda hutsa igorri. Fitxek eta zerrenda erorkorrek biltegiratze-giltza independenteak erabiltzen dituzte. Kanpoko parametroak aldatu ondoren, `refresh()` deitu agindua berriz kalkulatzeko; desmuntatzean, `unmount()` deitu.

## Erabilera-adibidea

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Linean',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Lokala',
      [
        ['bun', 'bun'],
        ['npx', 'npx']
      ],
      (pm) => (pm === 'bun' ? 'bun x' : pm) + ' @webc.site/cli add Box',
      'sh',
      'pm_key'
    ]
  ],
  'online',
  'tab_key'
)
```

## Parametroak eta itzulketak

- `dom`: muntatzeko nodo nagusia
- `tab_li`: tabuen tupla-zerrenda `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, non `opt_li` `[[value, label, meta?], ...]` tupla-zerrenda dena
- `active_val`: leheniz aktibatutako fitxaren giltza-balioa
- `store_key`: aukerako giltza izena fitxa hautatuaren iraunkortasun gordailurako
- Itzultzen du `[setLabels, refresh, unmount]`: fitxetaren izenburuak dinamikoki eguneratzeko, komandoaren edukia behartzeko freskatzeko eta deskonektatzeko garbiketa-funtzioak
