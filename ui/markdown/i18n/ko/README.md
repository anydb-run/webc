# markdown 정규식 없는 상태 머신 Markdown 파서

순수 JS 상태 머신으로 구현한 CommonMark / GFM / Frontmatter / Math Markdown 파서 및 HTML 컴파일러. 핵심 파싱 코드는 정규식이 전혀 없으며, 동형 HTML 보안 필터를 내장하고 필요에 따라 `ui/math`를 동적으로 임포트하여 수식을 렌더링합니다.

## 사용법

```js
import render, { mdBrief, parse, toHtml } from '@webc.site/ui/markdown.js'

// 비동기 렌더링: 수식이 감지된 경우에만 ui/math와 WOFF2 폰트를 동적으로 로드합니다.
const { html, title, desc, toc_li, meta, has_math } = await render(md_text)

// 동기 파싱 및 렌더링
const ast = parse(md_text)
const sync_res = toHtml(md_text)
const [h1_title, body] = mdBrief(md_text)
```

## 특징

- 브라우저, Node 및 Bun과 호환되는 순수 문자 기반 정규식 상태 머신
- Frontmatter 지원(`tag`, `date`, `author`, `publish`만 인식하며 모두 생략 가능. `tag: #a #b` 또는 리스트 형식 사용 가능. `publish: false`인 페이지는 빌드 시 직접 건너뛰고, 제목은 첫 번째 H1만 가져옴), GFM 표, 할일 체크박스, GitHub Alert 인용 블록, 제목 앵커 TOC 지원
- 동형 상태 머신 XSS 필터를 내장하여 `javascript:`, `vbscript:`, 이미지 이외의 `data:`, 그리고 위험한 태그/이벤트를 차단합니다.
- `$100`과 같은 가격과 `$E=mc^2$` / `$$...$$`와 같은 인라인 수식을 자동으로 구분하며, 필요에 따라 `../math/_.js`를 동적으로 임포트합니다.
