# Komponent i lehtë dhe i sigurt për renderimin e Markdown

Renderon tekstin Markdown si nyje tipografike kanavacë pa ndërprerje, filtron protokollet e rrezikshme të lidhjeve dhe integron blloqe kodi `Code` me buton kopjimi.

## Pika kryesore për integrimin

Mjafton të kaloni enën dhe tekstin Markdown për të shfaqur përmbajtjen kryesore; blloqet e kodit dhe butoni i kopjimit montohen nga komponenti. Nëse thirrësi e ka gjeneruar tashmë HTML-në statike, përdorni `mdHydrate(root)` për të marrë kontrollin e blloqeve të kodit dhe për të shmangur ripërtypjen e përmbajtjes kryesore.

## Shembull përdorimi

```js
const [setMd, unmount] = Md(host, '# Titull\n\nPërmbajtja kryesore')
```

Teksti i kodit shfaqet menjëherë. Kur haset një bllok kodi, ngarkohen `Code` dhe `Copy`; gjatë pritjes, në këndin e sipërm djathtas shfaqet një shkrim i vogël `Load`. Edhe në rast dështimi të ngarkimit, teksti mund të zgjidhet manualisht. Krijoni opsionet e renderimit me anë të `mdOptions()` të [markdown](https://webc.site/zh/ui/markdown) dhe kaloni ato si parametrin e katërt. Përdorni `setMd(next_md, next_opt)` për të përditësuar përmbajtjen; gjatë çmontimit, thirrni `unmount()`.

## Shumë diagramë rrjedhe në të njëjtin dokument

Çdo diagram shkruhet veçmas brenda një blloku kod `mermaid`. Diagrami i parë e aktivizon shkarkimin e renderuesit, ndërsa diagramet e tjera përdorin të njëjtin ngarkim. Gjatë pritjes, në vendndodhjen e çdo diagrami shfaqet [Load](../Load/). Artikujt pa diagramë rrjedhe nuk e shkarkojnë renderuesin.

Për shembull, dy diagramet e mëposhtme mund të përdorin të njëjtat numra nyjesh pa ndikuar në njëri-tjetrin.

```mermaid
flowchart LR
  A[Redakto artikullin] ==>|Ruaj| B[Gjenero faqen]
```

```mermaid
graph LR
  A[Hap faqen] ==>|Ngarko sipas nevojës| B[Shfaq diagramin e rrjedhës]
```

Kur ngarkimi i modulit dështon, lloji i diagramit nuk mbështetet ose diagrami nuk përmban nyje, ruhet kodi burimor përkatës. Pas përditësimit të tekstit kryesor ose çinstalimit të komponentit, detyrat e vjetra të ngarkimit nuk e modifikojnë përmbajtjen e re.

## Parametrat dhe eksportet

- Eksportimi parazgjedhor `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` monton enën e dokumentit dhe kthen `[setMd, unmount]`. `setMd(next_md, next_opt)` zëvendëson përmbajtjen kryesore dhe opsionet.
- `codeMount(host, code, lang)` mund të personalizojë blloqet e kodit. `host` është nyja vendzënëse e bllokut të kodit, `code` është teksti i kodit dhe `lang` është identifikuesi i gjuhës së bllokut. Vlera e dytë e vlerës së kthyer shërben si funksion çinstalimi. Kalimi i këtij funksioni kthyes merr nën kontroll të gjitha blloqet e kodit, përfshirë diagramet e rrjedhës.
- `opt` pranon opsionet e renderimit të [markdown](https://webc.site/zh/ui/markdown), duke përfshirë `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` dhe `font_url`.
- Funksioni opsional i kthimit `onTitle(title)` merr në mënyrë sinkrone titullin e nivelit të parë nga rreshti i parë gjatë renderimit fillestar dhe pas çdo zëvendësimi të përmbajtjes kryesore. Nëse nuk ka titull, merr një varg bosh. Mund të përdoret drejtpërdrejt për të përditësuar titullin e dritares pop-up.
- Nëse ju duhet vetëm të lexoni titullin dhe metadatat, importoni `mdBrief` nga `@webc.site/ui/markdown.js` për të shmangur ngarkimin e stileve të komponentit.
- Eksportimi me emër `mdSplit(md_text = '')` nxjerr titullin e parë që fillon me `# ` si përmbledhje dhe kthen `[brief, body, meta]`.
- Eksportimi me emër `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` renderon drejtpërdrejt përmbajtjen në nyjen e caktuar dhe kthen funksionin e pastrimit.
- Eksporti i emërtuar `mdHydrate(root)`: ngarkon veçmas renderuesin dhe butonin e kopjimit për diagramet e rrjedhës dhe blloqet e zakonshme të kodit në faqet statike. Funksioni i çinstalimit i kthyer i rikthen nyjet origjinale.
