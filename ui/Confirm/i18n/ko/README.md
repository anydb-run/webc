# 사용자 확인을 기다린 후 작업 실행

토큰 새로고침, 기록 삭제 등 재확인이 필요한 작업에 적합합니다. 확인을 클릭하면 `true`를 반환하고, 취소, Esc 키 누르기, 마스크 또는 하단의 닫기 버튼을 클릭하면 `false`를 반환합니다. 팝업이 닫히고 원래 포커스가 복구된 후, 호출 측에서 요청을 시작할지 결정합니다.

```js
if (await Confirm('토큰을 새로고침하시겠습니까?')) await refresh()
```

## 작업에 따라 버튼 이름 지정

```js
const accepted = await Confirm(
  '토큰을 삭제하시겠습니까?',
  '삭제 후에는 복구할 수 없으며, 관련 애플리케이션의 액세스 권한이 상실됩니다.',
  '토큰 삭제',
  '유지'
)
if (accepted) await removeToken()
```

- `Confirm(title, detail?, accept?, cancel?)`은 `Promise<boolean>`을 반환합니다. 제목은 필수이며, 설명은 기본적으로 숨겨지고 버튼은 기본적으로 '확인'과 '취소'로 표시됩니다.
- 모든 문구는 순수 텍스트로 표시됩니다. 열 때 포커스는 취소 버튼에 있으며, Tab 키로 버튼을 전환하고 Enter 또는 스페이스바를 눌러 현재 작업을 실행합니다.
- 각 호출은 독립적으로 대기합니다. 중첩하여 열었을 때 Esc 키는 가장 상단 팝업만 취소합니다.

## 문구 업데이트 및 미리 닫기

```js
const [result, init, close] = confirmOpen('토큰을 삭제하시겠습니까?')
init('토큰을 삭제하시겠습니까?', '삭제 후에는 복구할 수 없습니다.', '삭제', '유지')
```

- 페이지의 `$i18n` 콜백에서 `init(title, detail?, accept?, cancel?)`을 호출하여 포커스를 유지한 채 문구를 즉시 업데이트합니다. 기본 버튼 문구는 언어에 따라 자동으로 업데이트됩니다.
- 페이지 언마운트 시 `close()`를 호출하면 이번 확인만 취소되며, 반복 호출해도 영향이 없습니다. `await result`의 반환값은 `await Confirm(...)`와 동일합니다.
- 사용자 정의 [Box](https://webc.site/zh/ui/Box) 레이아웃을 사용할 때, `confirmMount(card, done)`은 `[init, unmount]`를 반환합니다. 버튼을 클릭하면 `done(true)` 또는 `done(false)`가 호출되며, 외부에서 닫기와 언마운트를 관리합니다.
