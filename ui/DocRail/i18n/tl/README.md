# Isang sticky sidebar na ina-adjust ang posisyon at taas ayon sa top navigation

Idagdag ang `.DocRail` sa sidebar para mailagay ito sa tabi ng pangunahing nilalaman. Kapag nag-i-scroll ang page, mananatili ang sidebar sa ilalim ng navigation, at kung masyadong mahaba ang nilalaman, maaari itong i-scroll nang hiwalay.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- Kinokontrol ng `--nav-top` ang posisyon ng pag-stick, na may default na 82px na espasyo.
- Kinokontrol ng `--rail-gap` ang espasyo sa ibaba, na may default na 20px. Ang maximum na taas ay binabawasan ng dalawang distansyang ito mula sa `100dvh`.
- Kasama na sa [Menu](https://webc.site/zh/ui/Menu) at [Timeline](https://webc.site/zh/ui/Timeline) ang mga istilo para sa sidebar. Para sa multi-column layout, maaaring gamitin kasama ang [DocGrid](https://webc.site/zh/ui/DocGrid).
