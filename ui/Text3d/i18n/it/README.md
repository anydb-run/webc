# Testo 3D multilingue

La resa allinea la tracciatura del contorno al logotipo: si tracciano prima linee diagonali sulla bozza sottostante, si sollevano i distanziali più bassi e la struttura cava del livello superiore, quindi si inietta il colore pieno dal basso verso l'alto. Alla chiusura, la bozza si dissolve; le diagonali compaiono esclusivamente all'interno dei tratti della bozza e le cavità dei glifi restano trasparenti. Il browser gestisce font, ligature e interlinea; nei testi multiriga, l'altezza di sollevamento è limitata dal bordo superiore dei glifi effettivi.

Accanto al [logotipo 3D](../../../Word3d/i18n/zh/README.md) basta posizionare un `.Brief` che contenga solo testo. In uso autonomo, il dispositivo, i [parametri del logotipo](../../../wgpu/draft/letter.js) e il ciclo dei fotogrammi sono forniti dall'host.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Prima dell'inizializzazione, scrivere in `pose` i tre colori del gradiente sul piano frontale e il colore delle pareti laterali. Ogni frame aggiornare i parametri e richiamare `draw(progress, force)`; il progresso di scrittura varia da 0 a 1. Variazioni di dimensione, font e traduzione risvegliano l'host per una nuova impaginazione.
- Dopo la resa della canvas, quest'ultima sostituisce il nodo di testo originale; non occorre sovrapporre un secondo strato di testo. Se l'host non è visibile o gli effetti dinamici sono ridotti, richiamare `hide()`; allo smontaggio richiamare `dispose()`. Contenuto vuoto, contenuto a più nodi e ambienti in cui la canvas non può essere creata mantengono l'impaginazione originale.
- I [tratti cinesi](../../js/han.js) controllano soltanto l'ordine di comparsa. Ogni coppia di cifre esadecimali indica in sequenza le coordinate ascissa e ordinata; uno spazio segnala il sollevamento della penna. I caratteri non configurati si dispiegano lungo il glifo in ordine di lettura; legature e simboli di combinazione preservano l'impaginazione dell'intera riga.
