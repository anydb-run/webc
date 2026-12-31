# 상단 네비게이션에 따라 위치와 높이가 조정되는 스틱 사이드바

사이드바에 `.DocRail`을 추가하여 본문과 나란히 배치합니다. 페이지를 스크롤하면 사이드바는 네비게이션 아래에 고정되고, 내용이 길 경우 독립적으로 스크롤할 수 있습니다.

```js
import './ui/DocRail/_.js'

const aside = $div('DocRail')
```

- 문서 탐색, 목차 및 블로그 타임라인에는 [Scroll](https://webc.site/zh/ui/Scroll) 스크롤 목록을 사용하며, 제목과 필터링 바는 상단에 고정됩니다. 목록이 사용 가능한 높이를 초과하면 스크롤하거나 슬라이더 영역으로 포인터를 이동하여 스크롤 바를 볼 수 있습니다. 게시물을 전환할 때 현재 항목이 시야 안으로 스크롤됩니다.
- `--nav-top`은 스틱 위치를 제어하며 기본값으로 82px를 확보합니다.
- `--rail-gap`은 하단 여백을 제어하며 기본값으로 20px를 확보합니다. 최대 높이는 `100dvh`에서 이 두 값을 뺀 값입니다.
- [Menu](https://webc.site/zh/ui/Menu)와 [Timeline](https://webc.site/zh/ui/Timeline)에는 이미 사이드바 스타일이 포함되어 있습니다. 다중 열 레이아웃은 [DocGrid](https://webc.site/zh/ui/DocGrid)와 함께 사용할 수 있습니다.
