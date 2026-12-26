# Panou de comutare a comenzilor din surse multiple

Panou de afișare a comenzilor compuse care combină `Tab`, `Select`, `Code` și `store`, cu suport pentru opțiuni derulante integrate în titlurile tab-urilor, sincronizare în timp real a ieșirilor comandelor și persistența preferințelor locale.

## Puncte cheie de integrare

Fiecare filă trebuie să ofere `renderCmd(value)`, care returnează șirul de comenzi corespunzător opțiunii curente. În absența opțiunilor din lista derulantă, se transmite o listă goală. Fila și caseta derulantă folosesc chei de stocare separate. După modificarea parametrilor externi, se apelează `refresh()` pentru a recalcula comanda; la eliminarea componentei, se apelează `unmount()`.

## Exemplu de utilizare

```js
import CmdTab from './ui/CmdTab/_.js'

const [setLabels, refresh, unmount] = CmdTab(
  host,
  [
    [
      'online',
      'Online',
      [['cdn.jsdelivr.net', 'cdn.jsdelivr.net']],
      (h) => 'import ... ' + h,
      'js',
      'cdn_key'
    ],
    [
      'local',
      'Local',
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

## Parametri și valori returnate

- `dom`: nodul gazdă de montare
- `tab_li`: listă de tupluri pentru tab-uri `[val, label, opt_li, renderCmd, code_lang, opt_store_key]`, unde `opt_li` este o listă de tupluri `[[value, label, meta?], ...]`
- `active_val`: cheia valorii tab-ului activat implicit
- `store_key`: cheie opțională pentru persistarea selecției tab-ului
- Returnează `[setLabels, refresh, unmount]`: funcții pentru actualizarea dinamică a titlurilor tab-urilor, forțarea reîncărcării conținutului comenzilor și curățarea la dezmontare
