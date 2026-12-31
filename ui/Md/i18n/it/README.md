# Componente leggero e sicuro per il rendering di Markdown

Rende il testo Markdown in nodi di layout su una tela integrata, filtra i protocolli di collegamento pericolosi e incorpora blocchi di codice `Code` con pulsante di copia.

## Punti chiave per l'integrazione

È sufficiente passare un contenitore e del testo Markdown per visualizzare il corpo del documento; i blocchi di codice e il pulsante di copia vengono montati dal componente. Se il chiamante ha già generato l'HTML statico, utilizzare `mdHydrate(root)` per gestire i blocchi di codice ed evitare di renderizzare nuovamente il corpo del documento.

## Esempio di utilizzo

```js
const [setMd, unmount] = Md(host, '# Titolo\n\nContenuto principale')
```

Il testo del codice viene visualizzato immediatamente. Quando viene incontrato un blocco di codice, vengono caricati `Code` e `Copy`; durante l'attesa, in alto a destra viene visualizzato un piccolo `Load`. In caso di fallimento del caricamento, è comunque possibile selezionare manualmente il testo. Creare le opzioni di rendering tramite `mdOptions()` di [markdown](https://webc.site/zh/ui/markdown) e passarle come quarto parametro. Chiamare `setMd(next_md, next_opt)` per aggiornare il contenuto; al momento della disinstallazione, chiamare `unmount()`.

## Più diagrammi di flusso nello stesso documento

Ogni diagramma va scritto in un proprio blocco di codice `mermaid`. Il primo diagramma attiva il download del renderer; gli altri condividono lo stesso caricamento. Durante l'attesa, in corrispondenza di ogni diagramma viene visualizzato [Load](../Load/). Gli articoli senza diagrammi di flusso non scaricano il renderer.

Ad esempio, i due diagrammi seguenti possono utilizzare gli stessi identificatori dei nodi, senza interferire tra loro.

```mermaid
flowchart LR
  A[Modifica articolo] ==>|Salva| B[Genera pagina]
```

```mermaid
graph LR
  A[Apri pagina] ==>|Carica su richiesta| B[Mostra diagramma di flusso]
```

In caso di fallimento del caricamento del modulo, di tipo di diagramma non supportato o assenza di nodi nel diagramma, il codice sorgente corrispondente viene mantenuto. Dopo l'aggiornamento del contenuto o la disinstallazione del componente, le vecchie operazioni di caricamento non modificano il nuovo contenuto.

## Parametri ed esportazioni

- Esportazione predefinita `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: monta il contenitore del documento e restituisce `[setMd, unmount]`. `setMd(next_md, next_opt)` sostituisce il corpo del documento e le opzioni.
- `codeMount(host, code, lang)` consente di personalizzare i blocchi di codice. `host` è il nodo segnaposto del blocco di codice, `code` è il testo del codice e `lang` è l'identificatore del linguaggio del blocco. Il secondo valore restituito funge da funzione di disinstallazione. Passando questa callback, si gestiscono tutti i blocchi di codice, inclusi i diagrammi di flusso.
- `opt` accetta le opzioni di rendering di [markdown](https://webc.site/zh/ui/markdown), tra cui `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` e `font_url`.
- La callback opzionale `onTitle(title)` riceve in sincronia la prima intestazione di livello 1 al primo rendering e a ogni sostituzione del corpo del documento. In assenza di un'intestazione, riceve una stringa vuota. Può essere utilizzata direttamente per aggiornare il titolo di un popup.
- Se è necessario leggere solo il titolo e i metadati, importare `mdBrief` da `@webc.site/ui/markdown.js` per evitare di caricare gli stili del componente.
- Esportazione nominata `mdSplit(md_text = '')`: estrae la prima intestazione `# ` come introduzione e restituisce `[brief, body, meta]`.
- Esportazione nominata `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: renderizza direttamente il contenuto nel nodo specificato e restituisce una funzione di pulizia.
- Esportazione nominata `mdHydrate(root)`: carica rispettivamente il renderer e il pulsante di copia per i diagrammi di flusso e i blocchi di codice generici presenti nelle pagine statiche. La funzione di disinstallazione restituita ripristina i nodi originali.
