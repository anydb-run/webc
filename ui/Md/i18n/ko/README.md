# 경량 보안 Markdown 렌더링 컴포넌트

Markdown 텍스트를 빈틈없는 캔버스 레이아웃 노드로 렌더링하고, 위험한 링크 프로토콜을 필터링하며 `Code` 코드 블록과 복사 버튼을 내장합니다.

## 연동 핵심 사항

컨테이너와 Markdown 텍스트만 전달하면 본문이 표시되며, 코드 블록과 복사 버튼은 컴포넌트에 의해 마운트됩니다. 호출 측에서 이미 정적 HTML을 생성한 경우 `mdHydrate(root)`를 사용하여 코드 블록을 제어하고 본문이 중복 렌더링되는 것을 방지합니다.

## 사용 예시

```js
const [setMd, unmount] = Md(host, '# 제목\n\n본문 내용')
```

코드 텍스트는 즉시 표시됩니다. 코드 블록을 만나면 `Code`와 `Copy`를 로드하며, 대기 중에는 우측 상단에 작은 `Load`가 표시됩니다. 로드에 실패하더라도 수동으로 텍스트를 선택할 수 있습니다. [markdown](https://webc.site/zh/ui/markdown)의 `mdOptions()`을 통해 렌더링 옵션을 생성하여 네 번째 파라미터로 전달합니다. `setMd(next_md, next_opt)`를 호출하여 내용을 업데이트하고, 언마운트 시 `unmount()`를 호출합니다.

## 동일한 문서 내의 여러 플로우차트

각 차트는 `mermaid` 코드 블록 하나에 작성한다. 첫 번째 차트가 렌더러 다운로드를 트리거하고, 나머지 차트는 동일한 로딩을 공유한다. 대기 중 각 차트가 위치한 자리에는 [Load](../Load/)가 표시된다. 플로우차트가 없는 아티클은 렌더러를 다운로드하지 않는다.

예를 들어, 아래 두 차트는 동일한 노드 번호를 사용할 수 있으며 서로 영향을 주지 않는다.

```mermaid
flowchart LR
  A[기사 편집] ==>|저장| B[페이지 생성]
```

```mermaid
graph LR
  A[페이지 열기] ==>|필요 시 로드| B[플로우차트 표시]
```

모듈 로딩 실패, 차트 유형 미지원, 또는 차트에 노드가 없는 경우, 해당 소스코드를 보존한다. 본문을 업데이트하거나 컴포넌트를 언마운트한 후, 기존 로딩 태스크가 새로운 내용을 덮어쓰지 않는다.

## 파라미터 및 내보내기

- 기본 내보내기 `Md(dom, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`은 문서 컨테이너를 마운트하고 `[setMd, unmount]`를 반환합니다. `setMd(next_md, next_opt)`는 본문과 옵션을 교체합니다.
- `codeMount(host, code, lang)`으로 코드 블록을 사용자 정의할 수 있다. `host`는 코드 블록 플레이스홀더 노드, `code`는 코드 텍스트, `lang`는 펜스 언어 식별자이다. 반환 값의 두 번째 항목이 언마운트 함수로 사용된다. 이 콜백을 전달하면 플로우차트를 포함한 모든 코드 블록을 인수하게 된다.
- `opt`에는 [markdown](https://webc.site/zh/ui/markdown)의 렌더링 옵션을 전달할 수 있으며, `breaks`, `strip_h1`, `heading_ids`, `ext_blank`, `href_prefix`, `src_prefix`, `hrefResolve`, `mathRender`, `font_url`이 포함됩니다.
- 선택적 콜백 `onTitle(title)`은 최초 렌더링 시와 본문이 교체될 때마다 첫 줄의 1단계 제목을 동기적으로 받습니다. 제목이 없는 경우 빈 문자열을 받습니다. 팝업 제목을 업데이트하는 데 직접 사용할 수 있습니다.
- 제목과 메타데이터만 읽어야 하는 경우 `@webc.site/ui/markdown.js`에서 `mdBrief`를 가져오면 컴포넌트 스타일 로드를 피할 수 있습니다.
- 명명 내보내기 `mdSplit(md_text = '')`는 첫 번째 `# ` 제목을 요약으로 추출하여 `[brief, body, meta]`를 반환합니다.
- 명명 내보내기 `mdRender(host, md_text = '', codeMount, opt = MD_DEFAULT, onTitle)`은 내용을 지정된 노드에 직접 렌더링하고 정리 함수를 반환합니다.
- 네임드 익스포트 `mdHydrate(root)`: 정적 페이지의 플로우차트와 일반 코드 블록에 각각 렌더러와 복사 버튼을 로드한다. 반환된 언마운트 함수가 원래 노드를 복원한다.
