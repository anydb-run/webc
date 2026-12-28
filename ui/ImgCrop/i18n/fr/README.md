# Sélectionner la zone de recadrage sur l'image d'origine

Cliquez sur la miniature en haut pour essayer de recadrer l'image d'origine selon cinq rapports d'aspect différents. Lors du changement d'exemple, le cadre de sélection revient au centre de l'image. L'icône de téléchargement en bas permet de sélectionner une image locale.

L'image d'origine s'étend proportionnellement sur toute la largeur de la zone de recadrage. Lorsque la hauteur de l'image dépasse 40 % de la hauteur de la fenêtre, vous pouvez faire défiler pour la visualiser ; sur mobile, glissez vers le haut ou le bas depuis l'extérieur du cadre de sélection. Les boutons d'aperçu et de téléchargement restent toujours situés sous la zone de recadrage.

Faites glisser le cadre de sélection pour en ajuster la position, ou faites glisser l'un de ses coins ou utilisez deux doigts pour en modifier la taille. Cliquez à l'extérieur du cadre pour y déplacer la sélection. L'aperçu en temps réel d'un avatar circulaire s'affiche en bas ; lors de l'exportation, les quatre coins du carré sont conservés.

## Taille minimale de recadrage

Le quatrième paramètre de `ImgCrop(dom, url, onReady?, min_size?)` correspond à la longueur minimale des côtés du cadre de recadrage sur l'image d'origine, exprimée en pixels et passée sous forme d'un entier positif. Par défaut, la valeur est calculée sur la base d'un avatar de 128 px affiché sur un écran 2x, ce qui donne une longueur minimale de 256 pixels. La même norme s'applique à tous les appareils, et la valeur transmise est directement prise en compte.

Par exemple, `ImgCrop(dom, url, undefined, 320)` exige que le cadre de sélection mesure au moins 320 × 320 pixels. Si l'un des côtés de l'image d'origine est inférieur à 320 pixels, l'interface invite à sélectionner une autre image. Pour garantir que l'image exportée de 512 × 512 pixels n'agrandisse pas l'image d'origine, transmettez `512`.

## Enregistrer l'image

Le bouton d'enregistrement se trouve dans le formulaire externe. Lorsque l'utilisateur clique sur Enregistrer, l'appelant récupère ensuite le résultat du recadrage via `file()`.

Une fois l'image d'origine focalisée, utilisez les touches directionnelles pour déplacer le cadre de sélection ; maintenez la touche Maj enfoncée pour effectuer des ajustements au pixel près. Utilisez la touche Plus pour agrandir le cadre et la touche Moins pour le réduire.

```js
const { stage, canvas, file, unmount } = ImgCrop(dom, url, (ready) => {
  save.disabled = !ready
})

const submit = async () => {
  const image = await file()
  if (image) return upload(image)
}
```

- `url` peut correspondre à l'adresse de l'avatar actuel ou à l'adresse temporaire d'un fichier local. Pour les images provenant d'un domaine différent, le service d'images doit autoriser la lecture par la page actuelle via CORS. Cliquez sur l'icône de téléchargement à droite de l'aperçu pour sélectionner à nouveau une image au format JPG, PNG ou WebP.
- `onReady(ready)` est optionnel. Transmettez `false` au début du chargement ou lors du changement d'image. Pendant le décodage de l'image, [Load](https://webc.site/zh/ui/Load) est affiché. `true` n'est transmis qu'une fois les dimensions validées et l'aperçu rendu.
- `stage` affiche l'image d'origine et le cadre de sélection, et reçoit le focus clavier. `canvas` affiche l'aperçu du recadrage.
- `file()` renvoie de manière asynchrone un fichier PNG de 512 × 512 pixels. Il renvoie `null` tant que l'image n'est pas prête. Le composant se charge uniquement du recadrage ; le téléchargement est géré par l'appelant.
- `unmount()` supprime le composant et libère les adresses temporaires générées lors des changements d'image. L'adresse temporaire transmise doit être libérée par l'appelant après la désinstallation.
