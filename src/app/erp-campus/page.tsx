'use client';

import React from 'react';
import { Check, Download, Phone, Mail, MapPin } from 'lucide-react';

const modules = [
  { name: 'Academics', tone: 'bg-[#dcefe6]', items: [
    ['Admissions', 'Track every inquiry through to enrolment.'],
    ['Programs', 'Define courses, batches and academic terms.'],
    ['Timetabling', 'Schedule rooms and instructors without clashes.'],
    ['Assessments', 'Set GPA/CGPA scales and exam schedules.'],
    ['Report cards', 'Generate grade cards in one click.'],
    ['Attendance', 'Mark on mobile, with automatic parent alerts.'],
  ] },
  { name: 'HR and payroll', tone: 'bg-[#fdebc4]', items: [
    ['Staff records', 'Teaching and non-teaching profiles.'],
    ['Leave', 'Online applications and approvals.'],
    ['Payroll', 'Salary slips from attendance and tax rules.'],
    ['Expense claims', 'Digital submission and reimbursement.'],
    ['Recruitment', 'Follow applicants through hiring.'],
    ['Appraisals', 'Run staff performance reviews.'],
  ] },
  { name: 'Portals', tone: 'bg-[#dde6fb]', items: [
    ['Students', 'View attendance, grades and timetables.'],
    ['Parents', 'Follow progress and pay fees.'],
    ['Faculty', 'Mark attendance and grades remotely.'],
    ['Alumni', 'Stay in touch with former students.'],
  ] },
  { name: 'Finance', tone: 'bg-[#f9dfd6]', items: [
    ['Fees', 'Recurring invoices, fines and payment tracking.'],
    ['Accounting', 'General ledger, balance sheet and P&L.'],
    ['Assets', 'Track computers, lab equipment and furniture.'],
    ['Purchasing', 'Procure stationery and campus supplies.'],
  ] },
];

const screens = [
  ['46af048c-749f-41f7-8d10-47e4fa643592', 'Class scheduling', 'Match instructors, courses, rooms and time slots.'],
  ['78263a31-eb9f-45f0-a7a4-486f75c2b774', 'Student profile', 'Bio-data, guardians and academic history in one place.'],
  ['7dcf7e7b-a003-4520-a41e-84ca553e7f0d', 'Fee setup', 'Structures, discounts, scholarships and invoicing.'],
  ['0640c623-bc81-4308-a15d-53a5977d5011', 'Student portal', 'Timetables, report cards and online fee payment.'],
];

const comparison = [
  ['Licence', 'Proprietary, paid per student', 'Open source (GPL)'],
  ['Integration', 'Academic focus only', 'Built-in accounting, HR and purchasing'],
  ['Customisation', 'Rigid, vendor dependent', 'Low-code DocTypes'],
  ['Technology', 'Ruby on Rails (older)', 'Python and JavaScript'],
];

const stories = [
  ['Sandra Shroff Gnyan Dham School', 'Runs operations for 2,000+ students, saving 15 admin hours a week and collecting fees digitally.', 'https://frappe.io/stories/Sandra%20Shroff%20Gnyan%20Dham%20School'],
  ['Walnut Schools, India', 'Moved admissions, fees, inventory, LMS, HR, payroll and parent support into one system.', 'https://frappe.io/stories/Walnut%20Schools'],
];

const included = [
  'ERPNext and Education module', 'Student and faculty database',
  'Fee management and invoicing', 'Attendance and report cards',
  'Learning management system', 'Student and parent portal',
  'Android and iOS app (Flutter)', 'Payment gateway integration',
  'WhatsApp notifications', 'Priority on-premise support',
];

const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="display text-3xl md:text-5xl font-bold tracking-tight mb-8">{children}</h2>
);

export default function ERPNextProposal() {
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
            One system for the whole campus
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl leading-relaxed">
            We will set up ERPNext Education to bring academics, fees, accounts and HR together, built on the open-source Frappe Framework.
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
            When admissions sit on paper, fees in Excel and grades in an old system, the office slows down. Here, students, parents, faculty and administrators work from one record, with live reports.
          </p>
        </section>

        <section className="py-12">
          <H2>What your campus gets</H2>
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
                <img src={`https://github.com/user-attachments/assets/${id}`} alt={title} className="w-full rounded-lg border border-[#12302b]/20" />
                <figcaption className="mt-3"><strong>{title}.</strong> {text}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="py-12">
          <H2>ERPNext compared with Careerbook</H2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="border-b-2 border-[#12302b]">
                  <th className="p-3" /><th className="p-3">Careerbook</th><th className="p-3 bg-[#dcefe6]">ERPNext</th>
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
          <H2>Schools already using it</H2>
          <div className="grid md:grid-cols-2 gap-8">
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
                <p className="text-2xl font-semibold">₹8,999 one-time setup</p>
                <p className="mt-2 text-white/80">Server setup, data migration, fee configuration and <strong className="text-white">7 days of staff training</strong>.</p>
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