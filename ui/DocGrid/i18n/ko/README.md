# 반응형 문서 및 페이지 정렬 레이아웃 골격

순수 스타일의 반응형 그리드 시스템으로, `Lg` 레이아웃 토큰을 재사용하여 `.PageW` 최대 너비 정렬 프레임, 3단 문서(`.DocGrid`)와 2단 데모(`.Col2`) 배치 규격을 제공합니다.

## 사용 예시

```js
import './ui/DocGrid/_.js'

const main = $div('PageW'),
  grid = $div('DocGrid WideSide')
```

## 스타일 클래스 설명

- `.PageW`：`--w-max`(기본값 `1360px`)와 `--pad-x`를 재사용하고 `.Nav`와 좌우 픽셀 단위로 정렬(사이드바 등 콘텐츠에 더 이상 마이너스 마진 보정이 필요 없음)
- `.DocGrid`: 3단이 `.PageW`를 가득 채우며(`--w-side` + `minmax(0, 1fr)` + `--w-toc`), 좁은 화면에서는 우측 `.Toc`이 자동으로 접히고 단일 단으로 수렴됩니다
- `.DocGrid.NoSide`: 왼쪽 내비게이션이 없는 2단 레이아웃
- `.DocGrid.NoToc`: 우측 목차가 없을 때 우측 열을 해제하여 본문 영역이 남은 너비를 활용할 수 있도록 합니다(`.WideSide`, `.NoSide`와 조합 지원)
- `.DocGrid.WideSide`: 좌측 열을 넓히며(`--w-side-wide`, 타임라인 카드 목차에 적합), `860px` 이하에서는 단일 단으로 수렴됩니다
- `.Col2`: 2단 등분 컨테이너(`.Col` 하위 열과 함께 사용), `900px` 미만에서는 1단으로 접힙니다
