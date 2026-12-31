# Lestu Markdown í sprettiglugga

Keyrðu `webc add BoxMd` til að sýna notendasamninga, hjálparhandbækur og upplýsingarsíður. Þegar kallað er á það skal senda slóð að Markdown-skjali.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)` endurnýtir [Box](https://webc.site/zh/ui/Box) og [Md](https://webc.site/zh/ui/Md). Sem sjálfgefin stilling er íhluturinn festur við rótarsniðmát síðunnar og áherslan er endurheimt við lokun. `await BoxMd(url)` skilar `false`. Sprettglugginn er eingöngu til lesturs og lokun hans skráir enga samþykki.

- Íhluturinn sendir `GET`-beiðni á slóð skjalsins og þjónninn skilar Markdown-textanum beingi við góðan árangur. Íhluturinn les efniviðinn með `Response.text()`. Við nettruflanir eða svör sem eru ekki 2xx birtist endurtilraunartakki.
- `$LANG` í slóðinni er skipt út fyrir núverandi tungumál, til dæmis `/legal/zh/terms.md`. Þegar tungumáli er skipt um innan sprettigluggans er skjalið hlaðið nýtt og fyrri beiðnin er stöðvuð.
- Fyrsta fyrsta stigs fyrirsögn skjalsins birtist fyrir ofan efniviðinn. Lækkandi tenglar og myndir miða við geymsluslóð skjalsins.
- Sprettglugginn tekur að hámarki 76% af hæð sjárýmis og rúllusvæði efnisins að hámarki 68%. Stutt skjal þjappast að efninu en langt skjal er rullað með sýndarrúlnum í [Scroll](https://webc.site/zh/ui/Scroll), sem styður drátt, hjólrullu og snertingu.
- Þegar sprettiglugginn er opnaður birtist [Load](https://webc.site/zh/ui/Load) samstundis, en skjalið er sótt og sýningar- og rúlluíhlutarnir hlaðnir eftir þörfum. Ef hleðslan mistekst má reyna aftur. Með því að ýta á `Esc` er aðeins lokað efsta sprettiglugganum. Ef þarf að loka honum handvirkt skal nota nafngreint útflutningið `mdDialog(url, dom?)`, sem skilar `[result, close]`. Kallaðu á `close()` til að loka sprettiglugganum og `await result` til að bíða eftir að sprettiglugginn lýkur.
