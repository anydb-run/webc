# Captcha de sélection binaire sur plusieurs tours

Composant de captcha de sélection basé sur un protocole de trames binaires sans dépendance, prenant en charge le changement de langue en temps réel, la génération de configurations et les adresses d'interface de validation ; la vérification des clics est entièrement déléguée au back-end.

- Montage : `Captcha(dom, create_url, verify_url, browser_id, fetch_bin, onPass?)` renvoie une fonction de démontage
- Fenêtre contextuelle : `captchaOpen(create_url, verify_url, browser_id, fetch_bin, pop_dom?)` valide dans une fenêtre contextuelle en verre et restitue le jeton d'accès binaire `Uint8Array` retourné par le back-end
- Le module de décodage du protocole se trouve dans le répertoire `js/`, renvoie un tableau de positions, zéro allocation dynamique d'objets

## Paramètres

- `dom` : nœud du conteneur de montage
- `create_url` : adresse de l'interface `GET` pour obtenir la trame de défi binaire (obligatoire)
- `verify_url` : adresse de l'interface `POST` pour soumettre les coordonnées de clic binaires (obligatoire)
- `browser_id` : identifiant de liaison du navigateur `string | Uint8Array` (obligatoire, aucune génération par défaut)
- `fetch_bin` : client de requêtes binaires (obligatoire), signature `(url, method, body, browser_id) => Promise<[status, Uint8Array]>`
- `onPass` : rappel de succès de validation, reçoit le jeton d'accès `Uint8Array` retourné par le back-end
