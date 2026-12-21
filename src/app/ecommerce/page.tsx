"use client";

import { useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

// .env: NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
const PHONE = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const EMAIL = "support@optionxi.com";
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

const PLANS = [
  {
    name: "Simple shop", tech: "Website, WhatsApp and GPay", price: "₹400", per: "per month", fee: "No cut from your sales",
    monthly: 400, build: 0, gateway: false, best: "New businesses with a few orders a day",
    get: ["Homepage and product pages", "Admin panel for your products", "Separate WhatsApp order number", "Automatic replies, payment details and order status"],
    watch: "No cart or checkout. You verify every payment, which gets tiring as orders grow.",
    steps: [["Browses your website", 0], ["Orders on WhatsApp", 0], ["Pays you on GPay", 0], ["Payment is checked", 1], ["Order is confirmed", 1]],
  },
  {
    name: "Automatic shop", tech: "Website, WhatsApp and Razorpay", price: "₹800", per: "per month", fee: "Plus 2.36% on each payment",
    monthly: 800, build: 0, gateway: true, best: "Steady selling without the manual work",
    get: ["Everything in Simple shop", "Cart and checkout: UPI, cards, netbanking, wallets", "Orders, stock, customers and discount codes", "Order and track on WhatsApp, with packed and shipped alerts", "Sales and best-seller reports"],
    watch: "The monthly fee continues in slow months, and Razorpay takes 2.36% of every sale.",
    steps: [["Adds to cart", 0], ["Pays online", 0], ["Order is created", 2], ["Customer is updated", 2], ["Pack and ship", 1]],
  },
  {
    name: "Big store", tech: "WordPress and WooCommerce", price: "₹25,000", per: "one-time", fee: "Plus 2.36% on each payment",
    monthly: 0, build: 25000, gateway: true, best: "Large catalogues and long-term expansion",
    get: ["Thousands of ready-made plugins", "Marketplace with many sellers", "Subscriptions, memberships, languages, currencies", "Built-in blog and SEO tools", "Edit pages yourself; easy to change developers"],
    watch: "Highest starting cost (typically ₹20,000 to ₹30,000). Hosting and updates are extra.",
    steps: [["Adds to cart", 0], ["Pays online", 0], ["Order is created", 2], ["Customer is updated", 2], ["Pack and ship", 1]],
  },
];
const WHO = ["Customer", "You", "Automatic"];
const CHATS = [
  ["Free setup", "Evolution API", "No Meta charge per message", "Orders, confirmations and status updates. Not for offers or broadcasts."],
  ["Official setup", "WhatsApp Business API", "Pay Meta per message", "Adds offers and cart reminders. About ₹0.115 per order update and ₹0.86 per promotion, plus GST. About 1,000 customer-started replies free monthly."],
];
const FAQ = [
  ["Can I upgrade later?", "Yes. Moving from Simple shop to Automatic shop keeps the same website and adds checkout."],
  ["Will my personal WhatsApp be used?", "No. A separate number handles orders, so your main number stays free for support."],
  ["What is not included in the prices?", "Domain name, WordPress hosting and upkeep, shipping, Meta message charges and your time."],
  ["What is the payment fee?", "Razorpay's standard 2% plus 18% GST on that fee, which is 2.36%. Check Razorpay for current new-merchant offers."],
];

export default function Page() {
  const [i, setI] = useState(1);
  const [chat, setChat] = useState(0);
  const [sales, setSales] = useState(100000);
  const [f, setF] = useState({ name: "", phone: "", shop: "", note: "" });

  const p = PLANS[i];
  const gw = sales * 12 * 0.0236;
  const cost = (x: (typeof PLANS)[number]) => x.monthly * 12 + x.build + (x.gateway ? gw : 0);
  const shopify = 1499 * 12 + sales * 12 * 0.02 + gw;

  const text = [
    "Hi OptionXi, I'd like to set up an online store.",
    `Plan: ${p.name} (${p.price} ${p.per})`,
    i < 2 && `WhatsApp: ${CHATS[chat][1]}`,
    `Monthly sales: ${inr(sales)}`,
    f.name && `Name: ${f.name}`, f.phone && `Phone: ${f.phone}`, f.shop && `I sell: ${f.shop}`, f.note,
  ].filter(Boolean).join("\n");
  const wa = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const mail = `mailto:${EMAIL}?subject=Online%20store%20enquiry&body=${encodeURIComponent(text)}`;

  const wrap = "mx-auto max-w-6xl px-5";
  const section = `${wrap} py-14 sm:py-20`;
  const h2 = "text-3xl font-extrabold tracking-tight";
  const sub = "mt-2 max-w-xl text-slate-600 dark:text-slate-400";
  const line = "border-slate-200 dark:border-slate-800";
  const on = "border-emerald-600 ring-2 ring-emerald-600";
  const btn = "rounded-lg px-5 py-3 text-center font-bold focus-visible:outline focus-visible:outline-4 focus-visible:outline-amber-400";

  return (
    <main className={`${font.className} bg-white pt-8 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}>
      <header className="bg-emerald-950 text-white">
        <div className={`${wrap} grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-14`}>
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">Your online store, built around how you sell</h1>
            <p className="mt-5 max-w-lg text-lg text-emerald-100">Three clear options, honest running costs and WhatsApp built in. Find your fit in two minutes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#plans" className={`${btn} bg-amber-400 text-emerald-950`}>Compare plans</a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btn} border border-emerald-600`}>Talk on WhatsApp</a>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-slate-900 shadow-2xl">
            <label htmlFor="sales" className="font-semibold">Your monthly sales</label>
            <p className="text-4xl font-extrabold tabular-nums">{inr(sales)}</p>
            <input id="sales" type="range" min={10000} max={1000000} step={10000} value={sales} onChange={(e) => setSales(+e.target.value)} className="my-4 w-full accent-emerald-700" />
            <p className="mb-2 text-sm text-slate-600">First-year cost. Select a plan.</p>
            {PLANS.map((x, n) => (
              <button key={x.name} type="button" aria-pressed={i === n} onClick={() => setI(n)} className={`mb-2 flex w-full justify-between rounded-lg border p-3 text-left ${i === n ? on : "border-slate-200"}`}>
                <span className="font-semibold">{x.name}</span>
                <span className="font-extrabold tabular-nums">{inr(cost(x))}</span>
              </button>
            ))}
            <p className="text-sm text-slate-600">
              {p.gateway ? `Includes ${inr(gw)} in payment fees.` : "No payment fees. You confirm payments yourself."}
              {p.build > 0 && " Hosting extra; no build cost from year 2."}
            </p>
          </div>
        </div>
      </header>

      <section id="plans" className={`${section} scroll-mt-16`}>
        <h2 className={h2}>Pick your plan</h2>
        <p className={sub}>Start small and upgrade when your orders grow.</p>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {PLANS.map((x, n) => (
            <article key={x.name} className={`flex flex-col rounded-2xl border p-6 ${i === n ? on : line}`}>
              <h3 className="text-xl font-extrabold">{x.name}</h3>
              <p className="text-sm text-slate-500">{x.tech}</p>
              <p className="mt-5"><span className="text-4xl font-extrabold">{x.price}</span> {x.per}</p>
              <p className="text-sm text-slate-500">{x.fee}</p>
              <p className={`my-5 border-y py-3 font-semibold ${line}`}>{x.best}</p>
              <ul className="space-y-2">
                {x.get.map((g) => <li key={g} className="flex gap-2"><span className="text-emerald-600">✓</span>{g}</li>)}
              </ul>
              <details className="my-5 text-sm">
                <summary className="cursor-pointer font-semibold">Things to consider</summary>
                <p className="mt-2 text-slate-600 dark:text-slate-400">{x.watch}</p>
              </details>
              <button type="button" onClick={() => setI(n)} className={`${btn} mt-auto ${i === n ? "bg-emerald-700 text-white" : "border border-emerald-700"}`}>
                {i === n ? "Selected" : `Choose ${x.name}`}
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 dark:bg-slate-900">
        <div className={section}>
          <h2 className={h2}>What happens to each order</h2>
          <p className={sub}>With the {p.name}. Highlighted steps are your work.</p>
          <ol className="mt-8 grid gap-3 md:grid-cols-5">
            {p.steps.map(([step, who], n) => (
              <li key={n} className={`rounded-xl border p-4 ${who === 1 ? "border-amber-400 bg-amber-100 dark:bg-amber-950" : `bg-white dark:bg-slate-950 ${line}`}`}>
                <span className="text-sm text-slate-500">{n + 1}. {WHO[who as number]}</span>
                <p className="mt-1 font-bold">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={section}>
        <h2 className={h2}>Side by side</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <tbody>
              {[
                ["", ...PLANS.map((x) => x.name)],
                ["First year", ...PLANS.map((x) => inr(cost(x)))],
                ["Website checkout", "No", "Yes", "Yes"],
                ["Your daily effort", "High", "Low", "Low to medium"],
                ["Reports", "No", "Yes", "Yes, plus add-ons"],
                ["Room to grow", "Small", "Good", "Very large"],
              ].map((r, n) => (
                <tr key={n} className={`border-b ${line} ${n === 0 ? "font-extrabold" : ""}`}>
                  {r.map((c, k) => <td key={k} className={`p-3 ${k === i + 1 ? "bg-emerald-50 dark:bg-emerald-950" : ""} ${k === 0 ? "font-semibold" : ""}`}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={`${sub} text-sm`}>For comparison, Shopify&apos;s entry plan (₹1,499 a month billed yearly, plus its 2% fee and Razorpay) would be about {inr(shopify)} a year at your sales.</p>

        {i < 2 && (
          <>
            <h2 className={`${h2} mt-16`}>WhatsApp setup</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {CHATS.map(([name, tech, price, about], n) => (
                <button key={tech} type="button" aria-pressed={chat === n} onClick={() => setChat(n)} className={`rounded-2xl border p-6 text-left ${chat === n ? on : line}`}>
                  <span className="block text-xl font-extrabold">{name}</span>
                  <span className="block text-sm text-slate-500">{tech}</span>
                  <span className="mt-3 block font-bold">{price}</span>
                  <span className="mt-1 block text-slate-600 dark:text-slate-400">{about}</span>
                </button>
              ))}
            </div>
          </>
        )}

        <h2 className={`${h2} mt-16`}>Common questions</h2>
        <div className="mt-4 max-w-3xl">
          {FAQ.map(([q, a]) => (
            <details key={q} className={`border-b py-4 ${line}`}>
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="mt-2 text-slate-600 dark:text-slate-400">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={`${wrap} pb-20`}>
        <div className="grid overflow-hidden rounded-3xl border border-slate-200 shadow-xl dark:border-slate-800 lg:grid-cols-5">
          <div className="bg-emerald-950 p-8 text-white sm:p-10 lg:col-span-2">
            <h2 className={h2}>Let&apos;s set up your store</h2>
            <p className="mt-3 text-emerald-100">Your plan is already filled in. Add your details and send.</p>
            <dl className="mt-8 divide-y divide-emerald-800 border-y border-emerald-800">
              {[["Plan", p.name], ...(i < 2 ? [["WhatsApp", CHATS[chat][0]]] : []), ["Monthly sales", inr(sales)], ["First-year cost", inr(cost(p))]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3">
                  <dt className="text-emerald-200">{k}</dt>
                  <dd className="font-bold">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-emerald-200">Prefer to talk?</p>
            {PHONE && <a href={`tel:+${PHONE}`} className="block font-bold hover:underline">+{PHONE}</a>}
            <a href={mail} className="block font-bold hover:underline">{EMAIL}</a>
          </div>
          <div className="grid content-center gap-4 p-8 sm:grid-cols-2 sm:p-10 lg:col-span-3">
            {([["name", "Your name"], ["phone", "Phone number"], ["shop", "What do you sell?"], ["note", "Anything else?"]] as const).map(([k, label]) => (
              <label key={k} className={`text-sm font-semibold ${k === "shop" || k === "note" ? "sm:col-span-2" : ""}`}>
                {label}
                <input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 bg-transparent p-3 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600 dark:border-slate-700" />
              </label>
            ))}
            <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btn} bg-emerald-700 text-white hover:bg-emerald-800 sm:col-span-2`}>Send on WhatsApp</a>
          </div>
        </div>
      </section>
    </main>
  );
}