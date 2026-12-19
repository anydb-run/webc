# Componente a pulsante per copia con un clic (con tooltip a bollo e ripristino automatico)

Al passaggio del puntatore viene visualizzato "Copia". Dopo la scrittura negli appunti viene visualizzato "Copiato"; se il browser rifiuta la scrittura, viene visualizzato "Copia non riuscita". Il messaggio torna automaticamente allo stato iniziale dopo due secondi.

## Punti chiave per l'integrazione

Passa la funzione che recupera il testo a `Copy(dom, textGet)`. Ad esempio, per copiare il contenuto di un campo di input, usa `Copy(dom, () => input.value)`; il valore corrente viene letto solo al momento del clic. Se il testo cambia, non è necessario rimontare. All'abbandono della pagina, chiama la funzione di dismontaggio restituita.

## Esempio di utilizzo

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descrizione dei parametri

- nodo di destinazione per il montaggio
- `textGet()`: funzione che legge il testo da copiare ad ogni clic; deve restituire una stringa
- Valore restituito: funzione di pulizia `unmount()`, che elimina eventi, timer e sottoscrizione alla lingua
