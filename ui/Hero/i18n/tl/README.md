# Responsibong Layout ng Unang Screen ng Home Page

Sa malawak na screen, nasa kaliwa ang pamagat, deskripsyon, at mga action button, habang nasa kanan ang logo. Sa maliliit na screen, nakasentro ang logo at pamagat na magkasamang nasa isang linya, habang ang deskripsyon at bawat button ay nasa sariling linya. Kapag nagpapalit ng layout, pinapanatili ang mga orihinal na node at progress ng animation.

## Halimbawa ng Integrasyon

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Bagong paradygma ng pagbuo na idinisenyo para sa artificial intelligence</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Lahat ng mga Komponente</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Mga Dokumento</a>
      </div>
    </div>
  </div>
</section>
```

## Mga Turo sa Paggamit

- Ang komponente ay naglalaman lamang ng style; hindi kailangan ng pagtukang sa mount function. Ang logo ay maaaring larawan o container na may canvas. Ang interaksyon at paglilinis ay katuwanan ng gumagamit.
- Ang deskripsyon at operasyon area ay maaaring maiwasan. Sa maliliit na screen, ang dalawang button ay magkapatong na lapad; kung iisa lamang ang button, kumakatawan ito sa buong operasyon area. Ang mahabang teksto ay maaaring mag-wrap sa susunod na linya.
- Sa root node, itatak ang `--hero-title` at `--hero-title-sm` upang i-adjust ang laki ng font ng pamagat sa malawak at maliliit na screen. Ang pangunahing button ay sumusunod sa `--bg-main`.

## Paggamit ng Brand Wordmark

Magdagdag ng `Branded` sa root node. Gamit ang `<h1><span>Brand Name</span></h1>` para mapanatili ang teksto ng pamagat, at itakda ang `--hero-aspect` bilang aspect ratio ng wordmark. Ang pinagmulang source ng SVG ng wordmark ay na-import gamit ang JS `?raw` at ipinapaabot sa [Word3d](../../../Word3d/i18n/zh/README.md); hindi na gagamitan ang `--hero-word`. Sa narrow screen, ibabawas ang spacing mula sa kabuuang lapad, ihati sa (aspect ratio ng wordmark + 1), upang makuha ang karaniwang taas ng icon at wordmark. Kung ang icon ay may pantay na transparent padding sa apat na gilid, gamitin ang `--hero-inset` upang itakda ang proporsyon ng padding sa bawat gilid. Sa wide screen, ang icon ay nakabalangkas ayon sa taas ng nilalaman sa kaliwa, at limitahan ang laki kapag kulang ang espasyo. Ang print at forced color mode ay lalapatin ang orihinal na pamagat.

Ang `--hero-wide` at `--hero-narrow` ang naghuhukom ng pinakamalaking lapad ng teksto sa malawak na screen at ng buong grupo ng nilalaman sa makitid na screen para sa Chinese. Ginagamit ng intro ang `--hero-ink` at `--hero-edge` upang kontrolin ang kulay ng mukha ng teksto at ng ibabang gilid. Nagbibigay ang template ng `--hero-chars` sa root node batay sa haba ng kasalukuyang translation bilang simula ng unang screen; kapag naka-enable ang `heroView`, sabay ding naaattach ang pure script component na [textFit](../../../textFit/i18n/zh/README.md), na gamit ang offscreen canvas measurement at dynamic programming, awtomatikong naka-calculate ng `--hero-size` na pinaka-angkop sa lapad para sa bawat wika. Ang full-width na Chinese characters ay minimum 16 pixels, maximum 22 pixels sa makitid na screen, at maximum 26 pixels sa malawak na screen; ang mga maikling parirala ay nalilinis gamit ang letter-spacing.

Kung kailangan gumalaw kasama ang icon, gamitin ang istruktura ng pamagat ng [3D Wordmark](../../../Word3d/i18n/zh/README.md). Ang static fallback image ay naipapasa gamit ang JS mula sa [Stage3d](../../../Stage3d/i18n/zh/README.md) at naa-mount kung kinakailangan. Ang [3D Intro](../../../Text3d/i18n/zh/README.md) ay nag-trace ng mga linya ayon sa reading order, sabay-sabay na pagkakolor kasama ang wordmark. Kapag naka-off ang mga dynamic effect, ipakita ang orihinal na teksto.
