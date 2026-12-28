# 팝업에서 Markdown 읽기

`webc add BoxMd`를 실행하여 사용자 약관, 도움말 문서 및 설명 페이지를 표시합니다. 호출 시 Markdown 파일 주소를 전달하세요.

```js
import BoxMd from './ui/BoxMd/_.js'

await BoxMd('/legal/$LANG/terms.md')
```

`BoxMd(url, dom?)`는 [Box](https://webc.site/zh/ui/Box)와 [Md](https://webc.site/zh/ui/Md)를 재사용합니다. 기본적으로 페이지 루트 노드에 마운트되며, 닫힐 때 원래 포커스를 복원합니다. `await BoxMd(url)`은 `false`를 반환합니다. 팝업은 읽기 전용이며, 닫아도 동의 기록이 제출되지 않습니다.

- 컴포넌트는 `GET` 요청으로 문서 주소를 가져오며, 서버가 성공 시 Markdown 텍스트를 직접 반환합니다. 컴포넌트는 `Response.text()`를 통해 본문을 읽으며, 네트워크 오류 또는 2xx가 아닌 응답 시 재시도 버튼을 표시합니다.
- 주소의 `$LANG`은 현재 언어로 대체되며, 예를 들어 `/legal/zh/terms.md`가 됩니다. 팝업 내에서 언어를 전환하면 다시 로드되고 이전 요청은 중단됩니다.
- 문서 첫 줄의 1단계 제목이 본문 위에 표시됩니다. 상대 링크와 이미지는 문서 디렉터리를 기준으로 처리됩니다.
- 팝업은 최대 뷰포트 높이의 76%를 차지하며, 본문 스크롤 영역은 최대 68%를 차지합니다. 짧은 문서는 내용에 따라 축소되고, 긴 문서는 [Scroll](https://webc.site/zh/ui/Scroll)의 가상 스크롤바를 통해 스크롤할 수 있으며 드래그, 스크롤 휠 및 터치 제어를 지원합니다.
- 팝업을 열면 즉시 [Load](https://webc.site/zh/ui/Load)를 표시하고, 동시에 문서를 요청하며 필요에 따라 렌더링 및 스크롤 컴포넌트를 로드합니다. 로딩 실패 시 재시도할 수 있습니다. `Esc`를 누르면 가장 상단 팝업만 닫힙니다. 수동으로 닫아야 하는 경우 네임드 내보내기 `mdDialog(url, dom?)`를 사용하세요. `[result, close]`를 반환하며, `close()`를 호출하여 팝업을 닫고 `await result`로 팝업 종료를 기다립니다.
