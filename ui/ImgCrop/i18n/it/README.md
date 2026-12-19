# Selezionare l'area di ritaglio sull'immagine originale

Facendo clic sulla miniatura in alto, è possibile provare il ritaglio sull'immagine originale con cinque proporzioni diverse. Quando si passa a un altro esempio, il riquadro di selezione torna al centro dell'immagine. L'icona di caricamento in basso consente di selezionare un'immagine locale.

L'immagine originale riempie proporzionalmente l'intera larghezza dell'area di ritaglio. Se l'altezza dell'immagine supera il 40% dell'altezza della visuale, è possibile scorrere per visualizzarla; su dispositivi mobile è possibile scorrere verso l'alto o il basso partendo da fuori dal riquadro. I pulsanti di anteprima e caricamento rimangono sempre sotto l'area di ritaglio.

Trascinare il riquadro per regolarne la posizione, oppure trascinare uno degli angoli o usare due dita per cambiarne le dimensioni. Facendo clic al di fuori del riquadro, lo si sposta nel punto toccato. In basso viene mostrata in tempo reale l'anteprima dell'avatar circolare; durante l'esportazione vengono conservati i quattro angoli del quadrato.

## Dimensioni minime del ritaglio

Il quarto parametro di `ImgCrop(dom, url, onReady?, min_size?)` indica la lunghezza minima del lato del riquadro di ritaglio sull'immagine originale, espressa in pixel; deve essere un intero positivo. Per impostazione predefinita, il calcolo si basa sulla visualizzazione di un avatar da 128 px su uno schermo a densità 2x, con una lunghezza minima del lato di 256 pixel. Lo stesso standard si applica a tutti i dispositivi e il valore specificato viene applicato direttamente.

Ad esempio, `ImgCrop(dom, url, undefined, 320)` richiede che il riquadro di selezione abbia dimensioni minime di 320 × 320 pixel. Se uno qualsiasi dei lati dell'immagine originale è inferiore a 320 pixel, l'interfaccia invita a selezionare nuovamente un'immagine. Per garantire che l'immagine esportata di 512 × 512 pixel non ingrandisca l'originale, specificare `512`.

## Salvare l'immagine

Il pulsante di salvataggio va posizionato nel modulo esterno. Quando l'utente fa clic su Salva, la parte chiamante recupera il risultato del ritaglio tramite `file()`.

Dopo aver impostato il focus sull'immagine originale, usare i tasti direzionali per spostare il riquadro; tenendo premuto Shift è possibile effettuare regolazioni a livello di singolo pixel. Il tasto più ingrandisce il riquadro, il tasto meno lo riduce.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` può essere l'indirizzo dell'avatar corrente oppure l'indirizzo temporaneo di un file locale. Per le immagini cross-origin è necessario che il servizio immagini consenta alla pagina corrente di accedervi tramite CORS. Facendo clic sull'icona di caricamento a destra dell'anteprima è possibile selezionare nuovamente un'immagine in formato JPG, PNG o WebP.
- `onReady(ready)` è opzionale. Al momento dell'avvio del caricamento o del cambio immagine viene passato `false`. Durante la decodifica dell'immagine viene visualizzato [Load](https://webc.site/zh/ui/Load); solo quando le dimensioni sono corrette e l'anteprima è stata renderizzata viene passato `true`.
- `stage` visualizza l'immagine originale e il riquadro di selezione, e riceve il focus da tastiera. `canvas` visualizza l'anteprima del ritaglio.
- `file()` restituisce in modo asincrono un file PNG di 512 × 512 pixel. Se l'immagine non è ancora pronta, restituisce `null`. Il componente si occupa solo del ritaglio; il caricamento è gestito dalla parte chiamante.
- `unmount()` rimuove il componente e libera gli indirizzi temporanei generati internamente durante il cambio immagine. Gli indirizzi temporanei specificati vanno rilasciati dalla parte chiamante dopo il dismontaggio.
