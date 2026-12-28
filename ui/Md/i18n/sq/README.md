# Komponent i lehtë dhe i sigurt për renderimin e Markdown

Renderon tekstin Markdown si nyje tipografike kanavacë pa ndërprerje, filtron protokollet e rrezikshme të lidhjeve dhe integron blloqe kodi `Code` me buton kopjimi.

## Pika kryesore për integrimin

Mjafton të kaloni enën dhe tekstin Markdown për të shfaqur përmbajtjen kryesore; blloqet e kodit dhe butoni i kopjimit montohen nga komponenti. Nëse thirrësi e ka gjeneruar tashmë HTML-në statike, përdorni `mdHydrate(root)` për të marrë kontrollin e blloqeve të kodit dhe për të shmangur ripërtypjen e përmbajtjes kryesore.

## Shembull përdorimi

```js
const [setMd, unmount] = Md(host, '# Titull\n\nPërmbajtja kryesore')
```

Teksti i kodit shfaqet menjëherë. Kur haset një bllok kodi, ngarkohen `Code` dhe `Copy`; gjatë pritjes, në këndin e sipërm djathtas shfaqet një shkrim i vogël `Load`. Edhe në rast dështimi të ngarkimit, teksti mund të zgjidhet manualisht. Krijoni opsionet e renderimit me anë të `mdOptions()` të [markdown](https://webc.site/zh/ui/markdown) dhe kaloni ato si parametrin e katërt. Përdorni `setMd(next_md, next_opt)` për të përditësuar përmbajtjen; gjatë çmontimit, thirrni `unmount()`.

## Parametrat dhe eksportet

- Eksportimi parazgjedhor `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` monton enën e dokumentit dhe kthen `[setMd, unmount]`. `setMd(next_md, next_opt)` zëvendëson përmbajtjen kryesore dhe opsionet.
- `codeMount(host, code, lang)` ju lejon të personalizoni blloqet e kodit. `host` është nyja e vendosur paracaktë për bllokun e kodit, `code` është teksti i kodit dhe `lang` është identifikuesi i gjuhës së mbylljes. Vlera e dytë e kthyer shërben si funksion çmontimi. Nëse anashkalohet, përdoren `Code`-i i integruar dhe butoni i kopjimit.
- `opt` pranon opsionet e renderimit të [markdown](https://webc.site/zh/ui/markdown), duke përfshirë `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender` dhe `font_url`.
- Funksioni opsional i kthimit `onTitle(title)` merr në mënyrë sinkrone titullin e nivelit të parë nga rreshti i parë gjatë renderimit fillestar dhe pas çdo zëvendësimi të përmbajtjes kryesore. Nëse nuk ka titull, merr një varg bosh. Mund të përdoret drejtpërdrejt për të përditësuar titullin e dritares pop-up.
- Nëse ju duhet vetëm të lexoni titullin dhe metadatat, importoni `mdBrief` nga `@webc.site/ui/markdown.js` për të shmangur ngarkimin e stileve të komponentit.
- Eksportimi me emër `mdSplit(md_text = '')` nxjerr titullin e parë që fillon me `# ` si përmbledhje dhe kthen `[brief, body, meta]`.
- Eksportimi me emër `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)` renderon drejtpërdrejt përmbajtjen në nyjen e caktuar dhe kthen funksionin e pastrimit.
- Emërtimi i eksportit `mdHydrate(root)`: për blloqet e kodit `pre.MdCode` të renderuara statikisht, mbështjell automatikisht një kontejner dhe bashkon butonin e kopjimit `Copy`, duke kthyer funksionin e çinstalimit
