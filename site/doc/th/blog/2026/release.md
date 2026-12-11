---
title: การเปิดตัว WebC SSG และเอนจิน Markdown แบบไร้เรกูลาร์เอ็กซ์เพรสชัน
date: 2026-12-06T12:00:00Z
---

# การเปิดตัว WebC SSG และเอนจิน Markdown แบบไร้เรกูลาร์เอ็กซ์เพรสชัน

วันนี้เราเปิดตัวเอนจินสร้างเว็บไซต์สแตติก `@webc.site/site` และไปป์ไลน์เรนเดอร์ Markdown / MathML ด้วยสเตตแมชชีนแบบไร้เรกูลาร์เอ็กซ์เพรสชันที่พัฒนาขึ้นเองอย่างเป็นทางการ

## การอัปเกรดสถาปัตยกรรมในครั้งนี้

- การตั้งค่าแบบ declarative `site.nt` ขับเคลื่อนการ build HTML สแตติกหลายภาษา, หน้า stub สลับภาษา (`< 1.5KB`) และการส่งออก Sitemap / RSS
- สเตตแมชชีนแบบ character-based แยกส่วน CommonMark, ตาราง GFM, task list, GitHub Alert และตรวจจับสูตร `$...$` / `$$...$$`
- สร้างชุดไอคอน RealFavicon ทั้งหมดอัตโนมัติ (แคช `.favicon.hash` ข้ามการ rasterize ซ้ำ) และ RSS subscription แยกช่องหลายภาษาโดยอิงจาก `history.csv`
- คอมโพเนนต์ navigation ด้านบนแบบ responsive `ui/Side` และ `ui/NavMenu` รองรับทั้งลิงก์ SEO โดยตรงและ drawer แบบ gesture บนโมบาย
