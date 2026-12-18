# 밝은 톤 코드 표시 컨테이너 및 원클릭 복사

밝은 톤의 미세 그라데이션 유리 질감 코드 블록과 단일 줄 명령어 박스로, `Copy` 아이콘 복사 버튼이 내장되어 있습니다.

## 사용 예시

```js
const [setText, unmount] = Code(host, 'bun x @webc.site/cli add Copy', 'sh', true)
```

## 매개변수 및 반환값

- `dom`：마운트할 호스트 노드
- `text`：초기 코드 문자열로, 이후 `setText(text)`를 통해 제자리에서 업데이트됩니다
- `lang`：선택적 언어 식별자
- `inline`：단일 줄 컴팩트 명령어 모드 활성화 여부, 기본값 `false`
- 반환 `[setText, unmount]`：콘텐츠 업데이트 함수와 언마운트 정리 함수
