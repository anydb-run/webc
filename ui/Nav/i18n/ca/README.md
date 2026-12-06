# Barra de navegació superior flotant i transparent

Barra de navegació transparenta i sense vora, amb ranures a ambdós costats, que es replega automàticament en desplaçar el contenidor cap avall i reapareix en desplaçar-lo cap amunt.

## Exemple d'ús

```js
const [left, right, unmount] = Nav(scroll_inner, scroll_view)
```

## Paràmetres i valors retornats

- `dom`: node amfitió on es munta
- `scroll_view`: contenidor opcional de supervisió del desplaçament; si es proporciona, s'activa la recol·lecció en desplaçar cap avall i la visualització en desplaçar cap amunt
- Retorna `[left, right, unmount]`: contenidors de les ranures esquerra i dreta i funció de neteja per desmuntar
