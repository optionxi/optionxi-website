'use client';

import React from 'react';
import { Check, Download, Phone, Mail, MapPin } from 'lucide-react';

const modules = [
  { name: 'Production', tone: 'bg-[#dcefe6]', items: [
    ['Multi-level BOM', 'Bills of materials with sub-assemblies and operations.'],
    ['Work orders', 'Track production from start to finish.'],
    ['Job cards', 'Split orders into tasks by workstation.'],
    ['Planning and MRP', 'Raise material requests from demand.'],
    ['Capacity', 'Plan machine and labour use.'],
    ['Quality', 'Inspect at every stage.'],
    ['Subcontracting', 'Track materials sent for outside work.'],
    ['Traceability', 'Follow batches from raw material to finished goods.'],
  ] },
  { name: 'Inventory', tone: 'bg-[#fdebc4]', items: [
    ['Warehouses', 'Live stock across locations.'],
    ['Transfers', 'Move material between lines and stores.'],
    ['Batches', 'Track expiry and quality details.'],
    ['Serial numbers', 'Trace individual items.'],
    ['Valuation', 'Stock value linked to accounts.'],
    ['Reorder levels', 'Alerts and purchase requests for low stock.'],
  ] },
  { name: 'HR and payroll', tone: 'bg-[#dde6fb]', items: [
    ['Staff records', 'Documents and history.'],
    ['Attendance', 'Biometric integration.'],
    ['Leave', 'Multi-level approvals.'],
    ['Payroll', 'Salaries, tax and deductions.'],
    ['Shifts', 'Multiple factory floor shifts.'],
    ['Expense claims', 'Submit and reimburse online.'],
    ['Appraisals', 'KPIs and periodic reviews.'],
    ['Recruitment', 'Follow applicants through hiring.'],
  ] },
  { name: 'Finance', tone: 'bg-[#f9dfd6]', items: [
    ['Accounting', 'Ledger, payables, receivables and bank reconciliation.'],
    ['Job costing', 'Material, labour and overheads.'],
    ['Purchasing', 'From quotation request to receipt.'],
    ['Sales', 'Quotations, orders, delivery and invoices.'],
    ['Assets', 'Depreciation and machine maintenance.'],
    ['Reports', 'Balance sheet, P&L and cash flow.'],
  ] },
];

const screens = [
  ['https://docs.frappe.io/files/bom-materials.png', 'Bill of materials', 'Product structures, raw materials and operations.'],
  ['https://frappe.io/files/work-order.png', 'Work orders', 'Status and material consumption for each order.'],
  ['https://docs.frappe.io/files/Screenshot%202025-04-08%20at%204.43.43%20PM.png', 'Production planning', 'Plan against sales orders and material requests.'],
  ['https://frappe.io/files/job-card.png', 'Job cards', 'Time, operator and progress by workstation.'],
];

const comparison = [
  ['Licence', 'Per-user fees', 'Open source (GPL), no licence fee'],
  ['Rollout', '6 to 12 months typical', '2 to 4 weeks'],
  ['Customisation', 'Rigid, vendor lock-in', 'Flexible low-code tools'],
  ['Integration', 'Separate modules', 'Manufacturing, stock, HR and finance built in'],
  ['Technology', 'Older platforms', 'Python and JavaScript, cloud ready'],
  ['Mobile', 'Limited or none', 'Android and iOS app'],
];

const stories = [
  ['AGI', 'Manufacturing and distribution. Went live on time, with faster order-to-cash and better inventory turnover.', 'https://frappe.io/stories/AGI'],
  ['Furniture Bazaar, Australia', 'Upgraded its point of sale to ERPNext to improve customer service.', 'https://frappe.io/stories/Furniture%20Bazaar'],
  ['Rely Industries, Saudi Arabia', 'Fit-outs and furniture maker using ERPNext for project estimates, budgets and resources.', 'https://frappe.io/stories/Rely%20Industries'],
];

const included = [
  'Manufacturing: BOM, work orders, job cards', 'Inventory and warehouses',
  'Advanced production planning', 'Quality inspection',
  'Purchasing, sales and accounting', 'HR and payroll',
  'Supplier and customer portal', 'Android and iOS app (Flutter)',
  'Payment gateway integration', 'WhatsApp alerts', 'Priority on-site support',
];

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="display text-3xl md:text-5xl font-bold tracking-tight mb-8">{children}</h2>
);

export default function ERPNextManufacturingProposal() {
  return (
    <main className="proposal min-h-screen bg-[#f7f8f5] text-[#12302b]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Figtree:wght@400;600&display=swap');
        .proposal { font-family: Figtree, system-ui, sans-serif; }
        .proposal .display { font-family: 'Bricolage Grotesque', Figtree, sans-serif; }
        @media print {
          .proposal { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          .keep { break-inside: avoid; }
        }
      `}</style>

      <button
        onClick={() => window.print()}
        className="print:hidden fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#12302b] px-5 py-3 font-semibold text-white shadow-lg hover:bg-[#1f7a5c] focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#f2b134]"
      >
        <Download className="h-4 w-4" /> Download PDF
      </button>

      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <header className="py-12 md:py-20">
          <p className="mb-6 font-semibold text-[#1f7a5c]">A proposal from OptionXi</p>
          <h1 className="display text-5xl md:text-8xl font-extrabold leading-[0.95] tracking-tight">
            One system from raw material to payroll
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed">
            We will set up ERPNext to bring production, inventory, quality, HR and finance together, built on the open-source Frappe Framework.
          </p>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-1.5">
            {modules.map((m) => (
              <div key={m.name} className={`${m.tone} rounded-md p-4`}>
                <p className="display text-xl font-bold mb-3">{m.name}</p>
                {m.items.slice(0, 4).map(([t]) => (
                  <p key={t} className="border-t border-[#12302b]/15 py-1.5 text-sm">{t}</p>
                ))}
              </div>
            ))}
          </div>
        </header>

        <section className="py-12 border-t-2 border-[#12302b]">
          <H2>Stop re-entering the same data</H2>
          <p className="max-w-2xl text-lg leading-relaxed">
            When planning sits in spreadsheets, stock in old software and HR somewhere else, work slows and costs rise. Here, every department works from one record, with live reports.
          </p>
        </section>

        <section className="py-12">
          <H2>What your factory gets</H2>
          {modules.map((m) => (
            <div key={m.name} className="keep grid md:grid-cols-[220px_1fr] gap-4 border-t border-[#12302b]/20 py-8">
              <h3 className="display text-2xl font-bold">
                <span className={`${m.tone} rounded px-2 py-1`}>{m.name}</span>
              </h3>
              <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
                {m.items.map(([t, d]) => (
                  <div key={t}>
                    <dt className="font-semibold">{t}</dt>
                    <dd className="text-[#12302b]/70">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </section>

        <section className="py-12">
          <H2>See it at work</H2>
          <div className="grid md:grid-cols-2 gap-8">
            {screens.map(([id, title, text]) => (
              <figure key={id} className="keep">
                <img src={id} alt={title} className="w-full rounded-lg border border-[#12302b]/20" />
                <figcaption className="mt-3"><strong>{title}.</strong> {text}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="py-12">
          <H2>ERPNext compared with legacy systems</H2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-b-2 border-[#12302b]">
                  <th className="p-3" /><th className="p-3">Legacy systems</th><th className="p-3 bg-[#dcefe6]">ERPNext</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map(([f, a, b]) => (
                  <tr key={f} className="border-b border-[#12302b]/20">
                    <th className="p-3">{f}</th>
                    <td className="p-3 text-[#12302b]/70">{a}</td>
                    <td className="p-3 bg-[#dcefe6] font-semibold">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="py-12">
          <H2>Businesses already using it</H2>
          <div className="grid md:grid-cols-3 gap-8">
            {stories.map(([name, text, url]) => (
              <div key={name} className="keep border-t-4 border-[#f2b134] pt-4">
                <h3 className="display text-xl font-bold">{name}</h3>
                <p className="my-2 text-[#12302b]/80">{text}</p>
                <a href={url} className="font-semibold text-[#1f7a5c] underline">Read Frappe’s case study</a>
              </div>
            ))}
          </div>
        </section>

        <section className="keep my-12 overflow-hidden rounded-2xl bg-[#12302b] text-white">
          <div className="grid md:grid-cols-2 gap-10 p-7 md:p-12">
            <div>
              <h2 className="display text-3xl font-bold">One plan, everything included</h2>
              <p className="display mt-6 text-6xl md:text-7xl font-extrabold text-[#f2b134]">₹4,000</p>
              <p className="text-lg">per month</p>
              <div className="mt-8 border-t border-white/25 pt-5">
                <p className="text-2xl font-semibold">₹18,999 one-time setup</p>
                <p className="mt-2 text-white/80">Server setup, data migration, BOM and workstation setup, and <strong className="text-white">7 days of staff training</strong> for production, inventory, HR and management teams.</p>
              </div>
            </div>
            <ul className="space-y-3">
              {included.map((f) => (
                <li key={f} className="flex gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#f2b134]" /> {f}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <footer className="keep border-t-2 border-[#12302b] py-10">
          <p className="display text-3xl font-bold mb-4">Let’s plan your rollout</p>
          <div className="flex flex-col md:flex-row gap-3 md:gap-8">
            <a href="tel:+919496672190" className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 94966 72190</a>
            <a href="mailto:jibin@optionxi.com" className="flex items-center gap-2"><Mail className="h-4 w-4" /> jibin@optionxi.com</a>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Palakkad, Kerala</span>
          </div>
          <p className="mt-8 text-sm text-[#12302b]/60">© 2026 OptionXi. Powered by Frappe Technologies.</p>
        </footer>
      </div>
    </main>
  );
}