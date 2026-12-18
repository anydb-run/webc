# WebC

Comhpháirteanna gréasáin fheidhmeacha íonshimplí, ilteangachas ag an am compairt gan chostas oibríochta ar bith, agus inneall staiticiúil HTML + oileán dinimiciúil do ghrúpa suíomhanna.

## Príomhdhearadh

- Gan chomhtháthú fráma oibríochta ar bith: ní easpórtálann comhpháirteanna ach feidhmeanna glana `(dom, ...args) => unmount`, ag rialú an DOM dhúchasach go díreach trí phrimitíveanna grinn `$`
- Macrón `$i18n` ag an am compairt: le linn an chéim tógála, comhcheanglaítear téacs ilteangach go díreach le haicmeanna uimhriúla agus le pacáistí teanga roinnte de réir riachtanais, gan chostas cúlphointe scaipthe ar bith
- Slabhra dháilte gan spleáchas ar bith: cruthaíonn `webc dl` agus `webc pub` foinse chomhpháirteanna nach gá a shuiteáil trí npm, agus is féidir iad a tharrnú go díreach trí URL ESM sa bhrabhsálaí nó a chóipeáil go háitiúil
- Staiticiúil ar dtús, oileáin dhinimiciúla (SSG + Oileáin): aschuirtear doiciméid lárnúla, nascleanúna, catalog chomhpháirteanna agus foirmleanna MathML mar HTML iomlán semánta ag an am tógála; feabhsaítear cuardach, malartú teanga, cóipeáil cód agus sandbox chomhpháirteanna go céimnitheach trí oileáin éadroma

> [!TIP]
> Rith `bun dev` sa chríochchomhad chun an suíomh seo a réamhshmir in amlín ag `http://127.0.0.1:3000`; tacaítear le nuashonrú te do `.md`, `.pug` agus `.nt`.

## Tús tapa

```sh
bun dev
bun site --ext .html --preview
```
