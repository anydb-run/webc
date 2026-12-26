---
publish: false
---

# Soucoupes cristallines et chasseurs à rail courbe

Le jeu indépendant présente cinq soucoupes. Faites glisser le chasseur pour viser, puis maintenez le bouton pour tirer. Chaque impact retire une unité d'énergie et la soucoupe esquive latéralement.

```js
const game = Captcha3d(stage, field, onBreak, onExpire)
game.setActive(false)
game.drop()
```

- `field` est un bloc de données de 5761 octets généré par le côté émetteur, contenant la phase initiale du mouvement et la luminosité des motifs stockés de manière entrelacée. Le composant n'interagit ni avec la bonne réponse, ni avec la légende, ni avec le réseau.
- `onBreak(commands, input, x, y)` reçoit l'historique des opérations, le type d'entrée et la position de destruction. Le système de coordonnées est de 1000 × 1200. Un dépassement de délai déclenche `onExpire()`. Un seul des deux résultats est déclenché.
- `setActive(false)` relâche les touches et arrête le dessin, mais le temps continue de s'écouler. Utilisez `drop()` pour désinstaller.
- WebGPU gère les nébuleuses, les reflets cristallins et la coque des soucoupes. En cas de réduction des effets dynamiques, de perte de l'appareil ou d'absence de WebGPU, les soucoupes planes, les motifs et les opérations restent inchangés.
- Le texte est fourni par le dictionnaire du composant. Le rail coulissant et les explications partagent le même point central horizontal ; lors d'un changement de langue, le texte, les noms d'accessibilité et les chiffres du compte à rebours sont mis à jour sur place.
