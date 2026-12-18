# 중앙 정렬 엠보싱 그라데이션 제목 헤더

페이지 상단용 중앙 정렬 대형 제목 및 부제목 조합으로, `background-clip: text`와 Crisp 내부 그림자를 통해 선명한 판각 질감을 구현합니다。

## 사용 예시

```js
const [setTitle, setBrief, unmount] = H1(host, 'WebC', '간결한 크로스 플랫폼 컴포넌트 라이브러리')
```

## 파라미터 및 반환값

- `dom`: 마운트할 호스트 노드
- `title`: 메인 제목 텍스트
- `brief`: 부제목 텍스트
- 반환값 `[setTitle, setBrief, unmount]`: 제목 업데이트, 소개 문구 업데이트 및 언마운트 정리 함수
