# Comhpháirt éadrom sábháilte do rindreáil Markdown

Rindreáiltear téacs Markdown mar nód leagan amach gán-ual ar ghanvás, scagtar prótacail naisc contúirteacha agus cuirtear bloic `Code` agus cnaipe cóipeála isteach.

## Sampla úsáide

```js
const [setMd, unmount] = Md(host, '# Teideal\n\nTéacs príomha')
```

## Paraiméadair agus Aschruithe

- Aschur réamhshocraithe `Md(dom, md_text)`: nascann sé coimeádán doiciméid agus filleann sé `[setMd, unmount]`
- Aschur ainmnithe `mdSplit(md_text)`: tógann sé an chéad líne `# ` mar achoimre agus filleann sé `[brief, body]`
- Aschur ainmnithe `mdRender(host, md_text)`: rindreáiltear an t-ábhar go díreach chuig an nód sonraithe agus filleann sé feidhm ghlanacháin
- `mdHydrate(root)` a onnmhú: do bhlocanna cód `pre.MdCode` a thaispeántar go statach, cuir coimeádán timpeall orthu go huathoibríoch agus cuir cnaipe cóipeála `Copy` le feiceáil; fill ar fheidhm díshuiteála
