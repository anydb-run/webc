# Componente a pulsante per copia con un clic (con tooltip a bollo e ripristino automatico)

Controllo compatto per la copia dell'icona: al passaggio del mouse o al clic mostra lo stato tramite un tooltip a bollo e si ripristina automaticamente dopo due secondi.

## Esempio di utilizzo

```js
const unmount = Copy(container, () => 'https://webc.site')
```

## Descrizione dei parametri

- nodo di destinazione per il montaggio
- `textGet()`: funzione che legge il testo da copiare ad ogni clic; deve restituire una stringa
- Valore restituito: funzione di pulizia `unmount()`, che elimina eventi, timer e sottoscrizione alla lingua
