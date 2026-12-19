# Barre de progression de rafraîchissement en haut de la page, à affichage différé (idempotence singleton et comptage concurrent)

Affiche en haut de la zone de visualisation une barre de progression de chargement à affichage différé. Le délai par défaut est de 200 ms pour éviter le clignotement dû aux requêtes rapides. Les appels simultanés multiples sont automatiquement fusionnés en une seule barre de progression.

## Points clés d'intégration

Une tâche asynchrone unique peut être directement confiée à `barRun(fn)` ; que l'exécution se termine ou qu'une erreur soit levée, le chronométrage est arrêté. En cas d'intégration manuelle, chaque appel à `barStart()` doit conserver son propre `done`. Par exemple, si vous confiez `() => barStart()` à `setOnStart` du [routeur](https://webc.site/zh/ui/router), celui-ci l'appellera à la fin de la navigation en cours.

## Exemples d'utilisation

```js
const done = barStart()
try {
  await loadData()
} finally {
  done()
}

await barRun(() => loadData(), 200)
```

## Paramètres et exports

- `barStart(delay_ms = 200, host = null)` : lance un compteur de chargement et renvoie une fonction `done()` idempotente pour le terminer. Les appels répétés à `done()` sont sans danger
- `barRun(fn, delay_ms = 200, host = null)` : enveloppe une tâche asynchrone pour démarrer et arrêter automatiquement la barre de progression, puis renvoie le résultat de la tâche
- `barDone(host)` : force la finalisation et supprime la barre de progression associée à l'hôte spécifié
- `delay_ms` : délai d'affichage en millisecondes, `0` signifie un affichage immédiat
- `host` : nœud conteneur d'attachement, par défaut `document.body`
- L'export par défaut est identique à `barStart`
