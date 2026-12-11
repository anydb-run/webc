# Viegls virtuālā pārklājuma ritināšanas joslas konteiners

Slēpj dzimto ritināšanas joslu un abos asīs uztēļ peldošus velkamus slīdņus.

## Lietošanas piemērs

```js
const [inner, sync, unmount] = Scroll(container, 'v')
$add(inner, $div('Content'))
sync()
```

## Parametri un atgriežamās vērtības

- `dom`: ārējais saimniekmezgls ar fiksētu augstumu vai platumu
- axis: ritināšanas virziens, 'v' (vertikāli) vai 'h' (horizontāli)
- cls: pievienotais stilu klases nosaukums
- Atgriež `[inner, sync, unmount]`: satura konteineru, izmēru pārrēķina funkciju un iznīcināšanas funkciju
