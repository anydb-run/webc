# Text tridimensional multilingüe

El text traduït i el logotip sincronitzen el traçat del contorn: primer s'aplica un ratllat diagonal sobre l'esbós, s'eleven els separadors més baixos i l'esquelet buit més alt de la capa superior, i després s'injecta color sòlid de la part inferior cap a la superior. En tancar, l'esbós s'esvaeix; el ratllat només apareix dins dels traços de l'esbós, i els intersticis de les lletres es mantenen transparents. El navegador gestiona la tipografia, les lligadures i el salt de línia; el text de diverses línies limita l'alçada d'elevació segons la vora superior real dels glifs.

Basta amb col·locar un `.Brief` només de text al costat del [logotip 3D](../../../Word3d/i18n/zh/README.md). En ús independent, l'amfitrió proporciona el dispositiu, els [paràmetres del logotip](../../../wgpu/draft/letter.js) i el bucle de fotogrames.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Abans de la inicialització, escriu a `pose` els tres colors del degradat de la lletxa i el color de la paret lateral. Cada fotogram, actualitza els paràmetres i crida `draw(progress, force)`; el progrés d'escriptura va de 0 a 1. Canvis en la mida, la tipografia o la traducció desperten l'amfitrió perquè refaci la disposició.
- Un cop enviat el llenç, assumeix el node de text original; no cal superposar-hi una segona capa de text. Quan l'amfitrió no és visible o redueix els efectes dinàmics, crida `hide()`; en descàrrega, crida `dispose()`. El text buit, el contingut de múltiples nodes i els entorns on no es pot crear un llenç mantenen la disposició original.
- L'[ordre de traç en xinès](../../js/han.js) només controla la seqüència d'aparició. Cada parell de dígits hexadecimals representa les coordenades horitzontal i vertical; l'espai indica el aixecament del pinzell. Els caràcters no configurats es despleguen segons l'ordre de lectura al llarg de la glifa; les lligadures i els símbols combinats mantenen la disposició de tota la línia.
