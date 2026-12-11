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
import { SiteMark } from '@/components/site-mark';
import { FieldSchematic } from '@/components/field-schematic';

// Page structure: field manual pages. Every section is a chapter with its big number in the left margin; the
// buyer / offer / status signals become a REV table, scope is a tick-box checklist and readiness is the sign-off.

const pad = (value: number) => String(value).padStart(2, '0');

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
          <SiteMark />
          <span><strong>{site.name}</strong><small>{site.thaiName}</small></span>
        </a>
        <span className="manual-edition" aria-hidden="true">FIELD MANUAL · REV A</span>
        <nav aria-label="เมนูหลัก" className="manual-nav"><a href="#offer"><span aria-hidden="true">§2</span>ขอบเขต</a><a href="#readiness"><span aria-hidden="true">§4</span>ความพร้อม</a><Link href={servicePath}><span aria-hidden="true">§S</span>บริการ</Link></nav>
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
              {locked ? <p className="locked-note">{site.fit}</p> : null}
              <Link className="pseo-home-link" href={servicePath}>ดู service page <span aria-hidden="true">↗</span></Link>
            </div>
            <figure className="manual-plate">
              <FieldSchematic />
              <figcaption className="artifact-caption" lang="en">{site.design.artifactCaption}</figcaption>
            </figure>
          </div>

          <table className="manual-rev" aria-label="ขอบเขตของ vertical">
            <thead><tr><th scope="col">REV</th><th scope="col">FIELD</th><th scope="col">ENTRY</th></tr></thead>
            <tbody>{rev.map((row) => <tr key={row.code}><td>{row.code}</td><th scope="row">{row.label}</th><td><LangText text={row.value} /></td></tr>)}</tbody>
          </table>
        </Chapter>

        <Chapter no={1} labelledBy="problem-title">
          <h2 id="problem-title" className="manual-caution"><span className="manual-caution-flag" aria-hidden="true">!</span>โจทย์ที่ต้องทำให้เห็นชัด</h2>
          <p className="manual-lead"><LangText text={site.problem} /></p>
        </Chapter>

        <Chapter no={2} id="offer" labelledBy="offer-title">
          <h2 id="offer-title"><LangText text={site.offer} /></h2>
          <p className="manual-detail"><LangText text={site.offerDetail} /></p>
          <div className="manual-step">
            <p className="manual-step-label"><span aria-hidden="true">2.1</span> ขอบเขตตั้งต้น</p>
            <ul className="manual-checklist">{site.scope.map((item, index) => <li key={item}><span className="manual-tick" aria-hidden="true" /><b aria-hidden="true">2.1.{index + 1}</b><LangText text={item} /></li>)}</ul>
          </div>
          <div className="manual-notes">
            <div className="manual-note"><p className="manual-step-label"><span aria-hidden="true">2.2</span> สิ่งที่ต้อง build</p><p><LangText text={site.asset} /></p></div>
            <div className="manual-note"><p className="manual-step-label"><span aria-hidden="true">2.3</span> fit ตอนนี้</p><p><LangText text={site.fit} /></p></div>
          </div>
        </Chapter>

        <Chapter no={3} id="flow" labelledBy="flow-title" className="flow-section">
          <h2 id="flow-title">ขั้นตอนทำงาน</h2>
          <FlowDiagram spec={serviceFlow} ariaLabel={`${site.offer}: ${pseoService.workflow.join(' → ')}`} />
        </Chapter>

        <Chapter no={4} id="readiness" labelledBy="readiness-title" className="manual-signoff">
          <h2 id="readiness-title">สถานะที่พูดได้ตรง ๆ</h2>
          <p className="manual-detail">หน้านี้เป็นตัวอย่างแนวคิดบริการ ยังไม่มีแบบฟอร์มรับงานและไม่เก็บข้อมูลลูกค้า</p>
          <div className="readiness-note"><strong>{readiness.label}</strong><p>{readiness.note}</p>{/* No inquiry call to action until the readiness gate opens intake (AGENTS.md); point to the portfolio instead. */}<a className="readiness-link" href={portfolioHref}>ดูทั้ง 14 กลุ่มงาน <span aria-hidden="true">↗</span></a></div>
        </Chapter>

        <footer className="site-footer manual-footer"><span className="manual-footer-plate"><SiteMark className="site-mark-sm" />SE / {site.name} · REV A</span><span>ตัวอย่างบริการ · ไม่มีชื่อหรือผลงานลูกค้า</span><SiteLinks /></footer>
      </main>
    </div>
  );
}
