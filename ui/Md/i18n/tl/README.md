# Magaan at ligtas na Markdown rendering component

Ini-render ang Markdown text bilang isang seamless na canvas layout node, inii-filter ang mga mapanganib na link protocol, at isinasama ang mga `Code` code block at copy button.

## Mga Pangunahing Punto sa Pag-Integrate

Ipasok lang ang container at Markdown text para maipakita ang body; ang mga code block at copy button ay i-mount ng component. Kung nakabuo na ang tumatawag na panig ng static HTML, gamitin ang `mdHydrate(root)` para kunin ang kontrol sa mga code block at maiwasan ang paulit-ulit na pag-render ng body.

## Halimbawa ng paggamit

```js
const [setMd, unmount] = Md(host, '# Pamagat\n\nNilalaman')
```

Agad na ipapakita ang code text. Kapag may code block, saka lang i-load ang `Code` at `Copy`; habang naglo-load, magpapakita ng maliit na `Load` sa kanang itaas. Kahit mabigo ang pag-load, maaari pa ring manu-manong piliin ang text. Gumawa ng mga rendering option gamit ang `mdOptions()` ng [markdown](https://webc.site/zh/ui/markdown) at ipasa ito bilang ikaapat na parameter. Tawagin ang `setMd(next_md, next_opt)` para i-update ang content; kapag nag-u-unmount, tawagin ang `unmount()`.

## Maraming flowchart sa iisang dokumento

Ang bawat diagram ay isinusulat nang hiwalay sa isang `mermaid` code block. Ang unang diagram ang magti-trigger sa pag-download ng renderer, habang ang ibang mga diagram ay magbabahagi sa iisang pag-load na iyon. Habang naghihintay, ipapakita ang [Load](../Load/) sa posisyon ng bawat diagram. Hindi ida-download ang renderer kung walang flowchart sa artikulo.

Halimbawa, maaaring gamitin ng dalawang diagram sa ibaba ang parehong node numbering nang hindi naaapektuhan ang isa't isa.

```mermaid
flowchart LR
  A[Edit ng artikulo] ==>|I-save| B[Generate ng page]
```

```mermaid
graph LR
  A[Buksan ang page] ==>|I-load ayon sa pangangailangan| B[Ipakita ang flowchart]
```

Kapag nabigo ang pag-load ng module, hindi suportado ang uri ng diagram, o walang node sa diagram, pananatilihin ang kaukulang source code. Pagkatapos i-update ang body o i-unload ang component, hindi maaapektuhan ng mga lumang loading task ang bagong content.

## Mga parameter at export

- Ang default export ay `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`: i-mount ang document container at magbalik ng `[setMd, unmount]`. Pinapalitan ng `setMd(next_md, next_opt)` ang body at mga option.
- Maaaring i-customize ang mga code block gamit ang `codeMount(host, code, lang)`. Ang `host` ay ang placeholder node para sa code block, ang `code` ay ang text ng code, at ang `lang` ay ang language identifier ng fence. Ang ikalawang item ng return value ay nagsisilbing unload function. Ang pagpasa ng callback na ito ay mag-aasikaso sa lahat ng code block, kabilang ang mga flowchart.
- Tinatanggap ng `opt` ang mga rendering option ng [markdown](https://webc.site/zh/ui/markdown), kabilang ang `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender`, at `font_url`.
- Ang opsyonal na callback na `onTitle(title)` ay sabay na tumatanggap ng unang heading level 1 sa unang render at sa bawat pagpapalit ng body. Kung walang heading, isang empty string ang matatanggap. Maaari itong direktang gamitin para i-update ang title ng popup.
- Kung kailangan lang basahin ang title at metadata, i-import ang `mdBrief` mula sa `@webc.site/ui/markdown.js` para maiwasan ang pag-load ng mga style ng component.
- Ang named export na `mdSplit(md_text = '')` ay kumukuha ng unang `# ` heading bilang buod at nagbabalik ng `[brief, body, meta]`.
- Ang named export na `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` ay direktang nagre-render ng content sa tinukoy na node at nagbabalik ng cleanup function.
- Named export na `mdHydrate(root)`: naglo-load ng renderer at copy button para sa mga flowchart at ordinaryong code block sa mga static na page. Ibabalik ng unload function na return value ang mga orihinal na node.
