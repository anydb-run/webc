# 국가 또는 지역별 지역번호를 검색할 수 있는 휴대폰 번호 입력란

[SelectSearch](https://webc.site/zh/ui/SelectSearch)를(을) 사용하여 지역번호, 현재 언어의 지역명, 영문 명칭 또는 2자 지역 코드로 필터링합니다. ↑↓ 키로 선택하고, Enter로 확인하며, Esc로 취소합니다. 휴대폰 번호 입력란에 + 기호가 포함된 전체 번호를 붙여넣을 수도 있습니다.

```js
const phone = InputPhone(form)
phone.init('휴대폰 번호')
phone.setName('checkout')
```

```js
const { input, init, number, selection, unmount } = InputPhone(
  form, '+14165550123', 'CA+1'
)
init('휴대폰 번호', '4165550123')
input.required = true
// Send number() when the form is submitted.
```

- `InputPhone(dom, value = '', selected = '')`의 세 번째 인수는 지역과 지역번호를 지정합니다. 초기값에 지역 번호 또는 + 기호로 시작하는 전체 번호를 입력할 수 있으며, 전체 번호는 가장 긴 지역번호 기준으로 분해됩니다.
- `init(label, hint?)`는 해당 위치에 휴대폰 번호 라벨과 안내 문구를 갱신합니다. UI 언어를 변경하면 지역명은 브라우저의 `Intl.DisplayNames`를 통해 갱신됩니다.
- `input`은(는) 지역 번호 입력란입니다. 지역번호를 변경하면 해당 입력란의 `input` 이벤트도 트리거됩니다.
- `number()`는 + 기호와 지역번호를 포함하는 번호 문자열을 반환합니다. 공백, 괄호, 하이픈은 제거하고 선행 0은 보존합니다. 지역번호가 유효하지 않거나, 지역 번호가 비어 있거나, 숫자가 아닌 문자가 포함되거나, 총 자릿수가 15자를 초과하는 경우 빈 문자열을 반환합니다. 각 지역의 번호 규칙은 비즈니스 측에서 검증합니다.
- `selection()`는 지역 코드와 국가 코드로 구성된 옵션 식별자를 반환합니다. 예를 들어 `CA+1`. 다시 마운트할 때 이 값을 전달하면 동일한 국가 코드를 공유하는 지역을 구별할 수 있습니다.
- `preference()`는 선택된 지역 식별자를 반환하며, 자동 추론 시에는 빈 문자열을 반환합니다. 다시 마운트할 때 이 값을 전달하면 자동 매칭 동작을 유지할 수 있습니다.
- `unmount()`는 드롭다운을 닫고, 저장소 바인딩을 해제하며, 노드·리스너·언어 구독을 제거합니다.

## 기본 국가 코드와 로컬 메모리

초기 번호와 지역을 지정하지 않으면, 동일한 이름의 기록을 우선 읽습니다. 기록이 없으면 [$i18n](https://webc.site/zh/ui/$i18n)의 현재 언어 `LANG`을(를) 통해 [country](https://webc.site/zh/ui/country)로 자주 사용되는 지역을 추론합니다. 예: `zh`는 +86, `zh-TW`는 +886, `ja`는 +81을 선택합니다. 지역이 SMS 목록에 없으면 +86을 사용합니다. 편집되지 않은 빈 입력 필드만 언어 전환 시 기본 국가 코드를 따릅니다.

기본적으로 로컬 저장소를 읽거나 쓰지 않습니다. `setName('checkout')`을(를) 호출하면 입력 필드의 `name`이 `checkout`가 되며, [storeBind](https://webc.site/zh/ui/storeBind)를 통해 `webc:phone:checkout`에 가장 최근 입력된 지역, 국가 코드, 로컬 번호를 기록합니다. 동일한 이름의 인스턴스는 같은 페이지와 동일 출처 탭 간에 동기화됩니다. 수신자·연락처 등 독립된 필드는 서로 다른 이름을 사용해야 합니다.

번호를 지워도 국가 코드는 유지됩니다. `setName('')`을(를) 호출하면 동기화가 중지되며, 현재 값과 기존 기록은 유지됩니다. 번호는 브라우저에 평문으로 저장되므로 공용 기기에서는 사용에 주의해야 합니다.

## 국가 코드 출처

국가 코드는 [알리바바 클라우드 국제 전화 코드](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)를 기준으로 정리하고, [SMS 대상 지역 목록](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland)에 따라 [네덜란드 카리브해 국가 코드 +599](https://www.itu.int/dms_pub/itu-t/opb/sp/T-SP-OB.1190-2020-OAS-PDF-E.pdf#page=26)를 보충했습니다. 목록은 로컬에 저장되며, 실제 발송 가능 범위는 SMS 서비스 개통 현황에 따라 달라집니다.
