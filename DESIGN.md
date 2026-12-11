# Industrial & Infrastructure — Field manual for physical systems

## Visual authority

เว็บนี้เป็น public showcase แบบ static สำหรับ Industrial & Infrastructure และใช้ visual world เฉพาะของ vertical นี้: steel / graphite / safety orange

## First viewport

หน้าแรกเริ่มด้วย promise ที่อธิบายการตัดสินใจที่ช่วยได้ ต่อด้วย thesis, working artifact, buyer/offer/status signal และ CTA ไปยัง scope ที่มีจริง

## Page structure

หน้าแรกเป็น **field manual** (ไม่ใช่โครงหน้าเดียวกับอีก 11 vertical): ทุกส่วนเป็นบท (chapter) ที่มีเลขบทใหญ่ `CH. 00–04` ในคอลัมน์ขอบซ้าย คั่นด้วยเส้นขอบหน้า

- **Header**: brand, ป้าย `FIELD MANUAL · REV A`, nav; เส้นคู่ใต้ header เหมือนหัวกระดาษ
- **CH. 00** (หน้าปก): promise (h1), thesis, CTA, ลิงก์ service page และ artifact เป็นแผ่น plate มีเงาแข็ง; ใต้ปกเป็น **REV table** (`<table>` REV A/B/C: สำหรับใคร / เริ่มจาก / สถานะ)
- **CH. 01** โจทย์ (problem) · **CH. 02** offer + offerDetail, scope เป็น **checklist มีช่องติ๊ก** `2.1.1–2.1.5`, asset (2.2) และ fit (2.3) เป็นกล่อง note แถบสีส้มเตือน · **CH. 03** ขั้นตอนทำงาน (FlowDiagram)
- **CH. 04** readiness เป็นใบ sign-off: หัวข้อ, ข้อความไม่มีแบบฟอร์ม, การ์ด readiness กรอบดำเงาส้ม พร้อมลิงก์ portfolio
- จอแคบ: เลขบทย้ายมาเป็นแถบเหนือเนื้อหา, checklist เหลือคอลัมน์เดียว; CSS อยู่ใต้ `.manual-page` ใน `app/globals.css` หน้า service ไม่เปลี่ยน


## Identity (round 2, 2026-12-11)

Own mark, header, nav, button, heading style and hero drawing, so the site no longer shares the agency number box, nav, button and the repeated heading style.

- **Mark**: hex-nut field-check stamp (tick in a rust ring on a graphite nut), `components/site-mark.tsx`; also on the service pages and in the footer.
- **Header / footer**: graphite steel nameplate across the full width with a rust/graphite hazard-stripe edge; the footer is the same plate with the hazard edge on top.
- **Nav**: stencil plates (2px light border, `§2 / §4 / §S` index), invert on hover. **Button**: graphite plate with a 10px rust bolt edge and a hard rust offset shadow, mono label.
- **Headings**: each chapter h2 has a short rust stencil bar under it; the problem heading is a caution placard (thick frame, hazard-stripe flag with `!`, offset shadow).
- **Hero artifact**: `components/field-schematic.tsx`, a P&ID-style hand-off sheet: vessel (ASSET) → pump → valve (RISK) → flanged hand-off (ACCEPTANCE), instrument bubbles, a gauge, hang tags A–C matching the REV table and the FIELD CHECK stamp. Decorative, `aria-hidden`.
- Stays beige / graphite / safety rust; the real-estate site moved away from it instead (white paper, moss, sans).

## Signature artifact

Discovery starts with the handoff between asset, team and acceptance.

Artifact ใช้ geometry ที่อธิบายภาษาของ vertical นี้และทำหน้าที่เป็น evidence loom: buyer → problem → offer → readiness

## Boundaries

สถานะ commercial คือ target / P3; URL นี้เป็น showcase เท่านั้น ไม่ใช่หลักฐานว่ามีลูกค้า agency, ไม่รับข้อมูลลูกค้า, ไม่ใช่คำแนะนำ regulated และไม่เปลี่ยนงาน freelance/client เดิมให้เป็น agency traction

## Quality floor

ใช้ design floor 1.0.0 ตาม [ADR-0007](https://github.com/bookchaowalit/architecture-docs/blob/main/docs/architecture/decisions/ADR-0007-central-design-floor-and-tokens.md) (WCAG 2.2 AA): Noto Sans Thai/Noto Serif Thai, ข้อความไทยไม่ใช้ letter-spacing ติดลบ, line-height ของ body ไทย ≥ 1.6 และ heading ≥ 1.3, visible focus, skip link, target ≥ 24px, ไม่มี horizontal scroll ที่ 320/375/390/768/1440 และ reduced-motion ตรวจด้วย `design-floor.json` + `check.mjs` ส่วนแถวที่ต้องตรวจด้วยคนต้อง sign off ใน ux-review

Content policy ยังอยู่ที่นี่ ไม่ได้อยู่ใน floor: ห้ามเติม client claims, testimonials, pricing, credentials, lead form หรือ backend โดยไม่มี approval และ evidence

## Tokens

Vendored `app/design-floor/tokens.css` (header `css-vars` 1.0.0, แก้ไม่ได้) ค่าของ visual world นี้อยู่ใน `app/app-theme.css`:

| Token | ค่า | หมายเหตุ |
|---|---|---|
| `--color-bg` | `#e7e3d8` | พื้นหลัง (`--bg`) |
| `--color-surface` | `#d5d1c5` | panel (`--panel`) |
| `--color-fg` | `#202724` | ตัวอักษรหลัก (`--ink`) 11.89:1 บนพื้นหลัง |
| `--color-fg-muted` | `#525a55` | ตัวอักษรรอง (`--muted`) 5.55:1 บนพื้นหลัง, 4.66:1 บน panel |
| `--color-accent` | `#bb542d` | สีเน้น (`--accent`) |
| `--color-accent-fg` | `#f1eee4` | ตัวอักษรบนพื้นสีเน้น 4.09:1 (ยังไม่มีหน้าไหนใช้) |
| `--color-border` | `#a9ada1` | เส้น (`--line`) |
| `--color-focus` | `#202724` | focus ring ใช้ `--ink` ตาม ux-floor.css, 11.89:1 บนพื้นหลัง (เกณฑ์ ≥ 3:1) |
| `--font-sans` / `--font-serif` | Noto Sans Thai / Noto Serif Thai ผ่าน `next/font/local` | |
| `--font-mono` | SFMono / Consolas / Liberation Mono / monospace ของระบบ แล้วต่อด้วย Noto Sans Thai | ตัวไทยในป้าย mono ใช้ Noto เมื่อ monospace ของระบบไม่มีตัวไทย ซึ่งเป็นกรณีปกติ |

`--accent-text` `#904123` (สีเน้นเมื่อใช้เป็นตัวอักษร เช่นตราประทับ field manual) 5.52:1 บนพื้นหลัง, 4.64:1 บน panel แทน `--accent` ที่ได้แค่ 3.71:1

Dark mode: ไม่มี (visual world นี้มีธีมเดียว) Waivers: ไม่มี
