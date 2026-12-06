# 유체 글래스 기본 소재 및 디자인 토큰

전역 통일된 `:root` CSS 디자인 변수 토큰과 `.Lg` 반투명 유체 글래스 표면 클래스를 제공하며, 호스트가 변수를 오버라이드하여 테마를 커스터마이즈하도록 지원합니다.

## 사용 예시

```js
const panel = $div('Lg')
```

## 내장 변수 및 스타일

- 색상 토큰：`--c-ink`、`--c-title`、`--c-txt`、`--c-sub`、`--c-muted`、`--c-main`、`--c-ok`、`--c-err`、`--c-line`、`--c-line-h`
- 표면 그라디언트：`--bg-glass`、`--bg-card`、`--bg-card-h`、`--bg-pop`、`--bg-code`、`--bg-main`、`--bg-err`
- 그림자 및 서체：`--sh-in`、`--sh-card`、`--sh-pop`、`--font-mono`
- 스타일 클래스 `.Lg`：반투명 글래스 블러 배경、얇은 테두리 및 상단 내부 하이라이트
