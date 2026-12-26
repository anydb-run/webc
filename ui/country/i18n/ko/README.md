# 국가 및 지역명, 검색 별칭 및 전화 국가번호

[SelectCountry](https://webc.site/zh/ui/SelectCountry)와 [InputPhone](https://webc.site/zh/ui/InputPhone)은 지역 코드와 현지화 이름을 공유합니다. 호출 시 [$i18n](https://webc.site/zh/ui/$i18n)의 현재 언어 `LANG`을 전달합니다.

- `likelyRegion(lang)`은 언어 태그의 지역을 우선 사용하며, 해당 값이 없으면 `Intl.Locale`로 일반적으로 사용되는 지역을 추론합니다.
- `regionNames(lang)`은 조회 함수 `(iso) => [name, alias_li]`를 반환합니다. 2자리 지역 코드를 전달하면 현지화된 이름과 검색 별칭을 얻을 수 있습니다. 별칭에는 지역 코드, 해당 언어의 약칭, 영어 이름이 포함됩니다.
- `countryOptions(lang)`는 [SelectSearch](https://webc.site/zh/ui/SelectSearch) 옵션을 생성합니다. 각 항목은 `[지역 코드, 현지화된 이름, '', 검색 별칭 목록]` 형식이며 지역별로 중복을 제거한 뒤 현재 언어 기준으로 정렬합니다. 동일 지역의 여러 국가번호도 모두 검색에 사용할 수 있습니다.
- `localizedOptions(build)`는 캐싱된 언어 옵션 팩토리 `(lang) => options`를 반환합니다. 동일 언어에 대해 동결된 배열과 별칭 목록을 재사용하므로 `SelectCountry` 또는 사용자 정의 선택기에서 빌드 결과를 재사용하는 데 적합합니다.
- `dial.js`는 기본 내보내기로 SMS 국가번호 목록을 제공합니다. 각 행은 지역 코드와 '+' 기호가 붙은 국가번호입니다. 이 목록은 [알리바바 클라우드 전화 코드](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)와 [SMS 송신 대상국 목록](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland)을 근거로 정리되었습니다. 국가 선택 목록에는 [유엔 통계국 M.49 지역 표](https://unstats.un.org/unsd/methodology/m49/overview/)에 독립적인 SMS 항목이 없는 지역도 포함됩니다.
