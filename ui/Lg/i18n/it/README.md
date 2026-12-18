# Materiale di base in vetro liquido e token di design

Fornisce token CSS globali per variabili visive e di layout in `:root`, oltre alla classe `.Lg` per superfici in vetro liquido semitrasparente, consentendo all'host di sovrascrivere le variabili per personalizzare tema e larghezza pagina con un solo clic.

## Esempio di utilizzo

```js
const panel = $div('Lg')
```

## Variabili e stili integrati

- Token colore: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradienti superficiali e texture dei titoli: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`, oltre ai gradienti riutilizzabili definiti in modo unificato `--bg-ctl` (superficie vetrosa per pulsanti/selettori), `--bg-err` (rosso di allerta), `--bg-hint` (sfumatura del colore tematico), `--bg-lift`/`--bg-lift-hot` (superficie chiara sollevata e al passaggio del mouse) e `--bg-code` (sfondo per il codice); i componenti fanno riferimento direttamente a `var(--bg-*)`, senza più definire gradienti di fallback separati.
- Token per layout e ritmo: `--w-max` (larghezza massima globale del contenitore, di default `1360px`), `--pad-x` (desktop `24px` / mobile `16px`), `--sp-sec` (spazio bianco sopra i titoli di sezione: `16px` / mobile `14px`), `--nav-top` (offset superiore della sidebar fissata in alto: `68px`, che passa automaticamente a `16px` nello stato ridotto `:root.NavHide`).
- Classe di stile `.Lg`: sfondo in vetro smerigliato semitrasparente, bordo sottile e luce interna superiore
