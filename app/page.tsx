import Link from 'next/link';
import type { ReactNode } from 'react';
import { pseoService } from '@/lib/pseo';
import { LangText } from '@/components/lang-text';
import SiteLinks, { portfolioHref } from '@/components/site-links';
import { type AgencyStatus, readinessCopy } from '@/lib/readiness';
import { site } from '@/lib/site';
import { serviceFlow } from '@/lib/service-flow';
import { FlowDiagram } from '@bookchaowalit/ui-flow-diagram';
import '@bookchaowalit/ui-flow-diagram/styles.css';

// Page structure: field manual pages. Every section is a chapter with its big number in the left margin; the
// buyer / offer / status signals become a REV table, scope is a tick-box checklist and readiness is the sign-off.

const pad = (value: number) => String(value).padStart(2, '0');

// Made-up rows that show what a handoff map records: the job, who receives it and how it is accepted.
const handoffSample = [
  { job: 'ติดตั้งสายพานลำเลียง', to: 'ทีมเดินเครื่อง', accept: 'เดินเครื่องได้ครบตามรายการทดสอบ' },
  { job: 'ต่อระบบควบคุมกับเครื่องเดิม', to: 'ทีมซ่อมบำรุง', accept: 'มีแบบและคู่มือตรงกับหน้างาน' },
  { job: 'ปรับจุดรับส่งสินค้า', to: 'ทีมคลังสินค้า', accept: 'ลองรับส่งจริงและบันทึกปัญหาที่ค้าง' },
];

function Artifact() {
  return (
    <div className="artifact artifact-fieldmanual">
      <div className="fieldmanual-stamp">ตัวอย่าง<br />สมมติ</div>
      <strong>ตัวอย่างแผนส่งต่องาน</strong>
      <ol className="handoff-rows">
        {handoffSample.map((row) => <li key={row.job}><b>{row.job}</b><span>ผู้รับ: {row.to}</span><span>ตรวจรับ: {row.accept}</span></li>)}
      </ol>
    </div>
  );
}

function Chapter({ no, id, labelledBy, className, children }: Readonly<{ no: number; id?: string; labelledBy: string; className?: string; children: ReactNode }>) {
  return (
    <section id={id} className={`manual-chapter${className ? ` ${className}` : ''}`} aria-labelledby={labelledBy}>
      <div className="manual-margin" aria-hidden="true"><span>CH.</span><strong>{pad(no)}</strong></div>
      <div className="manual-body">{children}</div>
    </section>
  );
}

export default function HomePage() {
  const readiness = readinessCopy(site.status);
  // Widened so the same page compiles for every vertical, whatever its status literal.
  const locked = (site.status as AgencyStatus) === 'locked';
  const servicePath = `/services/${pseoService.slug}`;
  const rev = [
    { code: 'A', label: 'สำหรับใคร', value: site.buyer },
    { code: 'B', label: 'เริ่มจาก', value: site.offer },
    { code: 'C', label: 'สถานะ', value: readiness.label },
  ];

  return (
    <div className={`site-shell archetype-${site.design.archetype} manual-page`} data-site={site.slug}>
      <header className="site-header manual-header">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">{pad(site.number)}</span>
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <nav aria-label="เมนูหลัก"><a href="#offer">ขอบเขต</a><a href="#readiness">ความพร้อม</a><Link href={servicePath}>บริการ</Link></nav>
      </header>

      <main id="main-content" className="site-main manual-main">
        <Chapter no={0} id="top" labelledBy="manual-title" className="manual-cover">
          <div className="manual-cover-grid">
            <div className="manual-cover-copy">
              <h1 id="manual-title"><LangText text={site.promise} /></h1>
              <p className="hero-thesis"><LangText text={site.design.thesis} /></p>
              <div className="hero-actions">
                <a className="primary-link" href="#offer">{site.cta}<span className="link-mark" aria-hidden="true" /></a>
                {locked ? <span className="status-badge">ยังไม่เปิดรับงาน</span> : null}
              </div>
              {/* No portfolio link here: the readiness note below holds the page's one link to it (pSEO plan). */}
              {locked ? <p className="locked-note"><LangText text={site.fit} /></p> : null}
              <Link className="pseo-home-link" href={servicePath}>ดูรายละเอียดบริการ <span aria-hidden="true">↗</span></Link>
            </div>
            <figure className="manual-plate">
              <Artifact />
              <figcaption className="artifact-caption"><LangText text={site.design.artifactCaption} /></figcaption>
            </figure>
          </div>

          <table className="manual-rev" aria-label="ข้อมูลโดยย่อ">
            <tbody>{rev.map((row) => <tr key={row.code}><td>{row.code}</td><th scope="row">{row.label}</th><td><LangText text={row.value} /></td></tr>)}</tbody>
          </table>
        </Chapter>

        <Chapter no={1} labelledBy="problem-title">
          <h2 id="problem-title">โจทย์ของคุณ</h2>
          <p className="manual-lead"><LangText text={site.problem} /></p>
        </Chapter>

        <Chapter no={2} id="offer" labelledBy="offer-title">
          <h2 id="offer-title"><LangText text={site.offer} /></h2>
          <p className="manual-detail"><LangText text={site.offerDetail} /></p>
          <div className="manual-step">
            <p className="manual-step-label"><span aria-hidden="true">2.1</span> เรื่องที่ครอบคลุม</p>
            <ul className="manual-checklist" role="list">{site.scopeLabels.map((item, index) => <li key={item}><span className="manual-tick" aria-hidden="true" /><b aria-hidden="true">2.1.{index + 1}</b><LangText text={item} /></li>)}</ul>
          </div>
          <div className="manual-notes">
            <div className="manual-note"><p className="manual-step-label"><span aria-hidden="true">2.2</span> สิ่งที่จะได้</p><p><LangText text={pseoService.deliverables.join(' · ')} /></p></div>
            <div className="manual-note"><p className="manual-step-label"><span aria-hidden="true">2.3</span> ตอนนี้</p><p><LangText text={site.fit} /></p></div>
          </div>
        </Chapter>

        <Chapter no={3} id="flow" labelledBy="flow-title" className="flow-section">
          <h2 id="flow-title">เริ่มอย่างไร</h2>
          <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
        </Chapter>

        <Chapter no={4} id="readiness" labelledBy="readiness-title" className="manual-signoff">
          <h2 id="readiness-title">ตอนนี้เปิดรับงานหรือยัง</h2>
          <p className="manual-detail">หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
          <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}<a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div>
        </Chapter>

        <footer className="site-footer manual-footer"><span>{site.name}</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}
