# Composant léger et sécurisé de rendu Markdown

Rend le texte Markdown en nœuds de mise en page intégrés à la toile, filtre les protocoles de lien dangereux et intègre des blocs de code `Code` ainsi que des boutons de copie.

## Exemple d'utilisation

```js
const [setMd, unmount] = Md(host, '# Titre\n\nContenu principal')
```

## Paramètres et exports

- Export par défaut `Md(dom, md_text)` : monte le conteneur de document et renvoie `[setMd, unmount]`
- Export nommé `mdSplit(md_text)` : extrait la première ligne `# ` comme résumé, renvoie `[brief, body]`
- Export nommé `mdRender(host, md_text)` : rend directement le contenu dans le nœud spécifié et renvoie la fonction de nettoyage
- Nommer et exporter `mdHydrate(root)` : envelopper automatiquement les blocs de code `pre.MdCode` destinés au rendu statique dans un conteneur et y attacher un bouton de copie « Copy », puis renvoyer la fonction de désinstallation.
