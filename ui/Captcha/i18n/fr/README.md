# Captcha de sélection binaire sur plusieurs tours

Composant de vérification par sélection de points basé sur le protocole de codage binaire `@i18n.site/icode`, intégrant la récupération de défi via `POST /captcha`, le rafraîchissement en place en cas d'échec, le basculement multilingue en temps réel et une file d'attente FIFO séquentielle de fenêtres contextuelles ; compatible avec le middleware de vérification côté serveur du framework `hix` et la vérification active `reqCap`.

- Montage : `Captcha(dom, onSubmit, opt_li?)` renvoie une fonction de désinstallation. Une requête `POST` vers `CAP_PATH` (par défaut `/captcha`) permet d'obtenir la trame `Challenge` ; une fois les clics terminés, le codage `(Seed, Vec<(u16, u16)>)` appelle `onSubmit(frame, signal)` : en cas de retour `Uint8Array`, le défi est rafraîchi en place ; en cas de retour `false`, le défi est récupéré à nouveau ; en cas de retour `true` ou `undefined`, l'état de complétion est atteint et `CAP_DONE` est déclenché.
- Fenêtre contextuelle : `captchaOpen(onSubmit, opt_li?)` exécute le vérificateur dans une fenêtre contextuelle en verre et transmet `onSubmit` ; en cas d'achèvement, renvoie `true` ; en cas de fermeture de la fenêtre ou d'interruption par un `CAP_SIGNAL` externe, renvoie `undefined`.
- Intégration : `captchaSolver(opt_li?)` renvoie `[handler, abort]`, un processeur FIFO séquentiel de fenêtres contextuelles ; `captchaSolve` est l'instance par défaut et peut être directement passé à `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. En cas de déclenchement simultané de plusieurs requêtes de vérification, les fenêtres s'affichent dans l'ordre d'arrivée (FIFO) ; si un appel en attente dans la file est interrompu par un `AbortSignal`, il sort immédiatement sans perturber la fenêtre en cours ; l'interruption de l'appel actif ou la fermeture de la fenêtre bascule sur l'élément suivant en attente.
- Codage/décodage : `js/codec.js` réutilise `@i18n.site/icode` pour exporter `challengeDecode` et `clickEncode` ; les coordonnées sont transmises directement sous forme de tableaux de nombres.

## Constantes d'option (`[[clé, valeur], ...]`)

- `CAP_PATH` : chemin ou adresse `POST` pour obtenir la trame de défi, par défaut `/captcha`.
- `CAP_CHALLENGE` : trame de défi binaire `Uint8Array` optionnelle préchargée ; en cas d'échec de l'analyse, bascule automatiquement vers `CAP_PATH`.
- `CAP_DOM` : nœud conteneur optionnel pour le montage de la fenêtre contextuelle.
- `CAP_SIGNAL` : `AbortSignal` optionnel ; en cas d'interruption, ferme la fenêtre contextuelle et annule les requêtes en cours.
- `CAP_DONE` : rappel de complétion optionnel, déclenché à l'issue de l'affichage de l'état de passage.
- `SOLVER_FN` / `SOLVER_ABORT` : constantes d'index du tuple renvoyé par `captchaSolver()`.
