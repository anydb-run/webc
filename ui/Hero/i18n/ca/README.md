# Disposició adaptiva de la primera pantalla de la pàgina d'inici

En pantalles amples, el títol, la descripció i els botons d'acció es col·loquen a l'esquerra i el logotip, a la dreta. En pantalles estretes, el logotip i el títol es centren a la mateixa línia, i la descripció i els botons ocupen cadascun una línia. En canviar de disposició, es mantenen els nodes existents i el progrés de les animacions.

## Exemple d'integració

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Un nou paradigma de desenvolupament pensat per a la intel·ligència artificial</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Tots els components</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Documentació</a>
      </div>
    </div>
  </div>
</section>
```

## Punts clau d'ús

- El component només aporta estils; no cal cridar cap funció de muntatge. El logotip pot ser una imatge o un contenidor amb un canvas. La interacció i la neteja són responsabilitat de qui fa servir el component.
- La descripció i la zona d'accions es poden ometre. En pantalles estretes, dos botons comparteixen la mateixa amplada, i un botó sol ocupa tota la zona d'accions. Els textos llargs es poden trencar en diverses línies.
- Al node arrel, definiu `--hero-title` i `--hero-title-sm` per ajustar la mida del títol en pantalles amples i estretes. El botó principal hereta `--bg-main`.

## Utilitzar el logotip de la marca

Afegiu `Branded` a l'node arrel, useu `<h1><span>nom de la marca</span></h1>` per conservar el text del títol i configureu `--hero-aspect` com a la relació d'aspecte del logotip. El codi font SVG del logotip s'importa mitjançant JS `?raw` i es passa a [Word3d](../../../Word3d/i18n/zh/README.md); ja no s'utilitza `--hero-word`. En pantalles estretes, es resten els espais a l'amplada total, es divideix per la relació d'aspecte del logotip més un, per obtenir l'alçada comuna de la icona i el logotip. Si la icona té marges transparents equivalents als quatre costats, useu `--hero-inset` per especificar la proporció del marge d'un costat. En pantalles amples, la icona es disposa segons l'alçada del contingut de l'esquerra i se n'acotxa la mida quan no hi ha prou espai. En mode d'impressió i en mode de colors forçats, es mostrarà el títol original.

`--hero-wide` i `--hero-narrow` controlen respectivament l'amplada màxima de la zona de text en xinès a pantalla ampla i el contingut complet del grup a pantalla estreta. La introducció utilitza `--hero-ink` i `--hero-edge` per controlar el color del text i de la vora inferior. La plantilla proporciona `--hero-chars` al node arrel com a valor inicial de la primera pantalla, segons la longitud de la traducció actual; quan s'activa `heroView`, es munta simultàniament el component purament de script [textFit](../../../textFit/i18n/zh/README.md), que mitjançant mesura amb llenç fora de pantalla i programació dinàmica calcula automàticament el valor de `--hero-size` més ajustat a l'amplada de cada idioma. Els caràcters de lletra completa en xinès tenen un mínim de 16 píxels, un màxim de 22 píxels a pantalla estreta i un màxim de 26 píxels a pantalla ampla; les frases curtes s'alignen mitjançant l'espaiat entre caràcters.

Quan calgui que el títol segueixi el moviment de la icona, useu l'estructura de títol del [logotip 3D](../../../Word3d/i18n/zh/README.md). La imatge estàtica de reserva la passa [Stage3d](../../../Stage3d/i18n/zh/README.md) mitjançant JS i s'incorpora sota demanda. El [resum 3D](../../../Text3d/i18n/zh/README.md) traça els contorns en ordre de lectura i sincronitza el color amb el logotip. Quan es desactivin els efectes dinàmics, es mostrarà la traducció original.
