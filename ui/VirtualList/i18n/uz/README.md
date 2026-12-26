# VirtualList virtual roʻyxat

`Scroll` bilan birga koʻrinadigan doiraga koʻra uzun roʻyxatni renderlaydi, satirni almashtirish va bir xil balandlikdagi toʻr satrlarini qoʻllab-quvvatlaydi. Demoda oʻn mingta yozuv bor.

`VirtualList(view, list, estimate, render, grid = false)` `{ init, reveal, unmount }` ni qaytaradi.

- `view` ga `scrollView(inner)` oʻtkaziladi, `list` esa variantlarni saqlovchi element boʻlib, odatda aynan `inner` boʻladi.
- `estimate` — har bir satrning taxminiy balandligi, piksellarda oʻlchanadi, toʻr oraliqlarini oʻz ichiga olmaydi. Koʻp ustunli toʻr uchun `grid = true` oʻtkaziladi.
- `render(start, end)` bevosita farzand elementlarni sinxron yangilaydi; oraliq boshlangʻich nuqtani oʻz ichiga oladi, yakuniy nuqtani esa oʻz ichiga olmaydi. Bosilganda mahalliy indeksga `start` ni qoʻshish lozim.
- `init(count)` maʼlumotlar oʻzgargandan soʻng oʻrinni qayta oʻrnatadi. 32 ta elementdan koʻp boʻlmaganda barchasi bevosita renderlanadi.
- `reveal(index, block)` belgilangan elementga oʻtadi; standart holatda faqat zarur masofaga aylanadi, shuningdek, markazga joylashtirish uchun `'center'` oʻtkazish mumkin.
- `unmount()` kuzatuvlarni bekor qiladi va zaxira uslubini tiklaydi; roʻyxat farzand elementlarini chaqiruvchi tomon boshqaradi.
