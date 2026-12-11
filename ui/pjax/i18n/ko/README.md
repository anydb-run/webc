# 새로고침 없는 SSG 페이지 소프트 네비게이션 및 고립 페이지 생명주기

`ui/link` 및 Fetch + DOMParser 기반 점진적 향상 PJAX 엔진(Web 환경 전용): 동일 출처 대상 HTML을 자동으로 가져오고, 헤더 스타일과 필요 시 모듈 스크립트를 동기화하며, 기존 페이지 고립 환경을 해제하고 새 페이지 고립 환경을 마운트합니다.

## 사용 예시

```js
import { PJAX_MAIN, PJAX_SWAP, pjaxHook, pjaxInit } from './ui/pjax/_.js'

pjaxInit([
  [PJAX_MAIN, 'main.SiteMain'],
  [PJAX_SWAP, (next_doc, url, path, hash) => syncHeader(next_doc)]
])

pjaxHook('doc', (main, url, path, hash) => mountDocIslands(main))
```

## 내보내기 인터페이스 및 설정 상수

- `pjaxInit(conf_li)`: `[[PJAX_XXX, val], ...]` 형식으로 설정 전달(`PJAX_MAIN`, `PJAX_SKIP`, `PJAX_SWAP`, `PJAX_DONE`, `PJAX_CACHE`), `[go, unmount]` 반환
- `pjaxHook(key, mountFn)`: 여러 진입점 Bundle에 걸쳐 페이지 고립 환경 마운트 콜백 `mountFn(main, url, path, hash) => unmount`를 멱등적으로 등록
- `pjaxGo(url)`: 프로그래밍 방식으로 사이트 내 새로고침 없는 네비게이션 트리거
