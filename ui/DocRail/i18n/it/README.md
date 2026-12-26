# Barra laterale fissata che si adatta in posizione e altezza alla navigazione superiore

Aggiungi `.DocRail` alla barra laterale per posizionarla affiancata al contenuto principale. Durante lo scorrimento della pagina, la barra laterale rimane fissa sotto la navigazione; in caso di contenuto eccessivo, può scorrere in modo indipendente.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top` controlla la posizione di ancoraggio; il valore predefinito riserva 82px.
- `--rail-gap` controlla lo spazio vuoto in basso; il valore predefinito riserva 20px. L'altezza massima si ottiene sottraendo entrambe le distanze da `100dvh`.
- [Menu](https://webc.site/zh/ui/Menu) e [Timeline](https://webc.site/zh/ui/Timeline) includono già lo stile per la barra laterale. Per layout a più colonne, è possibile abbinarli a [DocGrid](https://webc.site/zh/ui/DocGrid).
