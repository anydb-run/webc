# 경량 보안 Markdown 렌더링 컴포넌트

Markdown 텍스트를 빈틈없는 캔버스 레이아웃 노드로 렌더링하고, 위험한 링크 프로토콜을 필터링하며 `Code` 코드 블록과 복사 버튼을 내장합니다.

## 사용 예시

```js
const [setMd, unmount] = Md(host, '# 제목\n\n본문 내용')
```

## 파라미터 및 내보내기

- 기본 내보내기 `Md(dom, md_text)`: 문서 컨테이너에 마운트하고 `[setMd, unmount]`를 반환
- 명명 내보내기 `mdSplit(md_text)`: 첫 번째 줄의 `# `를 요약으로 추출하고 `[brief, body]`를 반환
- 명명 내보내기 `mdRender(host, md_text)`: 콘텐츠를 지정된 노드에 직접 렌더링하고 정리 함수를 반환
- `mdHydrate(root)` 내보내기 함수 이름 지정: 정적 렌더링된 `pre.MdCode` 코드 블록을 자동으로 컨테이너로 감싸고 `Copy` 복사 버튼을 마운트하며, 언마운트 함수를 반환합니다.
