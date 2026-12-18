# Barra de progressió de refresc superior amb aparició retardada (compatible amb idempotència d'una sola instància i recompte concurrent)

Mostra una barra de progressió de càrrega amb aparició retardada a la part superior de la finestra de vista; el retard per defecte és de 200 mil·lisegons per evitar el parpelleig en sol·licituds ràpides, i diverses crides simultànies es combinen automàticament en una única barra.

## Exemples d'ús

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Paràmetres i exportacions

- `barStart(delay_ms = 200, host = null)`: inicia un recompte de càrrega i retorna una funció idempotent `done()` per finalitzar-lo; les crides repetides a `done()` són segures
- `barRun(fn, delay_ms = 200, host = null)`: envolta una tasca asíncrona, activa i desactiva automàticament la barra de progressió i retorna el resultat de la tasca
- `barDone(host)`: força la finalització i elimina la barra de progressió de l'host especificat
- `delay_ms`: retard d'aparició en mil·lisegons; `0` indica aparició immediata
- `host`: node del contenidor on s'hi adjunta; per defecte, `document.body`
- L'exportació per defecte és equivalent a `barStart`
