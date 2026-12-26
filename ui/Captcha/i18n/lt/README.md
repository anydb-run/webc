# Nebulos skrydžio CAPTCHA

Žiūrėkite oranžinę dinaminę legendą baltame kortelėje. Persikelkite žemiau esantį lėktuvį ir nukreipkite jį į skrauduvię su tuo pačiu raštu. Laikykite, kad atidumtumėte. Nuolatinis tos pačios skrauduvis pataikymas per 300 ms nuima vieną gyvybės langelį. Paleidus, nukreipus ar pakeitus tikslą, nesunaudota gyvybės juostos dalis grįžta. Antrą kartą žalojant, skrauduvis atsitiktinai renkasi vieną iš kitų keturių skrauduvių ir su ja keičiasi vietomis. Sekite šviesų kontūrą ir vėl nukreipkite į pradinį raštą; sunaudokite visus keturis langelius, kad sprogstumėte tikslą. Kiekviena žaidimo eiga – 25 s. Atgalinio skaičiavimo juosta iš žalios keičiasi į geltoną, paskutinėmis 5 s tampa raudona ir lengvai mirksi. Pažeidus neteisingą tikslą, nepavykus patikrinimui ar pasibaigus laikui, baltame kortelėje rodoma „Patikrinimas nepavyko“. Tik spustelėjus „Čia spauskite ir žaisti dar kartą“ bus iš naujo paimtas uždavinys.

- Jutikliniame ekrane galima vienu metu tikslauti ir atidumti dviem pirštais. Darbalaukyje pelės žandeliu persikelkite lėktuvį, o šaudymui laikykite F klavišą arba šaudymo mygtuką.
- Jei uždavinio gavimas, legendos dekodavimas ar pateikimo laukimas viršija 8 s, esama operacija bus nutraukta. Uždavinys bus iš naujo paimtas tik paspaudus „Bandyti iš naujo“. Jau pateiktos operacijos automatiškai neperduodamos iš naujo.
- Praradus foką – sustabdyti imčių ėmimą ir piešimą. Kol langas neaktyvuotas, rodyti mygtuką „Pradėti"; atkūrus foką – tęsti automatiškai. Atgalinis skaičiavimas tęsiamas; jei laikas baigtas, grįžus į puslapį likama pakartojimo puslapyje.
- Oranžinė rodyklė nurodo 2D SVG legendą. Paraskridyje esantis 3D dalelių raštas, prasidėjęs iš atsitiktinio kampo, sukasi pilną apsisukimą apie vertikalią ašį ir demonstruojamas cikliškai. Žaidimas atvaizduojamas per [Captcha3d](../Captcha3d); keičiant kalbą išlaikomas dabartinis uždavinys, taikymo padėtis ir progresas.

## Integracija

```js
const [mount, open] = init(load, submit)
const unmount = mount(dom, onDone)
const passed = await open(signal)
```

- `load(signal)` grąžina `[id, hint, field]`. Uždavinio numeris – 16 baitų, legenda – SVG Blob, žaidimo duomenys – Uint8Array.
- `submit(id, commands, trace, signal)` grąžina `[PASS]` arba `[RETRY]`. Nesėkmingas atsakymas naujo uždavinio neįtraukia. Tinklo išimtys tiesiogiai metamos.
- `commands` – po vieną baitą per 50 ms. Traukas – `[įvesties tipas, trukmė (ms), pavyzdžių taškai]`; kiekviename taške nurodoma ms nuo pateikimo, X ir Y koordinatės atžvilgiu kanvoso ir pertraukos žyma. Tik šio uždavinio aktyvumo metu fiksuojami viso puslapio rodikliai, išsaugoma daugiausia 63 taškai. Negaunant judėjimo įvykių, taškų stulpelis lieka tuščias.
- Pakvietus `unmount()`, išvalomi stebėtojai, animacijos, legendos adresas ir nebaigti užklausimai. Uždarius dialogo langą, grąžoma false; praejus – true.

Vietinė demonstracija Wasm iškviečia darbuotoje (Worker), tinka sąveikai patirti. Patvirtinimui serverio pusėje naudokite [Captcha.api](../Captcha.api).
