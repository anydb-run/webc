# Aðlagandi útlag fyrstu sýn á forsíðu

Á breiðri skjá er titill, stutt kynning og stjórnunarknappar vinstra megin, logó hægri megin. Á þrengri skjá eru logó og titill hlið við hlið í miðju, kynning og hnappar hver á einni línu. Við skipting á útlagi eru upprunalegir hnútar og framangur hreyfinga viðhaldinnir.

## Dæmi um tengingu

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Nýtt þróunarskermi fyrir gervigreind</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Allir komponentar</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Handbók</a>
      </div>
    </div>
  </div>
</section>
```

## Helstu atriði í notkun

- Komponentarnir veita aðeins stíl og aðkallun festingufalls er ekki nauðsynleg. Logó getur verið mynd eða hofi með plótafleti. Gagnkvæmi og hreinsun eru ábyrgð notandans.
- Kynning og stjórnunarsvæði geta alls verið útlætt. Á þrengri skjá eru tveir hnappar jafn breiðir og einn hnappur tekur allt stjórnunarsvæðið. Langur texti getur brotið í línur.
- Stilltu `--hero-title` og `--hero-title-sm` á rót hnúti til að stilla stærð titils á breiðri og þrengri skjásvæði. Aðalhnappurinn notar `--bg-main`.

## Notkun vörumerkjaorðamerkja

Settu `Branded` á rótihnútinn, varðveittu yfirskriftartextann með `<h1><span>merking textamerkis</span></h1>` og stilltu `--hero-aspect` að hjörðhlutfalli textamerkisins. SVG-heimkóði textamerkisins er innfluttraður með JS `?raw` og sendur í [Word3d](../../../Word3d/i18n/zh/README.md); `--hero-word` er ekki lengur notað. Á þröngum skjá er bilinu drætt frá heildarbreytni og deilt með hjörðhlutfalli textamerkisins plús einn til að finna sameiginlega hæð íkónunnar og textamerkisins. Ef íkónan hefur jafnt glært rými á öllum fjórum hliðum, táknaðu hlutfall glærs rýmis á hverri hlið með `--hero-inset`. Á breiðum skjá er íkónan raðað eftir hæð vinstri hluta og stærðin takmörkuð þegar rýmið er ekki nægilegt. Prentun og tilviljuð litaur sýna upprunalega yfirskriftina.

`--hero-wide` og `--hero-narrow` stjórna samsvarandi hámarksbreidd textasvæðis við breitt skjármið (kínverskt) og allra innihaldsblóks við þrengt skjármið. Lýsingin notar `--hero-ink` og `--hero-edge` til að stjórna litnum á letustrikum og neðra jaðri. Færslan veitir `--hero-chars` sem upphafsverð fyrir fyrsta skjámið á rótinni, útfært eftir lengd á núverandi þýðingu; þegar `heroView` er virkjað er hreinu ritskrárþættinum [textFit](../../../textFit/i18n/zh/README.md) einnig skipt í, sem mælir með skjámið og dýnamískri skipulagningu til að reikna út `--hero-size` sem passar best við breidd hverrar tungumáls. Kínversk fullbreidd stafi eru lágmarkið 16 pixlar, hámark við þrengt skjármið 22 pixlar, hámark við breitt skjármið 26 pixlar, og stutt setningar jafnast með bilum milli stafa.

Þegar þörf er á hreyfingu með íkónunni er notað uppbygging yfirskriftar [Þrívíddatextamerkis](../../../Word3d/i18n/zh/README.md). Stöðug fyrirsjáin mynd er send af [Stage3d](../../../Stage3d/i18n/zh/README.md) með JS og frammi eftir þörf. [Þrívíddartexti](../../../Text3d/i18n/zh/README.md) línum í lestriðarreiðubúningi og litar samtímum sem textamerkið. Þegar hreyfingaráhrif eru lögð á hvíl sýnist upprunalega þýðingin.
