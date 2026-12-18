# 태그별로 카드를 필터링하는 드롭다운 선택기

서버에서 직접 렌더링된 `.TagFilter` 드롭다운(`ui/Select`의 DOM 구조)을 상호작용 가능한 `Select`로 하이드레이션하며, 태그를 선택하면 scope 내에서 일치하지 않는 `.TlCard`와 표시할 카드가 없는 `.TlYear`을 숨깁니다.

## 사용 예시

```js
// 페이지에서 직접 렌더링하거나 복제한 scope 내에 .TagFilter와 .TlCard[data-tag]가 포함됩니다
const un = tagFilter(scope)
```

## 규약

- 옵션 노드는 `.Opt[data-val]`이며, `data-val`이 비어 있으면 전체를 의미합니다. `.OptTxt`는 태그 이름이고, 선택적으로 `.OptMeta`는 글 개수입니다
- 카드 `.TlCard[data-tag]`는 공백으로 구분된 태그 슬러그입니다
- 언마운트 함수를 반환합니다. 복제한 드로어 콘텐츠에 대해 다시 호출할 수 있으며, 각각 독립적으로 필터링됩니다
