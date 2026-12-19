# Integració del codi de verificació per a les sol·licituds hix

El backend en Rust de [hix](https://crates.io/crates/hix) utilitza [hix_captcha](https://crates.io/crates/hix_captcha) per gestionar les sol·licituds de codi de verificació i [captcha_verify](https://crates.io/crates/captcha_verify) per generar i comprovar els reptes. El front-end executa `webc add Captcha.hix`, que instal·la simultàniament el component de verificació i les dependències de xarxa.

## Demostració local

Al directori `demo` del repositori Hix, executeu `./build.sh` i, a continuació, `PORT=18762 ./target/debug/hix_demo`. La demostració interactiva d'aquesta pàgina obté reptes reals mitjançant `POST /captcha` i mostra les dimensions de la imatge del repte i la mida en WebP. Un cop l'usuari ha marcat tots els punts, es crida `todo.verify` perquè Rust faci la validació. Si la resposta és incorrecta, es rep un repte nou, mentre que les dades de tasques pendents es mantenen intactes.

Si només voleu provar-lo dins del navegador, obriu la demostració fora de línia de [Captcha](https://webc.site/zh/ui/Captcha).

## Configuració per defecte de tot el lloc

Després d'executar `webc add api`, crida [init(url)](https://webc.site/zh/ui/api). `ui/Captcha.hix/default.js` ja té vinculada la finestra emergent del codi de verificació. Aquest fitxer només s'encarrega de configurar la funció d'obtenció de reptes; l'adaptador retorna la resposta a l'RPC original.

Les sol·licituds que requereixen verificació s'encolen en ordre. La finestra emergent i el component de verificació només es carreguen quan arriba el torn de la sol·licitud actual; durant aquest temps es mostra `Load`. Un cop s'ha cancel·lat la sol·licitud o s'ha tancat el lloc, no es munta cap codi de verificació caducat.

## Activació individual del codi de verificació

```js
import http from './ui/net/default.js'
import rpc from './ui/hix/default.js'
import captcha from './ui/Captcha.hix/default.js'
import { $un } from './ui/dom/_.js'

const url = 'https://api.example.com/v1',
  [send, offHttp] = http(url),
  unset = $un([offHttp, rpc(url, send), captcha()])
```

## Personalització de l'obtenció de reptes

Editeu `ui/Captcha.hix/default.js`. `init(fetchChallenge)` registra la funció d'obtenció de reptes i retorna una funció de cancel·lació. La funció per defecte `load(signal)` rep un `AbortSignal` i retorna un `Promise<Uint8Array>`.

```js
import { fBin } from '../net/_.js'
import { init } from './_.js'

const load = (signal) => fBin('/captcha', { method: 'POST', signal })

export default () => init(load)
```

## Selecció per punts amb efecte lluminós

Per defecte, cada repte es resol en una sola ronda. El component lliura directament al navegador l'animació WebP retornada pel servidor perquè la reprodueixi, mostrant successivament tres icones d'indici. Quan l'usuari ha marcat tots els punts, l'adaptador codifica l'identificador del repte i les coordenades de la imatge original com a resposta i torna a intentar la crida actual. En canviar de repte, s'alliberen les adreces temporals de l'animació i les icones d'indici anteriors.

## Resultats de l'obtenció i l'enviament

- El cos de la resposta a `POST /captcha` conté el repte binari d'hix. L'adaptador el descodifica com a `[seed, round_li, width, height]` i el lliura a [Captcha](https://webc.site/zh/ui/Captcha). Si la sol·licitud falla, es llança un error.
- `send(answer)` torna a intentar l'RPC original amb la resposta codificada. Quan reapareix un codi de verificació, retorna els bytes del repte; un tauler de bytes buit indica que cal obtenir-ne un de nou. Si retorna `true`, el procés de verificació ha finalitzat, però el resultat de negoci o l'error de l'RPC original continua sent rebut pel cridador original.
- Quan el primer fotograma d'una sol·licitud normal o en flux rep `STATE_CAPTCHA`, es mostra automàticament la finestra emergent. Si ja hi ha un repte, es mostra directament; només es sol·licita `POST https://api.example.com/v1/captcha` si no hi ha repte o si es fa clic a Actualitzar.
- El client torna a intentar la crida original de manera independent i escriu la resposta a `extra_li` del cos de la sol·licitud, amb el tipus `EXTRA_CAPTCHA_ANSWER`. La resposta s'utilitza directament en format binari; les altres extensions es mantenen intactes. Si la resposta és incorrecta, es canvia de repte dins de la mateixa finestra emergent. Quan cal verificar la sol·licitud abans d'enviar la sol·licitud de negoci, crida `reqCap` o `streamCap`.
- Les diverses sol·licituds obren finestres emergents de manera successiva i cadascuna envia la seva pròpia resposta. En tancar una finestra emergent, la sol·licitud corresponent finalitza amb un `AbortError`. Abans de canviar de lloc, crida `unset()` per tancar la finestra emergent, cancel·lar la cua i desfer la configuració.
