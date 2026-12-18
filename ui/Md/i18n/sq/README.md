# Komponent i lehtë dhe i sigurt për renderimin e Markdown

Renderon tekstin Markdown si nyje tipografike kanavacë pa ndërprerje, filtron protokollet e rrezikshme të lidhjeve dhe integron blloqe kodi `Code` me buton kopjimi.

## Shembull përdorimi

```js
const [setMd, unmount] = Md(host, '# Titull\n\nPërmbajtja kryesore')
```

## Parametrat dhe eksportet

- Eksporti i parazgjedhur `Md(dom, md_text)`: monton enën e dokumentit dhe kthen `[setMd, unmount]`
- Eksporti me emër `mdSplit(md_text)`: nxjerr rreshtin e parë `# ` si përmbledhje dhe kthen `[brief, body]`
- Eksporti me emër `mdRender(host, md_text)`: renderon drejtpërdrejt përmbajtjen në nyjen e caktuar dhe kthen funksionin e pastrimit
- Emërtimi i eksportit `mdHydrate(root)`: për blloqet e kodit `pre.MdCode` të renderuara statikisht, mbështjell automatikisht një kontejner dhe bashkon butonin e kopjimit `Copy`, duke kthyer funksionin e çinstalimit
