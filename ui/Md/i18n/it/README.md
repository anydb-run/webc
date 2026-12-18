# Componente leggero e sicuro per il rendering di Markdown

Rende il testo Markdown in nodi di layout su una tela integrata, filtra i protocolli di collegamento pericolosi e incorpora blocchi di codice `Code` con pulsante di copia.

## Esempio di utilizzo

```js
const [setMd, unmount] = Md(host, '# Titolo\n\nContenuto principale')
```

## Parametri ed esportazioni

- Esportazione predefinita `Md(dom, md_text)`: monta il contenitore del documento e restituisce `[setMd, unmount]`
- Esportazione nominata `mdSplit(md_text)`: estrae la prima riga `# ` come introduzione e restituisce `[brief, body]`
- Esportazione nominata `mdRender(host, md_text)`: renderizza direttamente il contenuto nel nodo specificato e restituisce la funzione di pulizia
- Esportare la funzione `mdHydrate(root)`: avvolge automaticamente in un contenitore i blocchi di codice `pre.MdCode` per il rendering statico, aggiungendo un pulsante di copia `Copy`, e restituisce la funzione di dismontaggio.
