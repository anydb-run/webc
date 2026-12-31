# Fjölmála þreedis-letur

Textinn og táknin fá samstillt útlínurit; fyrst er undirteiknið skáa, þá er lægri gómar og hærri holti efri rammi lyftir, og loks er fastri litur skrefinn upp frá neðra. Við samruna svifnar undirteiknið, skákarnar birtast eingöngu innan undirteiknisstrengja, og táknholurnar haldast gegnsæjar. Vafrið ábyrgðir stafsetningu, tengstafi og línuskipti; fjölra línutexti takmarkar lyftihæð eftir raunhætti efri táknumörkum.

Settu `.Brief`-skrá (texti aðeins) við [3D-stafmerkið](../../../Word3d/i18n/zh/README.md). Þegar notað eitt sér veitir gesthúsið tæki, [stillingar stafmerkis](../../../wgpu/draft/letter.js) og rammasvöruna.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Fyrir upphafstillingu skrifar þú þrjá litgráðulita á aumörk og hliðarmuðslit í `pose`. Í hverjum ramma eru stillingar uppfærðar og `draw(progress, force)` kallað; skrifframvindur liggur á bilinu 0–1. Breytingar á stærð, leturgerð og þýðingu vakka vertinn til enduruppsetningar.
- Eftir að málflaki var samþykkt tekur hann við frumtekstuhnúti, ekki þarf að setja annan textalag yfir. `hide()` er kallað þegar vertinn er ósýnilegur eða hreyfileg áhrif eru minkuð, `dispose()` við aflögun. Tómur texti, innihald í mörgum hnútum og umhverfi þar sem ekki er hægt að búa til málflak fylgja upprunalegri uppsetningu.
- [Kínversk strik](../../js/han.js) stjórna eingöngu sýningarröð. Hver hextölupar táknar x- og y-hnit í röð, bil táknar pensillift. Óstíldir stafir fæðast eftir lestunaröðum eftir leturgerð, samskrif og samsettir stafir haldast í heilli línuuppsetningu.
