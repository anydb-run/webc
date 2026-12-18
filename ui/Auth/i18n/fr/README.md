# Connexion, inscription et commutation entre plusieurs comptes

Exécutez `webc add Auth` ; si vous avez besoin d'une page de configuration intégrée, exécutez ensuite `webc add UserConf`. Liez d'abord l'interface de gestion des comptes, puis sélectionnez les modes de connexion à activer. L'adresse e-mail, le mot de passe du téléphone, le code SMS et l'autorisation tierce peuvent tous être activés indépendamment.

L'état des comptes peut être abonné indépendamment. Le formulaire et la liste des comptes ne sont chargés que lors de l'ouverture de la boîte de dialogue de connexion ou du montage d'une vue intégrée ; pendant l'attente, `Load` est affiché. Une fois la fenêtre contextuelle fermée, les modules retardataires ne sont pas montés.

## Initialisation de la gestion des comptes

Les cinq premiers paramètres de `init(accountLi, switchAccount, signout, signoutAll, forget, settings?, agreementUrl?)` sont des fonctions fournies par l'application. Dans l'exemple, `initSettings` est la fonction `init` de [UserConf](https://webc.site/zh/ui/UserConf). Le sixième paramètre est la fonction de montage de la page de configuration ; s'il est omis, l'accès aux paramètres est masqué. Le septième paramètre est l'adresse Markdown de la convention d'utilisation. Si seule la convention est requise, transmettez `undefined` en sixième position.

```js
const settings = initSettings(loadProfile).push(nameField(rename)),
  offAccounts = init(
    accountLi,
    switchAccount,
    signout,
    signoutAll,
    forget,
    settings,
    '/legal/$LANG/terms.md'
  ),
  offEmail = setEmail(loginEmail),
  offWatch = onAuth(renderUser, showError),
  user = await authOpen()

if (user) {
  const [, name] = user
  showName(name)
}
```

## Paramètres des comptes

Le menu d'opération du compte actuel et des autres comptes déjà connectés peut afficher « Paramètres ». Un clic ouvre les informations du compte sélectionné dans la même couche contextuelle, tout en conservant l'identité actuellement connectée. Le lien en haut à gauche renvoie à la liste, et le bouton de fermeture en bas ferme la fenêtre contextuelle. Les comptes déconnectés n'ont pas d'accès aux paramètres.

`settings(dom, uid, refresh, onBack)` monte la configuration selon l'ID utilisateur et renvoie une fonction de désinstallation. Une page de configuration personnalisée appelle `onBack()` pour revenir à la liste des comptes. Après la sauvegarde réussie des informations, appelez `refresh()` pour mettre à jour la liste des comptes. En utilisant [UserConf](https://webc.site/zh/ui/UserConf), vous pouvez ajouter successivement un avatar, un nom d'utilisateur, plusieurs adresses e-mail, plusieurs numéros de téléphone, un mot de passe et des champs personnalisés. La démo utilise le code de vérification `123456` et le mot de passe d'origine `demo`. Les modifications ne sont conservées que sur la page actuelle.

## Que renvoie une connexion réussie

Après une connexion réussie par e-mail et mot de passe, téléphone et mot de passe, code SMS ou authentification tierce, `[uid, name]` est renvoyé. L'inscription suivie d'une connexion et la commutation de compte renvoient également ces deux valeurs. `uid` est l'ID utilisateur entier positif attribué par le serveur, et `name` est la chaîne du pseudonyme. L'interface affiche le pseudonyme, tandis que les opérations sur les comptes utilisent toujours `uid`.

- `loginEmail(email, password)` renvoie `[1, 'Mira']` en cas de succès.
- `loginPhone(phone, password)` et `loginSms(phone, code)` renvoient tous deux `[4, 'Noah']` lorsqu'ils connectent le même compte.
- `authorize(type_id, uid)` renvoie, par exemple, `[1042, '林夏']` lorsqu'une authentification via WeChat réussit.

Ce sont des données de démonstration. Tous les rappels du backend peuvent renvoyer directement le résultat ou un Promise qui le résout. En cas de connexion réussie, le serveur doit avoir établi une session ; la requête suivante à `accountLi()` pourra lire le même `uid` et le même `name`, et l'état de cette ligne sera `CURRENT`.

## Que renvoie la liste des comptes

`accountLi()` renvoie un tableau de lignes de comptes, chaque ligne ayant le format `[uid, name, state, method, account?, avatar?]`. En l'absence d'enregistrements, `[]` est renvoyé. En cas d'échec de la requête, une erreur est levée et l'interface propose de réessayer.

```js
const rows = [
  [1042, 'Lin Xia', CURRENT, 15, '', '/avatars/xia.webp'],
  [4, 'Noah', SIGNIN, SMS, '+8613800000000'],
  [1, 'Mira', EXITED, EMAIL, 'mira@example.com', '/avatars/mira.webp']
]
```

- `uid` et `name` sont identiques aux résultats de connexion. Chaque utilisateur occupe une ligne. Lorsqu'un même numéro de téléphone passe d'une connexion par mot de passe à une connexion par SMS, le `method` de la ligne d'origine est mis à jour.
- `state` indique l'état du compte. `CURRENT` (2) correspond au compte actuel, `SIGNIN` (1) aux autres comptes déjà connectés, et `EXITED` (0) aux comptes déconnectés. Une seule ligne peut être le compte actuel.
- `method` est le numéro du mode de connexion. L'e-mail est `EMAIL` (1), le téléphone avec mot de passe est `PHONE` (5), et le SMS est `SMS` (4). Pour les connexions tierces, indiquez directement l'ID de la plateforme défini dans `setProvider`.
- `account` est la chaîne de l'e-mail ou du numéro de téléphone, utilisée pour l'affichage dans la liste et le remplissage automatique lors d'une nouvelle connexion. Le numéro de téléphone conserve l'indicatif régional et le zéro initial. Lorsque le compte et le pseudonyme sont identiques, il n'est affiché qu'une seule fois.
- `avatar` est l'adresse optionnelle d'une image d'[avatar](https://webc.site/zh/ui/Avatar). Pour les comptes tiers avec un avatar, la cinquième colonne est laissée vide ; sans avatar, la ligne peut se terminer directement à la quatrième colonne. Si aucune adresse n'est transmise ou si le chargement échoue, ni l'avatar, ni la première lettre du pseudonyme, ni l'image de remplacement ne sont affichés. L'avatar se trouve à la fin de la ligne, et celui des comptes déconnectés s'affiche en gris.

Par exemple, dans `[1042, 'Lin Xia', CURRENT, 15]`, `1042` identifie l’utilisateur et `15` identifie WeChat. Le backend ne renvoie que l’ID de la plateforme ; la liste et le bouton de connexion utilisent le même nom de plateforme, défini dans `setProvider`, qui s’affiche sous son nom chinois en chinois et sous « WeChat » en anglais. L’interface n’affiche ni l’ID utilisateur ni l’ID de la plateforme.

## Commutation, déconnexion et suppression

- `switchAccount(uid)` bascule vers un compte déjà connecté ou ouvre le compte actuel ; en cas de succès, `[uid, name]` est renvoyé.
- `signout(uid)` déconnecte un compte ; en cas de succès, `ACCEPTED` est renvoyé, la ligne est conservée et son état passe à `EXITED`.
- `signoutAll()` déconnecte tous les comptes locaux ; en cas de succès, `ACCEPTED` est renvoyé et tous les enregistrements sont conservés.
- `forget(uid)` supprime de la liste locale l'enregistrement d'affichage d'un compte déjà déconnecté ; en cas de succès, `ACCEPTED` est renvoyé. L'utilisateur peut toujours se reconnecter.

La valeur de `ACCEPTED` est `1`. Si l'une de ces opérations est refusée, `REJECTED` (0) est renvoyé ; en cas d'exception, une erreur est levée. Pendant l'opération, une animation [Load](https://webc.site/zh/ui/Load) s'affiche à la place du bouton. En cas de succès, la liste est rechargée ; en cas d'échec, une nouvelle tentative est autorisée.

La fermeture de la fenêtre contextuelle met uniquement fin à l'attente de l'interface. Les opérations déjà soumises — connexion, inscription, réinitialisation du mot de passe, commutation, déconnexion et suppression — se poursuivent. Une fois la modification de session validée, Auth actualise la liste des comptes toujours abonnés et notifie les autres onglets. Seul le rappel `send` pour l'envoi de codes de vérification accepte un `AbortSignal`.

## Activation à la demande des modes de connexion

Configuration par canal, effectuée une seule fois. En cas d'échec de la vérification de connexion, renvoie `REJECTED` (0) ; en l'absence de compte inscrit, renvoie `NOT_REGISTERED` (-1) ; une exception est levée en cas d'erreur de requête. Les constantes sont toutes importées depuis `./ui/Auth/_.js`.

```js
const offEmail = setEmail(loginEmail, sendEmail, resetEmail, signupEmail),
  offSms = setSms(loginSms, loginPhone, sendSms, resetPhone, signupPhone),
  offProvider = setProvider(authorize, providers)
```

- `setEmail(loginEmail, send?, reset?, signup?)` Active la connexion par mot de passe de l'adresse e-mail.
- `setSms(loginSms, loginPhone, send, reset?, signup?)` Configure de manière unifiée la connexion par SMS et par mot de passe téléphonique.
- Avec uniquement le mot de passe téléphonique, appeler `setSms(undefined, loginPhone)`. Avec uniquement les SMS, appeler `setSms(loginSms, undefined, sendSms)`. La page de connexion utilise [TabLine](https://webc.site/zh/ui/TabLine) pour basculer entre les canaux. Lorsque les deux méthodes de connexion par téléphone sont activées, le basculement se fait via le [DropChoice](https://webc.site/zh/ui/DropChoice) adjacent à « Connexion par téléphone ». Le titre reste inchangé ; la flèche indique la méthode active. Le numéro de téléphone est conservé ; le mot de passe et le code de vérification sont effacés.
- Une nouvelle configuration remplace l'ensemble du canal. Appeler `offEmail()`, `offSms()` ou `offProvider()` permet de désenregistrer respectivement chaque groupe de callbacks.

## Indicatif téléphonique

La connexion par mot de passe téléphonique, par SMS, l'inscription et la réinitialisation du mot de passe partagent [InputPhone](https://webc.site/zh/ui/InputPhone). Il est possible de saisir un indicatif, un nom de région ou un code pays à deux chiffres pour filtrer, ou de coller un numéro complet dans le champ téléphone. Le changement de méthode de connexion ou de langue de l'interface conserve le numéro et l'indicatif déjà saisis.

Auth appelle `setName('auth')` et stocke le dernier numéro de téléphone, indicatif et région saisis dans le localStorage local sous `webc:phone:auth`. Synchronisation entre les onglets de même origine ; les mots de passe et codes de vérification ne sont pas conservés. Lors de la réconnexion d'un compte spécifique, ce compte est pré-rempli en priorité. En l'absence d'enregistrement, l'indicatif par défaut est déduit de la langue de l'interface. L'effacement du numéro de téléphone conserve l'indicatif. D'autres utilisateurs d'un appareil partagé peuvent également voir le numéro enregistré.

Tous les callbacks téléphoniques reçoivent une chaîne préfixée d'un signe plus et de l'indicatif. Par exemple, en sélectionnant +86 et en saisissant `13800000000`, l'envoi appelle `sendSms(SMS, '+8613800000000', signal)` et la vérification appelle `loginSms('+8613800000000', '123456')`. La liste des comptes utilise également ce format pour le pré-remplissage. Le changement d'indicatif efface le code de vérification ; le retour au numéro d'origine reprend le compte à rebours de renvoi initial.

## Inscription et réinitialisation du mot de passe

E-mail et téléphone partagent le format de callback suivant. `account` est l'adresse e-mail ou le numéro de téléphone du canal actuel ; `code` est la chaîne du code de vérification avec les zéros initiaux conservés. En cas d'échec de la vérification, renvoie `REJECTED` ; une exception est levée en cas d'erreur de requête.

- `send(kind, account, signal)` renvoie en cas de succès le nombre de secondes avant le prochain envoi autorisé. La démonstration renvoie `60` par défaut ; en production, le nombre de secondes retourné par le serveur fait foi. `kind` est la connexion par SMS `SMS` (4), l'inscription `SIGNUP` (2) ou la réinitialisation du mot de passe `RESET` (3). [InputCode](https://webc.site/zh/ui/InputCode) gère les compteurs séparément par usage, canal et compte ; le bouton d'envoi est désactivé pendant l'envoi et pendant le compte à rebours.
- `reset(account, newPassword, code)` renvoie `ACCEPTED` en cas de succès. Ce canal nécessite à la fois la configuration de l'envoi de code de vérification et de la connexion par mot de passe. En cas de succès, retour à la page de connexion par mot de passe de ce canal.
- `signup(account, name, password, code)` enregistre et connecte, renvoyant `[uid, name]` en cas de succès. Ce canal nécessite la configuration de l'envoi de code de vérification. Lorsque la connexion renvoie `NOT_REGISTERED`, le processus d'inscription est déclenché. Lorsque seule l'inscription est activée, appeler `setEmail(loginEmail, send, undefined, signup)`.
- Au clic sur Inscription ou Réinitialiser le mot de passe, l'entrée est déterminée par le canal disponible pour l'opération en cours. Si les deux sont pris en charge, sélectionner d'abord un numéro de téléphone ou une adresse e-mail ; s'il n'y en a qu'un, le remplir directement ; si aucun canal n'est disponible, masquer l'entrée. Au retour à la page de sélection, l'adresse e-mail et le numéro de téléphone sont conservés séparément. Le champ mot de passe réutilise [InputPassword](https://webc.site/zh/ui/InputPassword).
- Lorsqu'un `agreementUrl` est fourni, « Accord utilisateur » s'affiche sous le bouton d'inscription. Au clic, le document s'ouvre via [BoxMd](https://webc.site/zh/ui/BoxMd) ; `$LANG` dans l'URL est remplacé par la langue courante. La fermeture de l'accord conserve le formulaire original et le compte à rebours du code de vérification. L'omission de l'URL masque la ligne entière.

## Connexion via un tiers

`setProvider(authorize, provider_li)` affiche les plateformes dans l'ordre de la liste. Le callback d'autorisation est `authorize(type_id, uid)`.

- Au clic sur le bouton d'une plateforme, `uid` vaut `0`. Lors de la réautorisation depuis un compte déconnecté, transmettre l'ID utilisateur numérique de cette ligne pour distinguer plusieurs comptes sur la même plateforme.
- Une autorisation réussie renvoie `[uid, name]`. Par exemple, lorsque l'utilisateur « Lin Xia » se connecte via WeChat, la ligne principale affiche « Lin Xia » et la ligne secondaire affiche « WeChat ».
- Si l'utilisateur annule l'autorisation, effectuer simplement un `return` ou renvoyer `null`. La fenêtre conserve la page d'origine, le contenu saisi et les indications initiales ; le réessai est possible. Seul un retour explicite de `NOT_REGISTERED` déclenche le processus d'inscription selon la configuration.
- L'ID de type de la plateforme correspond à `method` dans l'enregistrement de compte côté serveur ; utiliser des entiers positifs distincts qui évitent `1` à `5`.

```js
const offProvider = setProvider(authorize, [
  ['Compte d'entreprise', 'CompanyLogin', 21],
  ['Partenaire', 'PartnerLogin', 22]
])
```

Chaque ligne est au format `[nom d'affichage, classe CSS, ID de type]`. Les icônes utilisent des images de fond SVG. La même classe CSS est appliquée au bouton en ligne de [DropBar](https://webc.site/zh/ui/DropBar) et au panneau contextuel de [DropGrid](https://webc.site/zh/ui/DropGrid).

```css
.CompanyLogin > .Ico { background-image: url('./svg/company.svg') }
.PartnerLogin > .Ico { background-image: url('./svg/partner.svg') }
```

`./ui/Auth/providers.js` fournit une liste d'exemple de neuf plateformes et importe les styles associés. Vous pouvez sélectionner, trier et modifier les identifiants de type selon vos besoins métier. Pour une personnalisation complète, il suffit d'importer `setProvider` et de fournir vos propres styles.

## Sessions et synchronisation

- `onAuth(renderUser, showError?)` interroge le compte lors du premier abonnement, puis transmet l'identifiant utilisateur courant et la liste à `renderUser(uid, rows)`. En l'absence de compte courant, l'identifiant est `0`. En cas d'échec de l'interrogation, seul `showError(error)` est appelé. Les deux callbacks ne nécessitent pas de valeur de retour.
- `setBroadcast('app:auth')` active la synchronisation entre onglets de même origine. Le canal ne transmet que des notifications de rafraîchissement ; chaque page interroge les comptes elle-même. Après une modification de session ailleurs dans l'application, appelez `await authRefresh()`. Celle-ci attend la fin du rafraîchissement courant ; la liste est livrée via `onAuth`.
- `init`, `onAuth` et chaque `setXxx` renvoient une fonction de nettoyage indépendante. En quittant la page, appelez `offWatch()` pour vous désabonner. En changeant d'application, appelez `offAccounts()`, `offEmail()`, etc. pour libérer les configurations.
- Pour des instances de connexion isolées, utilisez l'export nommé `authBind(methods, providerLi, renderAvatar = Avatar, phone_name = 'auth')`. `methods(channel)` renvoie le tableau de callbacks du canal en question, `providerLi()` renvoie `[fonction d'autorisation, liste de plateformes]`, `renderAvatar` rend l'avatar du compte, et `phone_name` est le nom du brouillon du numéro de téléphone. Renvoie une instance indépendante `[init, onAuth, authRefresh, setBroadcast, Auth, authDialog]` ; l'export par défaut du module partage l'instance au niveau de l'application avec `setEmail`, `setSms` et `setProvider`.

## Modales et intégration embarquée

`authOpen(dom?)` est déjà liée à [Box](https://webc.site/zh/ui/Box), montée par défaut sur le nœud racine de la page. En cas de connexion ou de bascule réussie, renvoie `[uid, name]` ; en cas de fermeture, annulation ou d'initialisation non effectuée, renvoie `false`. Restaure le focus après fermeture. Pour fermer manuellement la modale au déchargement de la page, appelez `const [result, close] = authDialog(dom)` et utilisez `await result` pour obtenir le même résultat.

Pour une utilisation intégrée, utilisez l'export par défaut `Auth`. Appelez `const unmount = Auth(dom, onDone)` pour monter ; en cas de succès, le callback facultatif `onDone([uid, name])` s'exécute. En quittant la page, appelez `unmount()`.

## Affichage automatique de la modale quand une requête exige une connexion

Exécutez `webc add api` et appelez [init(url)](https://webc.site/zh/ui/api) à l'entrée de l'application. La configuration par défaut gère `NeedSignin` via [Auth.hix](https://webc.site/zh/ui/Auth.hix). Les requêtes concurrentes partagent une modale ; chaque requête conserve son erreur d'origine. Après connexion, c'est la couche métier qui décide de la reprise. Si vous n'utilisez qu'une boîte de connexion autonome, aucune configuration RPC n'est nécessaire.

Lors de la liaison du RPC de connexion généré à l'interface de compte, conservez la valeur de retour d'origine. L'interface de connexion doit autoriser les appels de visiteurs.

```js
setEmail(loginRpc)
```

## Comptes et mots de passe de démonstration

La démonstration ne se connecte à aucun service réel ; ne saisissez aucun mot de passe réel. Cliquez sur « Réinitialiser la démo » pour restaurer les comptes initiaux.

- Mira · `mira@example.com` · mot de passe `demo` · compte courant
- Kai · `kai@example.com` · mot de passe `demo` · connecté, cliquez pour basculer
- Alex · `demo@example.com` · mot de passe `demo` · déconnecté, cliquez pour vous reconnecter
- Sur la page de connexion par e-mail, saisissez `new@example.com` et un mot de passe de démonstration quelconque, puis sélectionnez « S'inscrire par e-mail » après soumission ; l'adresse est pré-remplie, le nom d'affichage et le mot de passe sont à votre convenance. Pour la connexion par téléphone, sélectionnez +86 et saisissez `13800000000`, mot de passe `demo` ; vous pouvez aussi basculer sur la connexion par SMS. Le code de vérification de démonstration pour l'inscription, la réinitialisation du mot de passe et la connexion par SMS est `123456`. Pendant l'envoi, seule une animation Load est affichée ; le bouton d'envoi est désactivé pendant l'envoi et durant le compte à rebours de 60 secondes. Après un envoi réussi, le bouton affiche « Code envoyé » et les secondes restantes ; le champ de saisie reste disponible.
- La connexion par compte tiers propose Google, Apple, GitHub, Microsoft, WeChat, Telegram, Discord, GitLab et Facebook. Cliquez sur la flèche déroulante pour découvrir d'autres méthodes de connexion. L'utilisateur de démonstration WeChat est « Lin Xia ». Changer de langue ne modifie que les noms d'affichage des plateformes. Toutes les autorisations sont simulées localement.

## Synchronisation multi-onglets

Ouvrez deux pages de démonstration dans le même navigateur et affichez la liste des comptes sur chacune. Basculez sur Kai dans la première page ; le compte courant de la deuxième page sera synchronisé en tête. Essayez ensuite de vous déconnecter ou de supprimer un compte. Les formulaires de connexion et d'inscription en cours de saisie conservent les données saisies.

La démonstration utilise le stockage local de même origine pour simuler le backend ; la liste des comptes ne partage que les identifiants numériques, l'état de connexion et la méthode de connexion. Le numéro de téléphone utilise `webc:phone:auth-demo` séparément ; cliquez sur « Réinitialiser la démo » pour l'effacer. Le nom d'affichage et le mot de passe ne sont conservés que dans la mémoire de la page courante ; les autres pages affichent les comptes créés localement sous « Utilisateur de démo ». En production, configurez le canal de diffusion avec `setBroadcast`.

## Connexion et gestion des comptes

- Le compte courant est toujours placé en tête. Cliquez sur une ligne de compte ou sur la flèche vers la droite pour accéder à ce compte. Cliquez sur un compte déconnecté pour vous y reconnecter.
- Sur ordinateur, en survolant une ligne de compte ou en la focalisant au clavier, les boutons d'action s'affichent à la place de l'avatar. Sur les appareils tactiles, les boutons d'action sont toujours visibles. Cliquez sur le triangle déroulant à droite du compte et sélectionnez « Se déconnecter » pour vous déconnecter de ce compte. Cliquez sur l'icône de corbeille pour supprimer l'historique d'affichage d'un compte déconnecté.
- « Tout déconnecter », situé en bas à droite de la liste, déconnecte tous les comptes de cet appareil en conservant les enregistrements. Après déconnexion totale, seul « Ajouter un compte » s'affiche.
- Lorsque le nombre de comptes est élevé, la liste occupe au maximum 40 % de la hauteur de la fenêtre ; faites défiler avec la molette, le tactile ou la barre de défilement.
- Cliquez sur « Ajouter un compte » à gauche pour accéder au formulaire de connexion ; cliquez sur la flèche de retour en haut à gauche pour revenir à la liste des comptes. Lorsque l'inscription ou la réinitialisation propose deux méthodes, la flèche de retour du formulaire renvoie d'abord à la page de sélection, puis à la méthode de connexion d'origine. En revenant de l'inscription après une bascule depuis la connexion par SMS, le numéro de téléphone est conservé et le code de vérification est effacé.
- Les boutons de connexion par tiers sont disposés sur une ligne selon la largeur disponible. En cas d'espace insuffisant, cliquez sur « Plus de méthodes de connexion » pour déplier le panneau d'icônes, utilisez les flèches directionnelles pour sélectionner une plateforme et appuyez sur Entrée pour vous connecter.
- La connexion par e-mail et par téléphone sont interchangeables. Lors du basculement, l'adresse e-mail et le numéro de téléphone sont conservés, tandis que le mot de passe et le code de vérification sont effacés. Après une réinitialisation réussie du mot de passe, retour à la connexion par mot de passe du canal concerné.
