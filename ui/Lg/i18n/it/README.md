# Materiale di base in vetro liquido e token di design

Fornisce token CSS globali per variabili visive e di layout in `:root`, oltre alla classe `.Lg` per superfici in vetro liquido semitrasparente, consentendo all'host di sovrascrivere le variabili per personalizzare tema e larghezza pagina con un solo clic.

## Punti chiave per l'integrazione

All'ingresso del componente che utilizza il materiale vetro, importare `./ui/Lg/_.js`. Aggiungere direttamente la classe `Lg` al contenitore oppure fare riferimento alle variabili di seguito negli stili del componente. La sovrascrittura del tema va applicata al contenitore corrispondente, senza necessità di registrare callback JavaScript.

## Esempio di utilizzo

```js
const panel = $div('Lg')
```

## Icone generiche

Utilizzare `mask-image` per fare riferimento a `--ico-chevron` (freccia a zig-zag), `--ico-check` (spunta) o `--ico-clear` (cerchio di cancellazione), impiegando `currentColor` per seguire il colore del testo. La freccia a zig-zag è orientata a destra per impostazione predefinita. Impostare `scale var(--ico-forward-x) 1` per indicare l'avanzamento e `scale var(--ico-back-x) 1` per indicare il ritorno. La direzione segue il contenitore più vicino con `dir="rtl"` o `dir="ltr"`.

## Variabili e stili integrati

- Token colore: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradienti superficiali e texture dei titoli: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, oltre ai gradienti riutilizzabili definiti in modo unificato `--bg-ctl` (superficie vetrosa per pulsanti/selettori), `--bg-err` (rosso di allerta), `--bg-hint` (sfumatura del colore tematico), `--bg-lift`/`--bg-lift-hot` (superficie chiara sollevata e al passaggio del mouse) e `--bg-code` (sfondo per il codice); i componenti fanno riferimento direttamente a `var(--bg-*)`, senza più definire gradienti di fallback separati.
- Token per layout e ritmo: `--w-max` (larghezza massima globale del contenitore, di default `1360px`), `--pad-x` (desktop `24px` / mobile `16px`), `--sp-sec` (spazio bianco sopra i titoli di sezione: `16px` / mobile `14px`), `--nav-top` (offset superiore della sidebar fissata in alto: `68px`, che passa automaticamente a `16px` nello stato ridotto `:root.NavHide`).
- `.Lg` fornisce uno sfondo vetro smerigliato semitrasparente, un bordo sottile e un riflesso sulla sommità.
- `.LgPanel` fornisce bordo, ombra e limiti dimensionali della viewport per il pannello a comparsa. `.LgOption` allinea il nome dell'opzione e il testo ausiliario in colonne distinte tramite Flex.
- `.LgEllipsis` visualizza come puntini di sospensione il testo su una riga che supera la larghezza disponibile. Quando collocato in un contenitore Flex annidato, impostare `min-width: 0` sull'elemento genitore che deve essere ridotto.
