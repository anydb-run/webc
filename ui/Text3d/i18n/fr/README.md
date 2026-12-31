# Texte 3D multilingue

Le tracé du texte et des symboles est synchronisé : on commence par tracer des lignes diagonales sur l'ébauche, puis on soulève les cales plus basses ainsi que la structure creuse supérieure, plus haute, avant d'injecter la couleur pleine de bas en haut. Lors du refermeture, l'ébauche s'estompe et les lignes diagonales n'apparaissent qu'à l'intérieur des traits de l'ébauche, les espaces intérieurs des caractères restant transparents. Le navigateur gère la police, les ligatures et les retours à la ligne ; pour les textes sur plusieurs lignes, la hauteur de soulèvement est limitée par le bord supérieur effectif des formes des caractères.

Placez simplement un `.Brief` ne contenant que du texte à côté du [logotype 3D](../../../Word3d/i18n/zh/README.md). En utilisation autonome, l'hôte fournit le device, les [paramètres du logotype](../../../wgpu/draft/letter.js) et la boucle de frames.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Avant l'initialisation, inscrire dans `pose` les trois couleurs du dégradé de face et la couleur des parois latérales. À chaque frame, mettre à jour les paramètres puis appeler `draw(progress, force)` ; la progression d'écriture va de 0 à 1. Tout changement de taille, de police ou de texte traduit réveille l'hôte pour une nouvelle mise en page.
- Après soumission du canevas, le nœud de texte original est repris, sans superposer une seconde couche de texte. Appeler `hide()` lorsque l'hôte est invisible ou que les effets dynamiques sont réduits ; appeler `dispose()` lors du démontage. Un texte vide, un contenu multi-nœuds ou un environnement où le canevas ne peut pas être créé conservent la mise en page d'origine.
- [Traits des caractères chinois](../../js/han.js) ne contrôlent que l'ordre d'apparition. Chaque paire de chiffres hexadécimaux représente successivement les coordonnées horizontale et verticale ; un espace indique de lever la plume. Les caractères non configurés se déploient le long du glyphe dans l'ordre de lecture ; les ligatures et les symboles combinatoires conservent la mise en page de la ligne entière.
