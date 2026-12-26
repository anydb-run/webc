# ชื่อประเทศและภูมิภาค, ชื่อค้นหา และรหัสโทรศัพท์

[SelectCountry](https://webc.site/zh/ui/SelectCountry) และ [InputPhone](https://webc.site/zh/ui/InputPhone) ใช้รหัสภูมิภาคและชื่อที่ localize ร่วมกัน เมื่อเรียกใช้ให้ส่ง `LANG` ซึ่งเป็นภาษาปัจจุบันของ [$i18n](https://webc.site/zh/ui/$i18n) เข้าไป

- `likelyRegion(lang)` จะดึงภูมิภาคจากรหัสภาษาก่อน หากไม่มีจะใช้อ้างอิงจาก `Intl.Locale` เพื่ออนุมานภูมิภาคที่พบบ่อย
- `regionNames(lang)` คืนฟังก์ชันค้นหา `(iso) => [name, alias_li]` เมื่อส่งรหัสภูมิภาค 2 ตัวอักษรจะได้ชื่อที่ localize และชื่อค้นหา ชื่อค้นหามีทั้งรหัสภูมิภาค ตัวย่อในภาษาท้องถิ่น และชื่อภาษาอังกฤษ
- `countryOptions(lang)` สร้างตัวเลือกสำหรับ [SelectSearch](https://webc.site/zh/ui/SelectSearch) แต่ละรายการเป็น `[รหัสภูมิภาค, ชื่อที่ localize, '', รายการชื่อค้นหา]` กำจัดข้อมูลซ้ำตามภูมิภาคและเรียงลำดับตามภาษาปัจจุบัน รหัสโทรศัพท์หลายหมายเลขในภูมิภาคเดียวกันสามารถนำไปค้นหาได้
- `localizedOptions(build)` คืนโรงงานตัวเลือกภาษาที่มี cache `(lang) => options` ภาษาเดียวกันจะนำอาร์เรย์และรายการชื่อค้นหาที่ถูก freeze กลับมาใช้ซ้ำ เหมาะกับ `SelectCountry` หรือตัวเลือกที่กำหนดเองในการนำผลลัพธ์ที่ build ไว้ไปใช้ซ้ำ
- `dial.js` ส่งออกรายการรหัสโทรศัพท์สำหรับ SMS โดยค่าเริ่มต้น แต่ละบรรทัดมีรหัสภูมิภาคและรหัสโทรศัพท์ที่ขึ้นต้นด้วยเครื่องหมายบวก รายการนี้รวบรวมจาก[รหัสโทรศัพท์ของ Alibaba Cloud](https://help.aliyun.com/zh/sms/product-overview/dialing-codes)และ[รายการปลายทาง SMS](https://help.aliyun.com/zh/sms/product-overview/pricing-of-messages-sent-to-countries-or-regions-outside-chinese-mainland) รายการเลือกประเทศยังรวมภูมิภาคที่ไม่มีรายการ SMS แยกใน[ตารางภูมิภาคของหน่วยงานสถิติแห่งสหประชาชาติ](https://unstats.un.org/unsd/methodology/m49/overview/)ด้วย
