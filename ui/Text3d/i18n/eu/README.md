# Testuinguru anitzeko testu hiru-dimensiokoa

Tradukzioak eta letra-markak kronika sinkronizatzen dute: lehen irudimenari lerro diagonalak eman, gero euskarri baxuagoak eta goiko eskatu huts handiagoak igo, eta, behealdetik goialdera, kolore solidoak injezkatu. Itzita, irudimena arintzen da; diagonalak irudimenaren marren barruan bakarrik agertzen dira, eta letra-kanoiak gardenak mantentzen dira. Arakatzaileak letra-mota, ligaturak eta lerro-apurketa kudeatzen ditu; lerro anitzeko testuak glifoaren goiko ertz errealean oinarrituta mugatzen du igoera-altuera.

3D letra-markaren ondoan testu soilikoa duen `.Brief` bat jarri; hori nahikoa da. Bakarkak erabiltzean, oherak emango ditu gailua, [letra-markaren parametroak](../../../wgpu/draft/letter.js) eta marka-zikloa.

```js
const [draw, dispose, hide, connect] = await Text3d(device, brief, pose)
connect(wake)
draw(progress, true)
```

- Hasieratzearen aurretik `pose`-an letra-markaren hiru gradiente-kolorea eta alboko hormaren kolorea idatzi. Marko bakoitzean parametroak eguneratu eta `draw(progress, force)` deitu; idazketa-aurrerabidea 0 eta 1 artekoa da. Tamainaren, letra-tipuaren edo tradukzioaren aldaketek ostalaria abisatuko dute maiztaginte berria egiteko.
- Kanboa bidali ondoren jatorrizko testu-nodoa hartzen du; ez da bigarren testu-gerura beharrezkoa. Ostalaria ikusezina bada edo efektu dinamikoen kopurua murrizten bada `hide()` deitu; desmontatzean `dispose()` deitu. Testu hutsak, nodo anitzeko edukiak eta kanboa ezin sortzen den inguruneei jatorrizko maiztagintza mantentzen zaie.
- [Txinatar markeak](../../js/han.js) agertze-ordua baino ez du kontrolatzen. Hexadecimaal biakako zenbaki bakoitzak, ordena batzera, horizontal eta bertikal koordenatuak adierazten ditu; zuriunak izpilla altxatzea adierazten du. Konfiguratu gabeko karaktereak irakurketa-orduan glifoen zehar zabaltzen dira; ligaturak eta sinbolu konposituak lerro osoaren maiztagintza mantentzen dute.
