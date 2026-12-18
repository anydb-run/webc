# Captcha de selecció binària multironda

Componente de verificació per clics basat en el protocol de codificació binària `@i18n.site/icode`, amb integració nativa de la recuperació de reptes mitjançant `POST /captcha`, actualització in situ en cas d'èxit, canvi multilingüe en temps real i cua FIFO serial de finestres emergents; compatible amb el middleware de verificació del servidor del marc `hix` i amb la verificació activa de `reqCap`.

- Muntatge: `Captcha(dom, onSubmit, opt_li?)` retorna una funció de desmuntatge. S'obté el marc `Challenge` mitjançant una sol·licitud `POST` a `CAP_PATH` (per defecte `/captcha`); un cop completada la selecció per clics, es codifica `(Seed, Vec<(u16, u16)>)` i es crida `onSubmit(frame, signal)`: si es retorna un `Uint8Array`, es refresca el repte in situ; si es retorna `false`, es recupera un nou repte; si es retorna `true` o `undefined`, es passa a l'estat completat i es desencadena `CAP_DONE`.
- Finestra emergent: `captchaOpen(onSubmit, opt_li?)` executa el comprovador dins d'una finestra emergent de vidre i retransmet `onSubmit`; en completar-se retorna `true`, i en tancar la finestra o en rebre una interrupció externa de `CAP_SIGNAL` retorna `undefined`.
- Integració: `captchaSolver(opt_li?)` retorna `[handler, abort]`, un processador FIFO serial de finestres emergents; `captchaSolve` és la instància per defecte i es pot passar directament a `netConf([[NET_ON_CAPTCHA, captchaSolve]])`. Quan es disparen diverses sol·licituds de verificació simultàniament, les finestres apareixen una per una segons l'ordre d'arribada; si una crida pendent a la cua és interrompuda per un `AbortSignal`, se n'abandona immediatament sense interrompre la finestra activa; interrompre la crida activa o tancar la finestra passa directament al següent element pendent.
- Codificació i descodificació: `js/codec.js` reutilitza `@i18n.site/icode` i exporta `challengeDecode` i `clickEncode`; les coordenades es transmeten directament com a arrays de números.

## Constants d'opcions (`[[clau, valor], ...]`)

- `CAP_PATH`: ruta o adreça `POST` per obtenir el marc del repte; per defecte, `/captcha`.
- `CAP_CHALLENGE`: marc binari `Uint8Array` del repte opcional precarregat; si el processament falla, es torna automàticament a `CAP_PATH`.
- `CAP_DOM`: node opcional del contenidor on muntar la finestra emergent.
- `CAP_SIGNAL`: `AbortSignal` opcional que, en cas d'interrupció, tanca la finestra emergent i cancel·la les sol·licituds pendents.
- `CAP_DONE`: crida d'acabament opcional que es desencadena un cop finalitzada la visualització de l'estat de superació.
- `SOLVER_FN` / `SOLVER_ABORT`: constants d'índex de la tupla retornada per `captchaSolver()`.
