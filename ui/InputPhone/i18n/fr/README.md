# Champ de saisie de numéro de téléphone avec recherche par code de pays ou de région

Utilisez [SelectSearch](https://webc.site/zh/ui/SelectSearch) pour filtrer par code de zone, nom de la région dans la langue actuelle, nom anglais ou code de région à deux chiffres. Utilisez les flèches haut et bas pour sélectionner, la touche Entrée pour confirmer et Échap pour annuler. Vous pouvez également coller un numéro complet avec le signe plus dans le champ du numéro de téléphone.

```js
const phone = InputPhone(form)
phone.init('Numéro de téléphone')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('Numéro de téléphone', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- Le troisième paramètre de `InputPhone(dom, value = '', selected = '')` spécifie la région et le code de zone. La valeur initiale peut être un numéro local ou un numéro complet commençant par + ; le numéro complet est découpé selon le plus long code de zone.
- `init(label, hint?)` met à jour sur place l'étiquette et l'indice du numéro de téléphone. Lors du changement de langue de l'interface, le nom de la région est mis à jour par `Intl.DisplayNames` du navigateur.
- `input` est le champ de saisie du numéro local. Le changement de code de zone déclenche également l'événement `input` de ce champ.
- `number()` renvoie la chaîne du numéro avec le signe plus et le code de zone, en supprimant les espaces, parenthèses et tirets, mais en conservant les zéros initiaux. Elle renvoie une chaîne vide si le code de zone est invalide, si le numéro local est vide, s'il contient des caractères non numériques ou si le total dépasse 15 chiffres. Les règles de numérotation locales sont validées par le service concerné.
- `selection()` renvoie un identifiant d'option composé du code de région et du code de zone, par exemple `CA+1`. En le repassant lors d'un remontage, il est possible de distinguer les régions partageant le même code de zone.
- `preference()` renvoie l'identifiant de la région sélectionnée ; lors de la déduction automatique, il renvoie une chaîne vide. En le repassant lors d'un remontage, il est possible de conserver le comportement de correspondance automatique.
- `unmount()` ferme la liste déroulante, détache les liaisons de stockage et supprime les nœuds, écouteurs et abonnements linguistiques.

## Code de zone par défaut et mémorisation locale

Si aucun numéro ni région initiaux ne sont spécifiés, le système lit en priorité l'enregistrement portant le même nom. En l'absence d'enregistrement, il utilise la langue actuelle `LANG` de [$i18n](https://webc.site/zh/ui/$i18n) et déduit la région la plus courante via [country](https://webc.site/zh/ui/country). Par exemple, `zh` sélectionne +86, `zh-TW` sélectionne +886, `ja` sélectionne +81. Si la région n'est pas dans la liste des SMS, +86 est utilisé. Seul un champ de saisie vide et non modifié suit le changement de langue pour le code de zone par défaut.

Par défaut, le stockage local n'est ni lu ni écrit. Après l'appel de `setName('checkout')`, le `name` du champ de saisie est `checkout` et les dernières région, code de zone et numéro local saisis sont enregistrés dans `webc:phone:checkout` via [storeBind](https://webc.site/zh/ui/storeBind). Les instances portant le même nom sont synchronisées entre les pages et onglets de la même origine. Les champs indépendants tels que destinataire et contacts doivent utiliser des noms différents.

Effacer le numéro conserve le code de zone. L'appel à `setName('')` arrête la synchronisation tout en conservant la valeur actuelle et les enregistrements existants. Les numéros sont stockés en clair dans le navigateur ; cette fonction doit être activée avec prudence sur les appareils partagés.

## Sources des codes de zone

Les codes de zone sont compilés à partir des [codes de téléphonie internationale d'Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes) et complétés par le [code +599 des Caraïbes néerlandaises](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26) figurant dans la [liste des destinations de SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland). La liste est stockée localement ; la portée réelle des envois dépend de l'activation du service de messagerie.
