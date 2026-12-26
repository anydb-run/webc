# Barre d'onglets à soulignement court

Exécutez `webc add TabLine`. Convient pour basculer entre plusieurs vues dans la même zone, par exemple « Lectures récentes » et « Mes favoris ». L'onglet actif est identifié par un texte foncé et un soulignement court. Si vous avez besoin d'un panneau de contenu intégré ou de conserver la sélection, utilisez [Tab](https://webc.site/zh/ui/Tab).

```js
import TabLine from './ui/TabLine/_.js'

const [init, setVal, unmount] = TabLine(host, ['recent', 'saved'], 'recent', showList)
init('Historique de lecture', ['Lectures récentes', 'Mes favoris'])
```

- `TabLine(dom, value_li, active_val, onChange)` monte les onglets dans l'ordre ; les valeurs peuvent être numériques ou textuelles. La page gère le rendu du contenu initial.
- `init(title, label_li)` définit en une seule fois le nom d'accessibilité de la barre d'onglets et le libellé de chaque élément. À appeler à nouveau lors d'un changement de langue, il conserve l'élément sélectionné et le focus.
- Cliquez ou utilisez les touches fléchées gauche/droite pour basculer entre les onglets ; `Home` et `End` déplacent la sélection au premier ou au dernier onglet. Lorsque la valeur sélectionnée change, `onChange(value, keyboard)` est appelé ; aucun retour n'est requis. `keyboard` indique que le changement a été effectué via les touches fléchées ou Home/End, ce qui est utile pour restaurer le focus après la reconstruction d'un formulaire.
- `setVal('saved')` déclenche un changement actif ; `setVal('saved', false)` ne synchronise que l'état de sélection. Appelez `unmount()` avant de quitter la page.

[Auth](https://webc.site/zh/ui/Auth) combine ce composant avec [DropChoice](https://webc.site/zh/ui/DropChoice). La connexion par mot de passe mobile et par SMS partagent le même onglet, et le menu déroulant indique la méthode en cours.
