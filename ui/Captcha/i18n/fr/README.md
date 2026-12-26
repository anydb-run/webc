# Nébuleuse – CAPTCHA de vol

Observez la légende dynamique orange sur la carte à fond blanc, faites glisser l'avion situé en bas pour viser la soucoupe portant le même motif, puis maintenez pour tirer. Un contact continu avec la même soucoupe pendant 300 ms fait baisser d'un segment sa barre de vie. En relâchant, en vous éloignant ou en changeant de cible, la portion de barre non entamée se rétablit. Lors du second segment de dégât, la soucoupe échange aléatoirement de position avec l'une des quatre autres. Suivez le bord lumineux pour retenter le motif d'origine ; videz les quatre segments pour la détruire. Chaque partie dure 25 s. La barre de compte à rebours passe du vert au jaune, puis au rouge avec un léger clignotement pendant les 5 dernières secondes. En cas de destruction d'une cible erronée, d'échec de vérification ou de dépassement du temps imparti, la carte à fond blanc affiche « Échec de la vérification ». C'est uniquement en cliquant sur « Cliquer ici pour rejouer » qu'une nouvelle question est récupérée.

- Sur écran tactile, il est possible de viser et de tirer simultanément à deux doigts. Sur bureau, faites glisser l'avion avec la souris et maintenez F ou le bouton de tir pour tirer.
- Si l'attente pour la récupération de la question, le décodage de la légende ou la soumission dépasse 8 s, l'opération en cours est interrompue. Seul un clic sur « Réessayer » permet de récupérer une nouvelle question. Les opérations déjà soumises ne sont pas renvoyées automatiquement.
- La perte de focus arrête l'échantillonnage et le rendu. Un bouton de démarrage s'affiche tant que la fenêtre n'est pas réactivée ; la reprise est automatique après refocalisation. Le compte à rebours continue ; en cas de dépassement du temps imparti, le retour sur la page laisse l'utilisateur sur la page de réessai.
- La flèche orange pointe vers la légende SVG 2D. Le motif de particules 3D à l'intérieur de la soucoupe démarre à un angle aléatoire, effectue une rotation complète autour de l'axe vertical, en boucle. Le jeu est rendu via [Captcha3d](../Captcha3d) ; lors d'un changement de langue, la question en cours, la position de visée et la progression sont conservées.

## Intégration

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` renvoie `[id, hint, field]`. L'identifiant de l'exercice fait 16 octets, la légende est un Blob SVG et les données de jeu sont une Uint8Array.
- `submit(id, commands, trace, signal)` renvoie `[PASS]` ou `[RETRY]`. Une réponse en échec ne joint pas de nouvelle question. Les exceptions réseau sont rejetées telles quelles.
- `commands` : un octet tous les 50 millisecondes. La traînée est de la forme `[type d'entrée, durée en ms, points]` ; chaque point contient le nombre de millisecondes écoulées depuis la soumission, les coordonnées x/y relatives à la toile et un marqueur de point d'arrêt. Le pointeur est enregistré sur toute la page uniquement pendant la durée de l'exercice en cours, avec un maximum de 63 points. En l'absence d'événements de déplacement, la liste de points est vide.
- Appeler `unmount()` supprime les listeners, les animations, l'URL de la légende et les requêtes en attente. La fermeture de la fenêtre renvoie false ; en cas de validation, elle renvoie true.

La démonstration locale appelle le Wasm dans un Worker, idéale pour prendre en main les interactions. Pour une validation côté serveur, utilisez [Captcha.api](../Captcha.api).
