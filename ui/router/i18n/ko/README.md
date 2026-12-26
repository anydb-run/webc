# 클라이언트 라우팅 및 페이지 전환

필수 함수 4개로 라우팅을 초기화합니다. 선택적 동작을 구성한 후 `mount(main)`을 호출하여 메인 컨테이너에 바인딩하고 사이트 내 링크 인터셉트를 시작합니다.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## 필수 함수 4개

- `routeParse(pathname, hash)`는 `[lang, out, hash, canonicalPath?]`를 반환하며, 각각 언어, 페이지 식별자, 앵커 및 정규화된 경로입니다.
- `pageLoad(lang, out, signal)`는 페이지 데이터를 가져와 `[RT_OK, page_li, side_li?]`를 반환합니다. 페이지를 찾을 수 없을 경우 `[RT_NOT_FOUND, page_li]`를, 네트워크 오류 시 `[RT_NET_ERR, err]`를 반환합니다.
- `viewLoad(page_li, is_nf, signal)`는 뷰 모듈을 로드하며, `is_nf`는 404 페이지인지 여부를 나타냅니다.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)`는 뷰를 마운트하며, 해당 페이지의 언마운트 함수를 반환할 수 있습니다.

## 선택적 동작

- `setKeepScroll(['ui/index'])`는 페이지 식별자에 따라 스크롤 위치를 기억할 목록을 지정합니다. 페이지를 떠날 때 경로와 쿼리 파라미터를 기준으로 위치를 저장하며, 일반 링크로 돌아올 경우 뷰 마운트 직후에 즉시 복구합니다. 앵커가 있는 링크는 우선 목표 위치로 이동하며, 브라우저의 뒤로/앞으로 가기 시에도 떠날 때의 위치를 복구합니다.
- `setSkip(prefix_li)`는 건너뛰는 경로 접두사를 설정합니다. `setHashRoute(true)`는 오프라인 앵커 라우팅에 사용됩니다. `setCache(false)`, `setPrefetch(false)`는 각각 페이지 캐시와 호버 프리페치를 비활성화합니다.
- `setOnStart(fn)`은 요청 전에 `fn(url)`을 실행하며, 로딩을 중단하라는 지시를 반환할 수 있습니다. `setInitialCleanup(fn)`은 초기 페이지의 언마운트 로직을 제공합니다.
- `setOnSwap(fn)`은 뷰가 교체되기 전에 `fn(page_li, side_li, route_li, is_nf, signal)`를 실행합니다. `setOnDone(fn)`은 완료 후 `fn(url, canonicalPath, hash, is_nf)`를 실행합니다. `setOnError(fn)`은 `fn(url, err)`를 받습니다.

## 페이지 작업

`go(url, force?)`는 내비게이션을 시작합니다. `curState()`는 현재 위치를 읽어오고, `cacheClear()`는 캐시를 지웁니다. 애플리케이션을 종료할 때 `unmount()`를 호출하여 진행 중인 요청을 중단하고, 리스너를 제거하며, 현재 페이지를 언마운트합니다.
