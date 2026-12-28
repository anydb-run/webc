# Plurlingvaj tridimensiaj literoj

La traduko kaj la glifoj estas samtempe konturataj: unue oni desegnas oblikvajn liniojn sur la skizo, levas la pli malaltan distancilon kaj la pli altan supran kavan skeleton, poste injektas solidan koloron de malsupre supren. Dum kunmetado la skizo malaperas, kaj la oblikvaj linioj aperas nur interne de la strekoj de la skizo, dum la internaj spacoj de la glifoj restas travideblaj. La retumilo prizorgas la tiparon, ligaturojn kaj liniofendojn; plurlinia teksto estas levata laŭ la supra limo de la efektiva formo de la glifoj.

Apud la [tridimensia vortsigno](../../../Word3d/i18n/zh/README.md) sufiĉas meti `.Brief`, kiu enhavas nur tekston. Kiam uzata sole, la gastiganto provizos la anaron, la [vortsignajn parametrojn](../../../wgpu/draft/letter.js) kaj la kadrociklon.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Antaŭ inicialigo, skribu laŭliterajn tri gradigajn kolorojn kaj flankmuran koloron en `pose`. Ĉiun kadron ĝisdatigu la parametrojn kaj voku `draw(progress, force)`; la skribprogreso prenu valoron de 0 ĝis 1. Ŝanĝoj de grando, tiparo kaj tradukita teksto vekos la gastiganton por rearanĝi.
- Post kiam la kanvaso estas komitita, ĝi transprenas la originalan tekstan nodon; ne necesas surmeti duan tekstan tavolon. Kiam la gastiganto estas nevidebla aŭ reduktas moviĝajn efektojn, voku `hide()`; ĉe malŝarĝo voku `dispose()`. Malplena teksto, enhavo kun pluraj nodoj kaj medioj, kie ne eblas krei kanvason, daŭre uzas la originalan aranĝon.
- [ĉinaj strekoj](../../js/han.js) nur regas la ordon de aperado. Ĉiu paro de deksesumaj ciferoj laŭvice indikas horizontalan kaj vertikalan koordinatojn; spaceto indikas levon de la plumo. Neagorditaj signoj disvolviĝas laŭ legordo laŭ la glifformo; ligitaj kaj kunmetitaj signoj konservas la tutlinian aranĝon.
