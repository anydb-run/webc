# Leichte, sichere Markdown-Rendering-Komponente

Renderet Markdown-Text zu nahtlos in die Canvas-Anordnung integrierten Layout-Knoten, filtert gefährliche Link-Protokolle und bettet `Code`-Codeblöcke mit Kopier-Buttons ein.

## Anwendungsbeispiel

```js
const [setMd, unmount] = Md(host, '# Titel\n\nInhalt')
```

## Parameter und Exporte

- Standardexport `Md(dom, md_text)`: Mountet den Dokumentencontainer und gibt `[setMd, unmount]` zurück
- Benannter Export `mdSplit(md_text)`: Extrahiert die erste Zeile `# ` als Kurzbeschreibung und gibt `[brief, body]` zurück
- Benannter Export `mdRender(host, md_text)`: Rendert den Inhalt direkt in den angegebenen Knoten und gibt die Bereinigungsfunktion zurück
- Benennen und exportieren Sie `mdHydrate(root)`: Automatisch einen Container um statisch gerenderte `pre.MdCode`-Codeblöcke legen und einen „Copy“-Kopier-Button anhängen; die Deinitialisierungsfunktion zurückgeben.
