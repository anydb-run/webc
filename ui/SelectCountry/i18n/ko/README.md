# 검색 가능한 국가 또는 지역 선택 상자

목록을 펼쳐 바로 선택하거나, 현재 언어의 명칭, 영문명, 2자리 지역 코드 또는 국가 번호를 입력하여 필터링할 수 있습니다. 방향키와 Enter 키로 확정하고, Esc 키로 취소합니다. 입력창에는 현지화된 명칭이 표시되며, 콜백에서는 안정적인 2자리 지역 코드가 반환됩니다.

```js
const country = SelectCountry(form)
```

```js
const country = SelectCountry(form, onChange, 'CA')
country.setVal('JP')
```

- `SelectCountry(dom, onChange?, value?)`는 기본적으로 현재 인터페이스 언어에 따라 초기 지역을 추론합니다. 언어를 전환할 때 선택된 항목과 입력 중인 검색어를 유지합니다.
- `input`은 네이티브 입력창입니다. `getVal()`은 확정된 지역 코드를 반환합니다. `isEditing()`은 검색 중임을 나타냅니다.
- `setVal(code, notify = false)`는 선택을 업데이트하며, 기본적으로 콜백을 트리거하지 않습니다. `unmount()`는 노드, 리스너 및 언어 구독을 정리합니다.
- 선택기는 [SelectSearch](https://webc.site/zh/ui/SelectSearch)의 키보드 상호작용 및 가상 스크롤바를 재사용합니다. [InputPhone](https://webc.site/zh/ui/InputPhone)과 [country](https://webc.site/zh/ui/country) 데이터를 공유합니다. 한 지역은 한 번만 표시되며, 국가 번호를 공유하는 여러 지역은 각각 선택할 수 있습니다.
