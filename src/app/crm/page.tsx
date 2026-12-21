'use client';

import React, { useState } from 'react';
import { Check, Download, Phone, Mail, MapPin } from 'lucide-react';

const PHONE = '919496672190';

const sectors = {
  Academy: {
    who: 'Coaching centres, tuition and skill academies',
    stages: ['Enquiry', 'Demo class', 'Counselling', 'Admission', 'Fees paid'],
    features: [
      ['Admission enquiries', 'Calls, walk-ins and web forms in one list, with course and source.'],
      ['Demo classes', 'Book a demo and see who attended and who needs a call.'],
      ['Batches', 'Group admitted students by course and timing.'],
      ['Fee follow-ups', 'Due dates, instalments and pending balances at a glance.'],
    ],
  },
  Ayurveda: {
    who: 'Ayurveda hospitals, wellness and Panchakarma centres',
    stages: ['Enquiry', 'Consultation', 'Treatment plan', 'In therapy', 'Review'],
    features: [
      ['Patient enquiries', 'Record the concern, preferred doctor and how they found you.'],
      ['Therapy sessions', 'Track multi-day packages and the sessions remaining.'],
      ['Room and therapist notes', 'Note who is treating whom, and where.'],
      ['Review reminders', 'A follow-up list for reviews and repeat courses.'],
    ],
  },
  Clinic: {
    who: 'Medical, dental and physiotherapy clinics',
    stages: ['Enquiry', 'Booked', 'Visited', 'Follow-up', 'Recall'],
    features: [
      ['Appointments', 'A day view by doctor, with confirmed and missed visits.'],
      ['Patient history', 'Past visits, notes and reports on one profile.'],
      ['Follow-ups', 'See who is due for a check-up today.'],
      ['Recalls', 'Bring patients back for vaccinations or periodic reviews.'],
    ],
  },
};

const included = [
  'Lead and contact management', 'Visual follow-up pipeline',
  'Task and call reminders', 'WhatsApp click-to-chat from any record',
  'Excel import and export', 'Up to 5 staff logins',
  'Source and conversion reports', 'Email and WhatsApp support',
];

const steps = [
  ['Tell us your process', 'A short call about how an enquiry becomes a customer.'],
  ['We set it up', 'Your stages, fields and staff logins, plus your existing sheet imported.'],
  ['Train and go live', 'We walk your front desk through a normal working day.'],
];

export default function CRMPage() {
  const [sector, setSector] = useState<keyof typeof sectors>('Academy');
  const s = sectors[sector];
  const wa = `https://wa.me/${PHONE}?text=${encodeURIComponent(`Hi, I want a demo of the OptionXi CRM (${sector}).`)}`;

  return (
    <main className="proposal min-h-screen bg-[#f7f8f5] text-[#12302b]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Figtree:wght@400;600&display=swap');
        .proposal { font-family: Figtree, system-ui, sans-serif; }
        .proposal .display { font-family: 'Bricolage Grotesque', Figtree, sans-serif; }
        @media print { .proposal { print-color-adjust: exact; -webkit-print-color-adjust: exact; } }
      `}</style>

      <button onClick={() => window.print()} className="print:hidden fixed bottom-5 left-5 z-50 flex items-center gap-2 rounded-full bg-[#12302b] px-5 py-3 font-semibold text-white shadow-lg">
        <Download className="h-4 w-4" /> Download PDF
      </button>

      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <header className="py-12 md:py-20">
          <h1 className="display text-5xl md:text-7xl font-extrabold leading-[0.95] tracking-tight">
            Never lose an enquiry again
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl">
            A simple CRM for academies, Ayurveda centres and clinics. See who called, what they need and who to follow up today.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={wa} className="rounded-full bg-[#1f7a5c] px-6 py-3 font-semibold text-white">Book a demo on WhatsApp</a>
            <span className="font-semibold">₹800 per month</span>
          </div>
        </header>

        <section className="py-6">
          <div className="flex flex-wrap gap-2 print:hidden" role="group" aria-label="Business type">
            {(Object.keys(sectors) as (keyof typeof sectors)[]).map((k) => (
              <button key={k} aria-pressed={k === sector} onClick={() => setSector(k)}
                className={`rounded-full border-2 border-[#12302b] px-5 py-2 font-semibold ${k === sector ? 'bg-[#12302b] text-white' : ''}`}>
                {k}
              </button>
            ))}
          </div>
          <h2 className="display mt-8 text-3xl md:text-4xl font-bold">{s.who}</h2>
          <ol className="mt-6 grid gap-1.5 sm:grid-cols-5">
            {s.stages.map((stage, i) => (
              <li key={stage} className="rounded-md bg-[#dcefe6] p-4 font-semibold">{i + 1}. {stage}</li>
            ))}
          </ol>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {s.features.map(([name, text]) => (
              <div key={name} className="border-t-4 border-[#f2b134] pt-4">
                <h3 className="display text-xl font-bold">{name}</h3>
                <p className="mt-2 text-[#12302b]/80">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="my-12 grid gap-10 rounded-2xl bg-[#12302b] p-7 text-white md:grid-cols-2 md:p-12">
          <div>
            <h2 className="display text-3xl font-bold">One simple plan</h2>
            <p className="display mt-6 text-7xl font-extrabold text-[#f2b134]">₹800</p>
            <p className="text-lg">per month, per organisation</p>
            <p className="mt-6 text-sm text-white/70">WhatsApp Business API message charges, SMS and custom integrations are billed separately.</p>
          </div>
          <ul className="space-y-3">
            {included.map((f) => (
              <li key={f} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-[#f2b134]" /> {f}</li>
            ))}
          </ul>
        </section>

        <section className="py-8">
          <h2 className="display text-3xl md:text-4xl font-bold">How you get started</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map(([name, text], i) => (
              <li key={name}><h3 className="font-semibold">{i + 1}. {name}</h3><p className="mt-1 text-[#12302b]/80">{text}</p></li>
            ))}
          </ol>
        </section>

        <footer className="mt-10 border-t-2 border-[#12302b] py-10">
          <p className="display mb-4 text-3xl font-bold">Show us your enquiry register</p>
          <div className="flex flex-col gap-3 md:flex-row md:gap-8">
            <a href={`tel:+${PHONE}`} className="flex items-center gap-2"><Phone className="h-4 w-4" /> +91 94966 72190</a>
            <a href="mailto:jibin@optionxi.com" className="flex items-center gap-2"><Mail className="h-4 w-4" /> jibin@optionxi.com</a>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Palakkad, Kerala</span>
          </div>
        </footer>
      </div>
    </main>
  );
}