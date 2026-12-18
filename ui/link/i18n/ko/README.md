# 사이트 내 새로고침 없는 인터셉트 및 외부 링크 새 탭 열기

브라우저 기반의 순수 JS 링크 분류 및 클릭 인터셉트 도구로, 동일 도메인 HTML 링크는 라우팅 또는 PJAX를 통해 새로고침 없이 처리하고, 외부 링크는 자동으로 새 탭에서 열리도록 설정합니다（웹 환경에서만 적용 가능）.

## 사용 예시

```js
import { linkBind } from './ui/link/_.js'

const un_link = linkBind(document, (url, same_doc, hash) => {
  if (same_doc) return
  pjaxGo(url)
})
```

## 내보내기 인터페이스

- `selfLink(a, e, skip_li)`：동일 도메인 HTML 링크의 기본 이동을 차단하고 `[url, same_doc, hash]`를 반환（외부 링크는 자동으로 `target="_blank"` 및 `rel="noopener noreferrer"`가 추가되며 `null`을 반환）
- `linkBind(root, onNav, skip_li)`：컨테이너에서 `click` 이벤트를 프록시하며, 콜백 시그니처는 `(url, same_doc, hash, link)`이고 언마운트 함수를 반환
- `DEFAULT_SKIP_LI`：기본적으로 건너뛰는 정적 리소스 접두사 목록（`/static/`、`/ls/`、`/font/` 등）
