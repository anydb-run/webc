# 모달 팝업(오버레이, 닫기 버튼 및 Esc 키로 닫기 지원)

팝업은 중앙에 표시되며 카드 내용을 사용자 지정할 수 있습니다. 카드 하단의 원형 닫기 버튼이나 오버레이를 클릭하면 닫힙니다. 여러 팝업을 중첩했을 때 `Esc`를 누르면 가장 상단의 팝업만 닫힙니다.

## 내장 카드

`boxCard(cls?)`를 호출하여 팝업과 동일한 외관을 공유하는 카드를 생성합니다. `$add(dom, card)`로 페이지에 삽입하며, 내용은 호출 측에서 마운트합니다. 내장 카드는 오버레이, 닫기 버튼, 키보드 리스너가 없으므로 폼 미리보기에 적합합니다.

## 바인딩된 팝업

- [Confirm](https://webc.site/zh/ui/Confirm)은 `await Confirm(제목, 설명)`으로 사용자 확인을 기다립니다.
- [BoxMd](https://webc.site/zh/ui/BoxMd)는 `await BoxMd(url)`로 Markdown 문서를 표시합니다.
- [Auth](https://webc.site/zh/ui/Auth)는 계정 관리를 초기화하고 필요에 따라 로그인 방식을 등록한 후 `await authOpen()`을 직접 호출합니다.
- [Captcha](https://webc.site/zh/ui/Captcha)는 `const [, open] = init(load, submit)`을 사용한 후 `await open()`을 호출합니다.
- [I18n](https://webc.site/zh/ui/I18n)과 [Search](https://webc.site/zh/ui/Search)는 각각 `i18nOpen`과 `searchOpen`을 제공하며, 호출 후 수동으로 닫는 함수를 반환합니다.

## 사용자 작업 대기

```js
import { boxOpen } from './ui/Box/_.js'

const accepted = await boxOpen((card, done) => {
  const btn = document.createElement('button')
  btn.textContent = '확인'
  card.append(btn)
  btn.addEventListener('click', done)
  return () => btn.removeEventListener('click', done)
}, 'ConfirmBox', signal)
```

`boxOpen(render, cls, signal?, dom?)`에서 `done()`을 호출하면 승인을 의미하며 `true`를 반환합니다. 오버레이, 닫기 버튼, Esc 키 또는 중단 신호가 발생하면 `false`를 반환합니다. 닫힐 때는 먼저 콘텐츠를 언마운트하고 원래 포커스를 복원한 후 대기를 종료합니다.

## 팝업 및 결과 관리

- `boxDialog(render, cls, dom?)`는 `[result, close]`를 반환합니다. `done(value)`를 호출하면 완료되고 비즈니스 결과를 반환하며, `close()`를 호출해 닫으면 `await result`에서 `false`를 얻습니다.
- `boxScope(dialog)`는 `[open, dismiss]`를 반환합니다. `await open(...args)`로 결과를 기다립니다. 해당 페이지가 언마운트될 때 `dismiss()`를 호출하면 해당 페이지에서 열린 팝업만 닫히고, 이미 제출된 비즈니스 작업은 계속 실행됩니다.

## 닫기 직접 제어

```js
const close = Box((card, boxClose) => {
  const title = $div('Title')
  $txt(title, '알림 내용')
  $add(card, title)
  return () => {}
})
```

## 매개변수 설명

- 기본적으로 `Box(render, dom?, cls?, onClose?, closable?)`를 내보내며, 수동으로 닫는 함수 `close()`를 반환합니다.
- `render(card, boxClose)`: 모달 콘텐츠를 마운트하고 정리 클로저를 반환할 수 있습니다
- `dom`: 마운트 대상 컨테이너로, 기본값은 `$root()`
- `cls`: 루트 노드 `.Box`에 추가할 클래스명(예: `Wide` 와이드 모달)
- `onClose`: 모달이 닫힌 후의 알림 콜백
- `closable`：오버레이, 닫기 버튼 및 `Esc` 키로 닫기를 허용할지 여부. 기본값은 `true`
