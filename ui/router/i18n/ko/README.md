# 순수 배열 프로토콜 기반 클라이언트 JSON 증분 라우터

동일 출처 사이트 내 링크를 가로채 순수 배열 데이터를 로드하여 새로고침 없이 페이지를 전환합니다. 동시 요청 취소, 메모리 캐시, 호버 시 미리 로딩, 스크롤 위치 기억, 404 시 현재 화면 유지 전환, 로딩 진행률 훅을 지원합니다.

## 사용 예시

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## 매개변수 및 내보내기

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: 라우터를 초기화하고 `[go, curState, cacheClear, unmount]`를 반환합니다
- 선택 설정: `main`(주 컨테이너 또는 선택자, 기본값 `main.SiteMain`), `skip_li`(건너뜀 접두사), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- 상태 코드: `RT_OK`(`0`), `RT_NOT_FOUND`(`1`), `RT_NET_ERR`(`2`)
- 라우트 튜플 인덱스: `R_LANG`(`0`), `R_OUT`(`1`), `R_HASH`(`2`), `R_CANON`(`3`)
- 반환 튜플 인덱스: `RT_GO`(`0`), `RT_CUR`(`1`), `RT_CLEAR`(`2`), `RT_UNMOUNT`(`3`)
