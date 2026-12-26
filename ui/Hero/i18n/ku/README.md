# Rêkxistina adaptîf a ekranê yekem ê pelê sereke

Di ekranê berfireh de, li aliyê çepê nav, texsîr û butonên karîgeriyê ne, li aliyê rastê jî nîşanek heye. Di ekranê teng de, nîşanek û nav li navendê li gel hev in, texsîr û buton jî her yek li ser rêzekê ye. Dema rêkxistin biguherîn, nodelên berê û pêşketina animasyonê bimînin.

## Mînakê girêdanê

```html
<section class="Hero">
  <div class="HeroRow">
    <img class="HeroMark" src="/logo.svg" alt="">
    <div class="H1 Start">
      <h1>WebC</h1>
      <div class="Brief">Paradygma nû ya pêşxbûnê ji bo zekayê sunî</div>
      <div class="BtnActions">
        <a class="Btn LgBtn Multiline Main" href="/zh/ui">Hemû koman</a>
        <a class="Btn LgBtn Multiline" href="/zh/doc/dev">Belge</a>
      </div>
    </div>
  </div>
</section>
```

## Xalên sereke yên bikaranînê

- Koman tenê styleyê peydakirin, ne pêdivî bi bixwendina fonksiyona girêdanê heye. Nîşanek dikare wêneyek be an jî komekek ku canvasê lê heye. Karîgerî û paqjkirin berpirsiyarîya bikarhnerê ye.
- Texsîr û herêma karîgeriyê her du dikarin werin paşguhkirin. Di ekranê teng de du buton heman berhad in, butonê tenê hemû herêma karîgeriyê dagir dike. Nivîsên dirêj dikarin li ser rêzekê nû werin danîn.
- Li noda bingehîn `--hero-title` û `--hero-title-sm` bicîh bikin da ku mezinahiya tîpa nav di ekranê berfireh û teng de werin rastkirin. Butonê sereke `--bg-main` bi kar tîne.

## Bîkaranîna Lûgoyê Markê

`Branded` li xala kokê zêde bike; metna sernavê bi `<h1><span>Navê markayê</span></h1>` bide berhevdan û `--hero-aspect` wekî rêjeya firehî-bilindahiya nîşana nivîsê diyar bike. Çavkaniya SVG ya nîşana nivîsê bi rêya `?raw` di JS de tê birîn û bo [Word3d](../../../Word3d/i18n/zh/README.md) tê danîn; `--hero-word` ji niha ve nayê bikaranîn. Li ekrana teng, fasilaya ji firehiya giştî derxin û dabeşî (rêjeya firehî-bilindahiya nîşana nivîsê + 1) bike da ku bilindahiya hevpar a îkon û nîşana nivîsê bi dest bixê. Eger çar aliyên îkonê valahîya şefaf a wekhev hebe, bi `--hero-inset` rêjeya valahiya aliyekê diyar bike. Li ekrana berfireh, îkon li gorî bilindahiya naverê aliyê çepê tê rêzkirin û dema cih kêm be mezinahî tê sînorkirin. Di çapkirinê û modê rengê zorî de sernavê orî tê nîşandan.

`--hero-wide` û `--hero-narrow` bi awayekî cuda firehiya herî zêde ya qada nivîsê ya Çînî ya ekrana fireh û ya naveroka komê bi tevahî li ekrana teng kontrol dikin. Pêşnişan bi `--hero-ink` û `--hero-edge` rengê rûyê tîpan û aliya jêrîn kontrol dike. Şablon li girêka bingehîn li gorî dirêjahiya wergêra heyî `--hero-chars` wekî nirxa destpêkê ya ekrana yekem peyda dike; gava `heroView` çalak bibe, pêkhateya scriptê ya saf [textFit](../../../textFit/i18n/zh/README.md) jî bi heman demê re tê danîn, ku bi pîvandina kanvasa derveyî ekranê û plansaziya dînamîk `--hero-size` ya herî guncav a firehiyê ji bo her zimanî bi awayê otomatîk hesab dike. Tîpên Çînî yên fireh herî kêm 16 pîksel in; li ekrana teng herî zêde 22 pîksel, li ekrana fireh herî zêde 26 pîksel in; hevokên kurt bi valahiya navbera tîpan têne rêzkirin.

Gava hewce be ku bi hevî îkonê bivege, pêkhateya sernavê [nîşana nivîsê sê-alî](../../../Word3d/i18n/zh/README.md) bikar bîne. Wêna statîk a paşperst bi [Stage3d](../../../Stage3d/i18n/zh/README.md) ji aliyê JS ve tê birîn û li gorî hewceyê tê ve girêdan. [Nivîna sê-alî](../../../Text3d/i18n/zh/README.md) bi rêza xwendinê tê xêtkirin û bi nîşana nivîsê re wekhev tê rengandin. Gava bandorên dinamîk werin girtin, wergêriya orî tê nîşandan.
