# 사이트 내 새로고침 없는 인터셉트 및 외부 링크 새 탭 열기

브라우저 전용 순수 JS 링크 분류 및 클릭 차단 도구입니다. 동일 출처 HTML 링크는 라우터가 제어하고, 외부 링크는 자동으로 새 창에서 열립니다(Web 전용).

## 연동 요점

컨테이너 내에 여러 동적 링크가 있는 경우 `linkBind(root, onNav)`는 한 번만 바인딩합니다. `onNav`는 대상 주소, 동일 페이지 여부, 앵커 및 원본 링크를 받습니다. [라우터](https://webc.site/zh/ui/router)가 이미 제어하는 페이지는 중복 바인딩할 필요가 없습니다. 컨테이너를 언로드할 때 반환된 언바인딩 함수를 실행합니다.

## 사용 예시

```js
import { linkBind } from './ui/link/_.js'

const bindLinks = (root, navigate) =>
  linkBind(root, (url, same_doc, hash) => {
    if (same_doc) location.hash = hash
    else navigate(url)
  })
```

## 내보내기 인터페이스

- `selfLink(a, e, skip_li?, local?)`: 동일 출처 HTML 링크의 기본 이동을 차단하고 `[url, same_doc, hash]`를 반환합니다(외부 링크는 자동으로 `target="_blank"`와 `rel="noopener noreferrer"`가 추가되며 `null`을 반환).
- `linkBind(root, onNav, skip_li?, local?)`: 컨테이너에서 `click` 이벤트를 프록시하며, 콜백 시그니처는 `(url, same_doc, hash, link)`입니다. 언로드 함수를 반환합니다.
- `DEFAULT_SKIP_LI`：기본적으로 건너뛰는 정적 리소스 접두사 목록（`/static/`、`/ls/`、`/font/` 등）
- `local`의 기본값은 `false`입니다. 로컬 파일 미리보기 시 `true`를 전달하면 동일 프로토콜의 루트 경로 및 앵커 링크를 차단할 수 있습니다.
