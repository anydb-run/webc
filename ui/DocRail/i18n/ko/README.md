# 상단 네비게이션에 따라 위치와 높이가 조정되는 스틱 사이드바

사이드바에 `.DocRail`을 추가하여 본문과 나란히 배치합니다. 페이지를 스크롤하면 사이드바는 네비게이션 아래에 고정되고, 내용이 길 경우 독립적으로 스크롤할 수 있습니다.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- `--nav-top`은 스틱 위치를 제어하며 기본값으로 82px를 확보합니다.
- `--rail-gap`은 하단 여백을 제어하며 기본값으로 20px를 확보합니다. 최대 높이는 `100dvh`에서 이 두 값을 뺀 값입니다.
- [Menu](https://webc.site/zh/ui/Menu)와 [Timeline](https://webc.site/zh/ui/Timeline)에는 이미 사이드바 스타일이 포함되어 있습니다. 다중 열 레이아웃은 [DocGrid](https://webc.site/zh/ui/DocGrid)와 함께 사용할 수 있습니다.
