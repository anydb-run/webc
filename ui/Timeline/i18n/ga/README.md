# Náigheal nascleanúna amthrátha cártaí dátaí grúpáilte de réir bliana

Liosta cártaí dátaí grúpáilte de réir bhliana do liostaí alt blag agus do logaí leagain; ar an deisce, is barra taobh shéasta é, ach ar scáileán caol (`<= 860px`) ísleoidh sé go gnáthliosta ar leithead an leathanaigh; tacaíonn sé le renderáil CSR agus le hiodráitiú statach SSG.

## Sampla úsáide

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blag',
  [['2026', [['Foilsiú innill', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// Hiodráitiú céimnitheach ar an DOM shatach (scagaire anuasach lipéad a shuiteáil)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Paraiméadair agus aschur

- Onnmhairt réamhshocraithe `Timeline(dom, title, group_li, onPick, extraRender)`: ar a dtugtar `{ setGroups, setActive, setTitle, unmount }` ar ais
- Onnmhairt ainmnithe `timelineHydrate(root)`: hiodraíonn sé an roghchlár anuasach `.TagFilter` a rugadh díreach ó SSR go `ui/TagFilter`; de réir `data-tag` an chairte, cuirtear cártaí neamhchomhréireacha agus grúpaí bliain folmha i bhfolach; ar a dtugtar feidhm dhíshuiteála ar ais
