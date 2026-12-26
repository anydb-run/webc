# Layout adattivo della prima schermata della homepage

Su schermi ampi, titolo, descrizione e pulsanti di azione sono disposti a sinistra, mentre il logo è a destra. Su schermi stretti, logo e titolo sono affiancati e centrati, descrizione e pulsante occupano ciascuno una riga. Durante la commutazione del layout, i nodi esistenti e lo stato di avanzamento delle animazioni vengono conservati.

## Esempio di integrazione

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Un nuovo paradigma di sviluppo pensato per l'intelligenza artificiale</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Tutti i componenti</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentazione</a>
      </div>
    </div>
  </div>
</section>
```

## Punti chiave dell'utilizzo

- Il componente fornisce solo stili; non è necessario chiamare una funzione di mounting. Il logo può essere un'immagine oppure un contenitore con un canvas. L'interazione e la pulizia sono a carico dell'utente.
- La descrizione e l'area di azione sono entrambe opzionali. Su schermi stretti, due pulsanti hanno la stessa larghezza; un singolo pulsante occupa l'intera area di azione. I testi lunghi possono andare a capo.
- Impostare `--hero-title` e `--hero-title-sm` sul nodo radice per regolare la dimensione del font del titolo su schermi ampi e stretti. Il pulsante principale utilizza `--bg-main`.

## Uso del wordmark di marca

Aggiungere `Branded` al nodo radice, usare `<h1><span>Nome del marchio</span></h1>` per preservare il testo del titolo e impostare `--hero-aspect` sul rapporto d'aspetto del wordmark. La sorgente SVG del wordmark viene importata tramite JS `?raw` e passata a [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` non viene più utilizzato. Sul viewport stretto si sottrae la spaziatura dalla larghezza totale e si divide per il rapporto d'aspetto del wordmark più uno, ottenendo l'altezza comune tra icona e wordmark. Se l'icona presenta un margine trasparente uniforme sui quattro lati, specificare la quota di margine per lato con `--hero-inset`. Sul viewport largo l'icona viene allineata in base all'altezza del contenuto a sinistra, con le dimensioni limitate quando lo spazio non è sufficiente. In stampa e nella modalità colore forzata viene mostrato il titolo originale.

`--hero-wide` e `--hero-narrow` controllano rispettivamente la larghezza massima dell'area testo a schermo largo e dell'intero gruppo di contenuti a schermo stretto. La descrizione utilizza `--hero-ink` e `--hero-edge` per impostare il colore del testo e del bordo inferiore. Il template fornisce `--hero-chars` al nodo radice in base alla lunghezza della traduzione corrente, come valore iniziale per il primo schermo; all'attivazione di `heroView` viene montato anche il componente in puro script [textFit](../../../textFit/i18n/zh/README.md), che calcola automaticamente il `--hero-size` più adatto alla larghezza per ciascuna lingua tramite misurazione su canvas off-screen e programmazione dinamica. I caratteri a larghezza intera CJK hanno un minimo di 16 pixel, un massimo di 22 pixel a schermo stretto e 26 pixel a schermo largo; i testi brevi vengono allineati tramite spazio intercarattere.

Quando è necessario che si muova insieme all'icona, utilizzare la struttura del titolo del [wordmark 3D](../../../Word3d/i18n/zh/README.md). L'elemento statico di fallback viene passato da [Stage3d](../../../Stage3d/i18n/zh/README.md) tramite JS e montato quando necessario. La [descrizione 3D](../../../Text3d/i18n/zh/README.md) traccia i contorni in ordine di lettura, con il riempimento di colore sincronizzato sul wordmark. Quando gli effetti dinamici sono disattivati, viene mostrata la versione testuale originale.
