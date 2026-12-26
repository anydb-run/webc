---
publish: false
---

# Interface binaire pour le code de vérification de vol

Exécutez `bun run captcha` dans le répertoire racine de WebC pour lancer le service local Bun. La démo et le serveur partagent le même fichier Wasm.

```js
const [mount, open] = captcha('/captcha')
const drop = mount(dom, onDone)
```

- L'obtention du captcha envoie une requête POST vers `/captcha`. La réponse comprend, dans l'ordre : un identifiant de captcha de 16 octets, une longueur SVG de 2 octets, le SVG et 4333 octets de données de jeu. Les données de jeu sont constituées d'une graine de mouvement de 8 octets, d'une orientation initiale de 5 octets et de 4320 octets de données de particules entrelacées. Chaque soucoupe possède 288 particules, chaque particule étant encodée sur trois octets pour la position tridimensionnelle et la luminance. Le serveur rejoue la croisière, les impacts continus et les transits d'après la graine conservée dans le ticket ; le client n'a pas à soumettre d'événements de position ou de téléportation.
- La vérification soumet à `/captcha/verify` l'identifiant du captcha, 2 octets de nombre d'opérations, 4 octets de descripteur de trajectoire, les opérations image par image et la trajectoire. Cadence fixe de 20 pas par seconde, au maximum 500 pas et 63 points de trajectoire. En-tête de 22 octets plus opérations et trajectoire, le paquet entier ne dépasse pas 837 octets. Le client envoie un corps de requête binaire non compressé, avec `Content-Length` obligatoire. Le bit le plus significatif de chaque opération indique le tir, les 7 bits restants indiquent la position sur le rail.
- Les entiers multi-octets sont en little-endian, le type de message est `application/octet-stream`. Les réponses sont compressées en gzip si le client le prend en charge. La vérification réussie renvoie 204, l'échec renvoie 422. Aucune des deux réponses n'a de corps. Le client ne ré-obtient le captcha qu'après un clic sur Réessayer. Chaque ticket est vérifié une seule fois.
- Le service Bun définit `maxRequestBodySize` à 837. L'itinéraire de vérification rejette les requêtes sans longueur (411), les requêtes trop volumineuses (413) et les requêtes avec codage de contenu (415). Le Wasm vérifie le nombre de pas, la durée et la longueur totale avant le rejeu.
- Le serveur lit `{ id, commands, trace, passed }` via le rappel optionnel `onTrace`. La démo stocke les tickets en mémoire du processus, sans les intégrer aux sessions métier.
