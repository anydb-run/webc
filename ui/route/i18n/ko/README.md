# 경량 History API 단일 페이지 라우터

브라우저 History API 기반 순수 JS 단일 페이지 라우팅 도구(웹 환경 전용, Lynx 비지원)로, 동일 출처 상대 링크를 자동으로 가로채며 앞/뒤 이동을 지원합니다.

## 사용 예시

```js
import { routeInit } from './ui/route/_.js'

const [go, unmount] = routeInit((path) => {
  renderPage(path)
})
```

## 내보내기 API

- `pathNorm(pathname)`：경로 앞뒤의 불필요한 슬래시를 제거하고 정규화
- `routeInit(onRoute, skip_li)`：`popstate` 및 사이트 내 `<a>` 클릭 전이 수신(기본적으로 `/doc/`, `/ls/` 등 정적 경로 접두사 제외), `[go, unmount]` 반환
