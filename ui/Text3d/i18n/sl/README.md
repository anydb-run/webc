# Večjezično trodimenzijsko besedilo

Preveden besedilni in znakovni element sta sinhrono obrobana: najprej se na podlogo nanaša šrafiranje, dvigne se nižja podložka ter višji zgornji votli okvir, nato pa se od spodaj navzgor vstavi trdna barva. Ob zapiranju podloga zbledi, šrafiranje pa se pojavi izključno znotraj kres podloge; notranjost znaka ostane prosojna. Brskalnik je odgovoren za pisavo, ligature in prelom vrstic; višino dviga večvrstičnega besedila določa dejanski zgornji rob glifov.

Poleg [3D napisa](../../../Word3d/i18n/zh/README.md) postavite `.Brief`, ki vsebuje samo besedilo. To je vse. Pri samostojni uporabi gostitelj zagotovi napravo, [parametre napisa](../../../wgpu/draft/letter.js) in zanko okvirov.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Pred inicializacijo v `pose` vnesite tri barve gradienta prednje ploskve in barvo stranske stene. Vsak okvir posodobite parametre in pokličite `draw(progress, force)`; napredek pisanja se giblje od 0 do 1. Spremembe velikosti, pisave in prevoda aktivirajo gostitelja za ponovno postavitev.
- Po predaji platna prevzame izvirno tekstovno vozlišče, ni pa treba prekrivati z drugim slojem besedila. Ko gostitelj ni viden ali je treba zmanjšati dinamične učinke, pokličite `hide()`; ob razpolnitvi pokličite `dispose()`. Prazno besedilo, vsebina z več vozlišči in okolja, v katerih ni mogoče ustvariti platna, uporabijo prvotno postavitev.
- [Kitajske poteze](../../js/han.js) določajo le vrstni red razkritja. Vsak par heksadecimalnih števk zaporedno določa vodoravno in navpično koordinato, presledek pa pomeni dvig pera. Znaki brez nastavitve se razvijajo po gliku v bralni vrstnem redu; ligature in kombinirajoča znaka ohranijo postavitev celotne vrstice.
