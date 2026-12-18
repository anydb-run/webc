# Co-phàirt soilleir tèarainte airson Markdown a thaisbeanadh

Tha e a' taisbeanadh teacsa Markdown mar nòd rèiteachaidh air clàr gun chrìoch, a' sgrios phròtacalan ceangail chunnartach agus a' cur blocaichean-còda `Code` agus putanan lethbhreac a-steach.

## Eisimpleir cleachdaidh

```js
const [setMd, unmount] = Md(host, '# Tiotal\n\nSusbaint phrìomhail')
```

## Paramadairean agus às-tharraingean

- Às-tharraing àbhaisteach `Md(dom, md_text)`: Cuiridh e an còmhdach sgrìobhainn air dòigh agus tilleidh e `[setMd, unmount]`
- Às-tharraing ainmichte `mdSplit(md_text)`: Togaidh e an ciad loidhne `# ` mar ro-ràdh agus tilleidh e `[brief, body]`
- Às-tharraing ainmichte `mdRender(host, md_text)`: Taisbeanaidh e an susbaint gu dìreach air an nòd ainmichte agus tilleidh e gnìomh glanaidh
- Export le ainm `mdHydrate(root)`: cuir còmhdach gu fèin-obrachail timcheall air bloighean-còd `pre.MdCode` airson renderadh statach, cuir putan `Copy` air dòigh airson copachadh, agus till an gnìomh dì-cheangail
