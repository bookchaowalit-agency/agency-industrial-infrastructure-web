export type PseoService = Readonly<{
  kind: 'service';
  slug: string;
  name: string;
  title: string;
  description: string;
  intent: string;
  buyer: string;
  context: string;
  workflow: readonly string[];
  deliverables: readonly string[];
  evidence: readonly string[];
  readiness: string;
  agencySlug: string;
  agencyName: string;
  agencyThaiName: string;
  agencyStatus: 'incubating' | 'target' | 'locked';
  agencyStage: string;
}>;

export const pseoService: PseoService = {
  "kind": "service",
  "slug": "asset-project-discovery",
  "name": "สำรวจทรัพย์สินและโครงการก่อนลงทุน",
  "title": "สำรวจจุดเสี่ยงและเกณฑ์ตรวจรับ สำหรับงานอุตสาหกรรมและโครงสร้างพื้นฐาน",
  "description": "ทำแผนที่จุดเชื่อมต่อ ความเสี่ยง และเกณฑ์ตรวจรับ ก่อนตัดสินใจลงทุนหรือเริ่มติดตั้ง",
  "intent": "ต้องการเห็นว่าโครงการต้องพึ่งอะไร เสี่ยงตรงไหน และตรวจรับอย่างไร ก่อนลงมือ",
  "buyer": "ผู้บริหารฝ่ายปฏิบัติการ เจ้าของทรัพย์สิน และผู้สนับสนุนโครงการ",
  "context": "เริ่มจากการสำรวจและจัดข้อมูล โดยมีผู้รับผิดชอบหน้างานชัดเจน ไม่อ้างว่าทำงานภาคสนามแทนผู้มีอำนาจ",
  "workflow": [
    "กำหนดขอบเขตทรัพย์สิน สถานที่ และโครงการ",
    "ทำแผนที่จุดเชื่อมต่อ สิ่งที่ต้องพึ่ง ความเสี่ยง และเกณฑ์ตรวจรับ",
    "แยกข้อมูลที่ต้องไปตรวจหน้างาน ออกจากข้อมูลที่ใช้ตัดสินใจ",
    "ส่งชุดผลสำรวจให้ผู้สนับสนุนโครงการและพันธมิตรภาคสนาม"
  ],
  "deliverables": [
    "แผนที่ทรัพย์สินและโครงการ",
    "ทะเบียนจุดเชื่อมต่อและสิ่งที่ต้องพึ่ง",
    "รายการตรวจความเสี่ยงและการตรวจรับ",
    "แผนส่งต่องานหน้างานและบันทึกการตัดสินใจ"
  ],
  "evidence": [
    "ไม่อ้างเวลาเดินระบบ ผลด้านความปลอดภัย หรือสิทธิ์เข้าพื้นที่ที่ยังไม่มี",
    "ไม่ใช้ข้อมูลโรงงานหรือโครงสร้างพื้นฐานจริงในพื้นที่สาธารณะ",
    "งานวิศวกรรมและงานหน้างานต้องมีผู้เชี่ยวชาญและผู้รับผิดชอบ"
  ],
  "readiness": "ก่อนเปิดรับงาน ต้องมีผู้นำด้านอุตสาหกรรม สิทธิ์เข้าพื้นที่ ผู้ตรวจงานภาคสนาม และพันธมิตรผู้ส่งมอบ",
  "agencySlug": "industrial-infrastructure",
  "agencyName": "Industrial & Infrastructure",
  "agencyThaiName": "อุตสาหกรรมและโครงสร้างพื้นฐาน",
  "agencyStatus": "target",
  "agencyStage": "P3"
};
