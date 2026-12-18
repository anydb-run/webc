# Kergekaaluline turvaline Markdowni renderduskomponent

Renderdab Markdowni teksti sujuva lõuendi küljendussõlmeks, filtreerib ohtlikud lingiprotokollid ning lisab `Code` koodiplokid ja kopeerimisnupud.

## Kasutusnäide

```js
const [setMd, unmount] = Md(host, '# Pealkiri\n\nPõhitekst')
```

## Parameetrid ja ekspordid

- Vaikeeksport `Md(dom, md_text)`: kinnitab dokumendikonteinerile ja tagastab `[setMd, unmount]`
- Nimega eksport `mdSplit(md_text)`: eraldab esimese rea `# ` sissejuhatusena ja tagastab `[brief, body]`
- Nimega eksport `mdRender(host, md_text)`: renderdab sisu otse määratud sõlme ja tagastab puhastusfunktsiooni
- Ekspordi funktsioon nimega `mdHydrate(root)`: see ümbritseb staatiliselt renderdatud `pre.MdCode` koodibloki automaatselt konteineriga ja lisab sellele „Copy“ kopeerimisnupu ning tagastab desoleerimisfunktsiooni.
