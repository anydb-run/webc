# 적응형 아이콘 버튼 바

`webc add DropBar`를 실행합니다. 버튼 바는 원형 아이콘을 순서대로 한 줄로 표시합니다. 공간이 부족하면 마지막 위치에 삼각형 버튼이 표시되고, 클릭하면 [DropGrid](https://webc.site/zh/ui/DropGrid)가 펼쳐집니다. 컨테이너가 넓어지면 추가 버튼이 다시 줄 안으로 돌아옵니다.

```js
import DropBar from './ui/DropBar/_.js'

const [init, unmount] = DropBar(form, [
  [google, 'Google'],
  [github, 'GitHub'],
  [apple, 'Apple']
])
init('로그인 방법 더 보기', ['Google', 'GitHub', 'Apple'])
```

- `DropBar(dom, item_li, cls?)`는 컨테이너, `[콜백, 아이콘 클래스명]` 목록 및 선택적인 버튼 바 스타일 클래스를 인수로 받습니다. `.Google > .Ico`와 같은 아이콘 스타일은 줄 안과 패널 모두에 동시에 적용됩니다.
- `init(title, label_li, aria_li?)`는 펼치기 버튼의 스크린 리더 이름, 패널 문구 및 선택적인 줄 안 버튼의 스크린 리더 문구를 설정합니다. 세 번째 인수를 생략하면 패널 문구를 재사용합니다.
- `unmount()`는 크기 감시를 해제하고, 팝업을 닫으며 버튼을 제거합니다.
