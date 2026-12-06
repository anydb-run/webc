# ক'ম্প'নেণ্ট বিকাশ প্ৰক্ৰিয়া

Web আৰু Lynx দুয়ো প্ল্যাটফৰ্মৰ বাবে চাৰি-স্তৰৰ পুনৰ্ব্যবহাৰযোগ্য ক'ম্প'নেন্ট আৰ্কেচাৰ আৰু বিকশন চক্ৰ।

## ১. স্তৰীকৰণ আৰু সাধাৰণ কোড পুনৰ্ব্যবহাৰ

- প্ল্যাটফৰ্ম প্ৰিমিটিভ স্তৰ [pkg/](../../pkg/)：ক্ৰছ-প্ল্যাটফৰ্ম ন'ড mapping, ৰিঅেক্টিভিটি আৰু কম্পাইলাৰ ৰাখি, ভিজ্যুৱেল থিম বা বিজনেছ ল'িক নে-লিখা
- প্ৰকৃষ্টি JS টুল স্তৰ (`ui/<name>/`, সৰু camelCase নামকৰণ, যেনে [scrollHide](../../ui/scrollHide/), [outTap](../../ui/outTap/), [key](../../ui/key/), [store](../../ui/store/), [rx](../../ui/rx/), [route](../../ui/route/))：ক্ৰছ-ক'ম্প'নেন্ট পুনৰ্ব্যবহাৰৰ বাবে প্ৰকৃষ্টি JS আচৰণ আৰু টুল ল'িক ৰাখি; `_.styl` আৰু `demo/` নাই, প্ৰথম শ্ৰেণিৰ module হিচাপে `webc add`, CDN single-file import আৰু ডিছপ্লে সাইটৰ "প্ৰকৃষ্টি JS টুল" বিভাগত দেখুৱাব পাৰি (বিস্তাৰিত পৃষ্ঠাত কেৱল install কৰা অৱস্থা আৰু ড'কুমেন্টেশ্যন দেখুৱা)
- মৌলিক স্টাইল ক'ম্প'নেন্ট স্তৰ (`style` শ্ৰেণী, ডাঙৰ PascalCase নামকৰণ)：যেনে [Lg](../../ui/Lg/) (ডিছাইন ট'কেণ আৰু গ্লাছ মেটাৰিয়েল), [Bg](../../ui/Bg/) (নিৰ্বিৰতি canvas background), [Btn](../../ui/Btn/) (একক button প্ৰণালী), `_.js`-ত কেৱল নিজৰ `_.styl` আৰু নিৰ্ভৰিত মৌলিক ক'ম্প'নেন্ট import কৰা হৈছে
- interact আৰু কনটেন্ট ক'ম্প'নেন্ট স্তৰ (`ui` শ্ৰেণী, ডাঙৰ PascalCase নামকৰণ)：মৌলিক স্টাইল ক'ম্প'নেন্ট আৰু প্ৰকৃষ্টি JS টুল module পুনৰ্ব্যবহাৰ কৰি, pure function mount interface export কৰি `unmount` ঘূৰাই দিয়া
- ডিছপ্লে সাইট assembly স্তৰ [site/](../../site/)：কেৱল route, `/ls` আৰু `/doc` data fetch আৰু দুই-কলাম skeleton ৰাখি, সাধাৰণ interact আৰু টুল সকলো `ui/`-ত ৰাখি

## ২. scaffold আৰু directory প্লেনিং

- নতুন ক'ম্প'নেন্ট তৈয়াৰ কৰাৰ আগতে [ui/](../../ui/) ত ইতিমধ্যে থকা ক'ম্প'নেন্ট আৰু [ক'ম্প'নেন্ট সূচী](./README.md#builtin-komponent) চাওক, পুনৰ্ব্যবহাৰ কৰিব পৰা মৌলিক functionality প্ৰাধান্যে পুনৰ্ব্যবহাৰ বা বিস্তাৰ কৰক।
- command চলাই directory skeleton তৈয়াৰ কৰক, ক'ম্প'নেন্টৰ নাম PascalCase (ডাঙৰ camelCase) ব্যৱহাৰ কৰক:

```sh
bun new Alert
```

- Directory structure নিয়ম:
  - `ui/<Comp>/_.js`：ক'ম্প'নেন্টৰ মূল entry point
  - `ui/<Comp>/_.styl`：ক'ম্প'নেন্টৰ স্টাইল
  - `ui/<Comp>/demo/`：স্বাধীন preview entry point (`webc add` চলালে স্বয়ংক্ৰিয়কৰণে ignore কৰে)
  - `ui/<Comp>/i18n/zh/_.nt`：চাইনীজ ভাষাৰ শব্দ (text থাকিলে তৈয়াৰ কৰা)
  - `ui/<Comp>/i18n/zh/README.md`：চাইনীজ ব্যাখ্যা ড'কুমেন্টেশ্যন
  - `ui/<Comp>/svg/`：ক'ম্প'নেন্টৰ নিজৰ SVG icon (প্ৰয়োজন অনুসৰি তৈয়াৰ কৰা)

## ৩. ক'ম্প'নেন্ট ল'িক লিখা (`ui/<Comp>/_.js`)

- বিকশনৰ আগতে [JS কোড নিয়ম](../../skill/js.md) পঢ়ক (pure function-ত `class` নাই, arrow function, `const` declaration একতৰিতা, list variable `_li`-ত শেষ, ইংৰাজী ভাষাত comment)।
- ন'ড আৰু event `@webc.site/web` ৰ পৰা এককৰূপে import কৰা প্ৰিমিটিভ:
  - Container আৰু tag: `$div`, `$b`, `$btn`, `$span`, `$a`, `$img`, `$scroll`, `$new`
  - Operation আৰু binding: `$txt`, `$cls`, `$toggle`, `$attr`, `$style`, `$add`, `$ins`, `$rm`, `$on`, `$root`, `$esc`
- প্ৰত্যক্ষভাৱে `document.createElement` call কৰিব নোৱাৰি; dynamic list-ৰ চাইতকি ন'ড clean বা replace কৰোঁতে `$rm` ব্যৱহাৰ কৰক, `.textContent = ''`-ৰ ওপৰত নিৰ্ভৰ নকৰক, Web, Lynx আৰু headless test environment-ত action একে থাকিব।
- Data interface আৰু backend decouple কৰা, data fetch আৰু state callback parameter ৰে পাঠোৱা; বাহ্যিক list বা option গ্ৰহণ কৰা ক'ম্প'নেন্টৰ বাবে `(lang) => ...` loader support কৰা বা `setList`/`setOpts` update handle দিব লাগিব, ভাষা সলনি কৰিলে refresh নকৰাকৈ synchronous change নিশ্চিত কৰক (বিস্তাৰিত [বহুভাষিক আৰু ড'কুমেন্টেশ্যন নিয়ম](./i18n.md) চাওক)।
- ক্ৰছ-ক'ম্প'নেন্ট dependency প্ৰত্যক্ষ relative path ৰে import কৰক (যেনে `import '../Btn/_.js'` বা `import scrollHide from '../scrollHide/_.js'`), [dl.js](../../pkg/cli/src/cmd/dl.js) আৰু `webc add` স্বয়ংক্ৰিয়কৰণে transitive dependency resolve কৰে।

## ৪. স্টাইল আৰু icon লিখা (`ui/<Comp>/_.styl`)

- [স্টাইল আৰু নিৰ্বিৰতি ডিছাইন নিয়ম](./styl.md) মানি, `Lg` variable token আৰু `Btn` class name প্ৰাধান্যে পুনৰ্ব্যবহাৰ কৰক, ক্ৰছ-ক'ম্প'নেন্ট `@import` নিষিদ্ধ।

## ৫. স্বাধীন demo আৰু ড'কুমেন্টেশ্যন লিখা

- Demo নিয়ম [Demo আৰু debug গাইড](./demo.md) চাওক, শব্দ আৰু README নিয়ম [বহুভাষিক আৰু ড'কুমেন্টেশ্যন নিয়ম](./i18n.md) চাওক।

## ৬. test আৰু visual acceptance

1. [ui.components.test.js](../../test/ui.components.test.js) ত নতুন ক'ম্প'নেন্টৰ unit test যোগ কৰক; `ui/` directory-ত add/delete বা ক্ৰছ-ক'ম্প'নেন্ট dependency change হ'লে [site.test.js](../../test/site.test.js), [dist.test.js](../../test/dist.test.js) আৰু [cli.test.js](../../test/cli.test.js) একেলগে update কৰক।
2. `bun test` চলাই ক'ম্প'নেন্টৰ action, দুই-ধাপ build (`dl` -> `pub`), `add` dependency install আৰু ডিছপ্লে সাইট build পৰীক্ষা কৰক।
3. `bun dev <Comp>` আৰু `bun dev` চলাই, ব্ৰাউজাৰত `http://127.0.0.1:3000` খোলৈ desktop (`1280x800`) আৰু mobile (`390x844`) চাওক; Lynx প্ল্যাটফৰ্ম পৰীক্ষা কৰিবলৈ [Lynx cross-platform debug গাইড](./lynx.md) মতে কৰক।

## ৭. পুনঃ-নিৰীক্ষা আৰু বহুভাষিক অনুবাদ

- [JS কোড নিয়ম](../../skill/js.md) আৰু [স্টাইল আৰু নিৰ্বিৰতি ডিছাইন নিয়ম](./styl.md) সৈতে তুলনা কৰি duplicated code আৰু class name conflict চাওক।
- চাইনীজ ড'কুমেন্টেশ্যন আৰু শব্দ নিশ্চিত হ'লে, `bun run tran` চলাই বাকী ভাষাৰ version sync generate কৰক।
