# Materiale di base in vetro liquido e token di design

Fornisce token CSS globali per variabili visive e di layout in `:root`, oltre alla classe `.Lg` per superfici in vetro liquido semitrasparente, consentendo all'host di sovrascrivere le variabili per personalizzare tema e larghezza pagina con un solo clic.

## Esempio di utilizzo

```js
const panel = $div('Lg')
```

## Variabili e stili integrati

- Token colore: `--c-ink`, `--c-txt`, `--c-sub`, `--c-meta`, `--c-main`, `--c-ok`, `--c-err`, `--c-line`
- Gradienti di superficie e resa dei titoli: `--bg-glass`, `--bg-main`, `--bg-head`, `--sh-head`
- Token di layout e ritmo: `--w-max` (larghezza massima globale del contenitore, predefinita `1360px`), `--inset-x` (compensazione del padding ottico per capsule/barra laterale `21px`), `--pad-x` (desktop `24px` / mobile `16px`), `--sp-sec` (spazio sopra i titoli di sezione `16px` / mobile `14px`), `--nav-top` (offset superiore della barra laterale fissa in alto `68px`; in stato compresso `:root.NavHide` passa automaticamente a `16px`)
- Classe di stile `.Lg`: sfondo in vetro smerigliato semitrasparente, bordo sottile e luce interna superiore
