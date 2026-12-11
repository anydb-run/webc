# Мягкие переходы по страницам SSG без перезагрузки и жизненный цикл изолированных областей

Двигатель PJAX с прогрессивным улучшением на основе `ui/link` и Fetch + DOMParser (только для Web-среды): автоматически загружает HTML целевой страницы из того же домена, синхронизирует стили заголовков и скрипты модулей по требованию, отключает старую изолированную область и подключает новую.

## Примеры использования

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## Экспорт API и константы конфигурации

- `pjaxInit(conf_li)`: принимает конфигурацию в формате `[[PJAX_XXX, val], ...]` (`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), возвращает `[go, unmount]`
- `pjaxHook(key, mountFn)`: обеспечивает идемпотентную регистрацию обратного вызова подключения изолированных областей страниц в бандлах с несколькими точками входа: `mountFn(main, url, path, hash) => unmount`
- `pjaxGo(url)`: программно инициирует переход по странице без перезагрузки
