"use client";

import { useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/*  EDIT THESE: your contact details                                   */
/* ------------------------------------------------------------------ */
// Number comes from .env (must be NEXT_PUBLIC_ because this is a client component).
// Format: country code + number, e.g. NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
const RAW_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
const DIGITS = RAW_NUMBER.replace(/\D/g, "");

const CONTACT = {
  name: "OptionXi",
  whatsapp: DIGITS,
  email: "support@optionxi.com",
  phone: DIGITS ? `+${DIGITS}` : "",
};

/* ------------------------------------------------------------------ */
/*  Pricing constants                                                  */
/* ------------------------------------------------------------------ */
const OPT1_MONTHLY = 400;
const OPT2_MONTHLY = 800;
const WP_ONETIME = 25000;
const FEE = 0.02;
const GST = 0.18;
const SHOPIFY_MONTHLY = 1499;
const SHOPIFY_EXTRA = 0.02;

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
type Tone = "emerald" | "blue" | "orange";

// Full class strings so Tailwind can detect them
const TONES: Record<
  Tone,
  { border: string; tag: string; bar: string; ring: string; btn: string; text: string }
> = {
  emerald: {
    border: "border-t-emerald-600",
    tag: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    bar: "bg-emerald-600",
    ring: "ring-emerald-600",
    btn: "bg-emerald-600 hover:bg-emerald-700 text-white",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  blue: {
    border: "border-t-blue-600",
    tag: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    bar: "bg-blue-600",
    ring: "ring-blue-600",
    btn: "bg-blue-600 hover:bg-blue-700 text-white",
    text: "text-blue-600 dark:text-blue-400",
  },
  orange: {
    border: "border-t-orange-600",
    tag: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
    bar: "bg-orange-600",
    ring: "ring-orange-600",
    btn: "bg-orange-600 hover:bg-orange-700 text-white",
    text: "text-orange-600 dark:text-orange-400",
  },
};

type Plan = {
  id: "opt1" | "opt2" | "opt3";
  tone: Tone;
  tag: string;
  title: string;
  recipe: string;
  price: string;
  priceNote: string;
  analogy: string;
  listHeading: string;
  features: { kind: "yes" | "plus"; text: string }[];
  watch: string[];
  best: string;
  short: string;
};

const PLANS: Plan[] = [
  {
    id: "opt1",
    tone: "emerald",
    tag: "Option 1 · Getting started",
    title: "Website + WhatsApp + GPay",
    recipe: "Next.js website · WhatsApp automation · you collect money on GPay",
    price: "₹400 / month",
    priceNote: "no cut taken from payments",
    analogy:
      "a beautiful shop window. Customers browse online, chat with you on WhatsApp, pay by GPay, and you confirm each payment by hand.",
    listHeading: "What you get",
    features: [
      { kind: "yes", text: "Homepage for your brand" },
      { kind: "yes", text: "Admin panel to add and edit your products" },
      { kind: "yes", text: "Basic product pages with photos and prices" },
      {
        kind: "yes",
        text: "Orders taken on WhatsApp through a separate business number, so your main number stays free for support",
      },
      {
        kind: "yes",
        text: "WhatsApp automation facing the customer: instant replies, product details, payment details, order status and alerts sent automatically",
      },
    ],
    watch: [
      "You check every payment and confirm every order manually",
      "No cart or online checkout",
      "Gets tiring as orders grow",
    ],
    best: "just starting out, or a handful of orders a day.",
    short: "Website + WhatsApp + GPay (₹400/month)",
  },
  {
    id: "opt2",
    tone: "blue",
    tag: "Option 2 · Grows with you",
    title: "Website + WhatsApp + Payment Gateway",
    recipe: "Next.js website · WhatsApp automation · Razorpay checkout",
    price: "₹800 / month",
    priceNote: "+ 2.36% on each payment (Razorpay)",
    analogy:
      "a self-running shop, similar to Shopify. The customer picks, pays online, and everything after that happens on its own.",
    listHeading: "Everything in Option 1, plus",
    features: [
      { kind: "plus", text: "Shopping cart and checkout" },
      { kind: "plus", text: "Pay by UPI, card, netbanking or wallet" },
      { kind: "plus", text: "Orders created automatically after payment" },
      { kind: "plus", text: "Order list, stock count and customer records" },
      { kind: "plus", text: "Discount codes" },
      { kind: "plus", text: "Customers can place and track orders on WhatsApp" },
      {
        kind: "plus",
        text: 'Automatic WhatsApp updates and alerts (order received, packed, shipped) from a separate number, with a "contact support" link to your main number',
      },
      { kind: "plus", text: "Sales reports: orders, revenue, best-selling products" },
    ],
    watch: [
      "The gateway keeps 2.36% of every sale",
      "Monthly fee continues in slow months",
    ],
    best: "anyone who wants steady selling without hours of manual work.",
    short: "Website + WhatsApp + Payment Gateway (₹800/month + 2.36%)",
  },
  {
    id: "opt3",
    tone: "orange",
    tag: "Option 3 · Big and expandable",
    title: "WordPress Online Store",
    recipe: "WordPress + WooCommerce, built once by a developer",
    price: "₹25,000",
    priceNote: "one-time to build (typically ₹20–30k), no monthly platform fee",
    analogy:
      "building a full shopping mall instead of a shop. Costs more to start, but there's room to keep adding floors.",
    listHeading: "Why people pick it",
    features: [
      { kind: "yes", text: "Made for large shops with many products" },
      { kind: "yes", text: "Add almost anything later: thousands of ready-made plugins" },
      { kind: "yes", text: "Can grow into a marketplace with many sellers" },
      { kind: "yes", text: "Subscriptions, memberships, multiple languages and currencies" },
      { kind: "yes", text: "Blog and SEO tools built in, which helps Google traffic" },
      { kind: "yes", text: "You can edit pages yourself, no coding" },
      { kind: "yes", text: "Easy to find any developer to take over" },
    ],
    watch: [
      "Highest starting cost",
      "Hosting and updates are extra",
      "The same gateway fee still applies",
    ],
    best: "large catalogues and long-term, big-scale plans.",
    short: "WordPress Online Store (₹25,000 one-time)",
  },
];

const WA_OPTIONS = [
  {
    id: "waA",
    tone: "emerald" as Tone,
    tag: "Option A · Free",
    title: "Evolution API",
    recipe: "A separate number for the order-placing bot",
    price: "₹0",
    priceNote: "per message, no Meta charges",
    does: [
      "Takes orders on WhatsApp automatically",
      "Sends replies, order confirmations, status updates and alerts",
      "Costs nothing per message",
    ],
    notFor: ["Promotional messages: offers, sales, broadcasts"],
    extra: [] as string[],
    best: "getting started, taking orders and keeping customers updated.",
    short: "Evolution API (free)",
  },
  {
    id: "waB",
    tone: "blue" as Tone,
    tag: "Option B · Official",
    title: "WhatsApp Business API",
    recipe: "A new number registered with Meta (WhatsApp)",
    price: "Pay per message",
    priceNote: "charged by Meta, only for messages you send",
    does: [
      "Everything in Option A",
      "Promotional messages: offers, sales, cart reminders",
      "Official and stable, with all the Business API benefits",
      "Replies to customers who message first: about 1,000 a month free",
    ],
    notFor: [],
    extra: ["Order updates: ₹0.115 per message", "Promotional: ₹0.86 per message"],
    best: "when you want to send offers and promotions to customers.",
    short: "WhatsApp Business API (pay per message to Meta)",
  },
];

/* ------------------------------------------------------------------ */
/*  Small UI helpers                                                   */
/* ------------------------------------------------------------------ */
function Check({ kind }: { kind: "yes" | "plus" | "no" }) {
  const map = {
    yes: { c: "text-emerald-600 dark:text-emerald-400", s: "✓" },
    plus: { c: "text-blue-600 dark:text-blue-400", s: "+" },
    no: { c: "text-orange-600 dark:text-orange-400", s: "✕" },
  }[kind];
  return (
    <span className={`absolute left-0 font-extrabold ${map.c}`} aria-hidden>
      {map.s}
    </span>
  );
}

function Li({ kind, children }: { kind: "yes" | "plus" | "no"; children: React.ReactNode }) {
  return (
    <li className="relative py-0.5 pl-6 text-[0.95rem]">
      <Check kind={kind} />
      {children}
    </li>
  );
}

const H3 = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mb-1.5 mt-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
    {children}
  </h3>
);

const cardBase =
  "flex flex-col rounded-2xl border border-t-[5px] border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900";
const panelBase =
  "rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900";
const softBox = "rounded-xl bg-zinc-100 dark:bg-zinc-800/60";

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-5">
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      {sub && <p className="mt-1 text-zinc-500 dark:text-zinc-400">{sub}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function Page() {
  const [sales, setSales] = useState(300000);
  const [planId, setPlanId] = useState<Plan["id"] | "">("");
  const [waId, setWaId] = useState<string>("waA");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [business, setBusiness] = useState("");
  const [message, setMessage] = useState("");

  const calc = useMemo(() => {
    const yearSales = sales * 12;
    const fee = yearSales * FEE;
    const gst = fee * GST;
    const gw = fee + gst;
    const c1 = OPT1_MONTHLY * 12;
    const c2 = OPT2_MONTHLY * 12 + gw;
    const c3 = WP_ONETIME + gw;
    const max = Math.max(c1, c2, c3);
    const shop = SHOPIFY_MONTHLY * 12 + yearSales * SHOPIFY_EXTRA + gw;
    return { yearSales, fee, gst, gw, c1, c2, c3, max, shop, saved: c2 - c1 };
  }, [sales]);

  const selectedPlan = PLANS.find((p) => p.id === planId);
  const selectedWa = WA_OPTIONS.find((w) => w.id === waId);

  const waText = useMemo(() => {
    const lines = [
      `Hi ${CONTACT.name}, I'd like to set up an online store.`,
      "",
      selectedPlan ? `Setup: ${selectedPlan.short}` : "Setup: not sure yet, need advice",
      selectedPlan && selectedPlan.id !== "opt3" && selectedWa
        ? `WhatsApp: ${selectedWa.short}`
        : "",
      `Expected monthly sales: ${inr(sales)}`,
      name ? `Name: ${name}` : "",
      business ? `Business: ${business}` : "",
      phone ? `My number: ${phone}` : "",
      message ? `\n${message}` : "",
    ].filter((l, i, a) => l !== "" || (i > 0 && a[i - 1] !== ""));
    return lines.join("\n");
  }, [selectedPlan, selectedWa, sales, name, business, phone, message]);

  const waLink = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(waText)}`;
  const mailLink = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    "Online store enquiry"
  )}&body=${encodeURIComponent(waText)}`;

  const choose = (id: Plan["id"]) => {
    setPlanId(id);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="text-zinc-900 dark:text-zinc-100">
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10">
        {/* Hero */}
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          Which online store setup is right for you?
        </h1>
        <p className="mb-4 mt-2 max-w-2xl text-lg text-zinc-500 dark:text-zinc-400">
          Three ways to build an online shop, explained without jargon. Use the slider further
          down to see what each one costs at <em>your</em> sales level, then choose one and
          contact me.
        </p>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-8 inline-block rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
        >
          Chat on WhatsApp
        </a>

        {/* Plans */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((p) => {
            const t = TONES[p.tone];
            const active = planId === p.id;
            return (
              <div
                key={p.id}
                className={`${cardBase} ${t.border} ${active ? `ring-2 ${t.ring}` : ""}`}
              >
                <span
                  className={`self-start rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${t.tag}`}
                >
                  {p.tag}
                </span>
                <h2 className="mt-3 text-xl font-bold">{p.title}</h2>
                <p className="mb-3 mt-1 text-sm text-zinc-500 dark:text-zinc-400">{p.recipe}</p>
                <p className="text-2xl font-extrabold">{p.price}</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{p.priceNote}</p>

                <div className={`${softBox} my-4 px-3 py-2.5 text-sm`}>
                  <strong>Think of it like:</strong> {p.analogy}
                </div>

                <H3>{p.listHeading}</H3>
                <ul>
                  {p.features.map((f) => (
                    <Li key={f.text} kind={f.kind}>
                      {f.text}
                    </Li>
                  ))}
                </ul>

                <H3>Watch out for</H3>
                <ul>
                  {p.watch.map((w) => (
                    <Li key={w} kind="no">
                      {w}
                    </Li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-dashed border-zinc-200 pt-4 text-sm dark:border-zinc-700">
                  <p className="mb-3">
                    <strong>Best for:</strong> {p.best}
                  </p>
                  <button
                    type="button"
                    onClick={() => choose(p.id)}
                    className={`w-full rounded-xl px-4 py-2.5 font-semibold transition ${t.btn}`}
                  >
                    {active ? "✓ Selected, continue" : "Choose this option"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cost calculator */}
        <section className="mt-12">
          <SectionHead
            title="What would it cost you?"
            sub="Slide to your expected monthly sales and every number below updates."
          />
          <div className={panelBase}>
            <div className={`${softBox} mb-5 px-4 py-4`}>
              <label
                htmlFor="sales"
                className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-sm font-semibold"
              >
                Monthly sales
                <span className="text-2xl font-extrabold">{inr(sales)} / month</span>
              </label>
              <input
                id="sales"
                type="range"
                min={10000}
                max={1000000}
                step={10000}
                value={sales}
                onChange={(e) => setSales(+e.target.value)}
                className="w-full accent-emerald-600"
              />
              <div className="mt-0.5 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
                <span>₹10,000</span>
                <span>₹5,00,000</span>
                <span>₹10,00,000</span>
              </div>
            </div>

            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              <div className={`${softBox} p-3`}>
                <b className="block text-xl">{inr(calc.yearSales)}</b>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">Yearly sales</span>
              </div>
              <div className={`${softBox} p-3`}>
                <b className="block text-xl">2% + 18% GST = 2.36%</b>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  Razorpay fee on UPI, cards, netbanking and wallets
                </span>
              </div>
              <div className={`${softBox} p-3`}>
                <b className="block text-xl">{inr(calc.gw)}</b>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                  Gateway fees a year ({inr(calc.fee)} fee + {inr(calc.gst)} GST)
                </span>
              </div>
            </div>

            <div className="grid gap-4">
              {[
                {
                  label: "1. WhatsApp + GPay",
                  cost: calc.c1,
                  suffix: "/ year",
                  tone: "emerald" as Tone,
                  detail: (
                    <>
                      <strong>₹400 a month.</strong> No gateway fee, but you handle every payment
                      by hand.
                    </>
                  ),
                },
                {
                  label: "2. Website + Gateway",
                  cost: calc.c2,
                  suffix: "/ year",
                  tone: "blue" as Tone,
                  detail: (
                    <>
                      <strong>₹800 a month</strong> ({inr(OPT2_MONTHLY * 12)} a year) +{" "}
                      {inr(calc.gw)} gateway fees.
                    </>
                  ),
                },
                {
                  label: "3. WordPress",
                  cost: calc.c3,
                  suffix: "in year 1",
                  tone: "orange" as Tone,
                  detail: (
                    <>
                      {inr(WP_ONETIME)} one-time build + {inr(calc.gw)} gateway fees. From year 2
                      there is no build cost, only {inr(calc.gw)} in gateway fees (hosting extra).
                    </>
                  ),
                },
              ].map((r) => (
                <div key={r.label}>
                  <div className="mb-1 flex flex-wrap justify-between gap-2 text-[0.95rem]">
                    <strong>{r.label}</strong>
                    <span>
                      <strong>{inr(r.cost)}</strong> {r.suffix}
                    </span>
                  </div>
                  <div className="h-6 overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className={`h-full min-w-[4px] rounded-lg transition-all duration-300 ${TONES[r.tone].bar}`}
                      style={{ width: `${(r.cost / calc.max) * 100}%` }}
                    />
                  </div>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{r.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl bg-emerald-100 px-4 py-3.5 dark:bg-emerald-950">
              At <strong>{inr(sales)}</strong> in monthly sales, doing payments by hand (Option 1)
              saves about <strong>{inr(calc.saved)} a year</strong>, roughly{" "}
              <strong>{inr(calc.saved / 12)} a month</strong>, compared with Option 2. The price you
              pay for that saving is your own time, every single day.
            </div>

            <div className={`${softBox} mt-3 px-4 py-3.5 text-sm`}>
              <strong>For comparison, Shopify:</strong> its entry plan is ₹1,499 a month (billed
              yearly) and it adds its own 2% fee when you use an outside gateway like Razorpay. At{" "}
              {inr(sales)} a month that comes to about <strong>{inr(calc.shop)} a year</strong> with
              the Razorpay fee included. Option 2 gives a Shopify-style store for about{" "}
              <strong>{inr(calc.shop - calc.c2)} less</strong>.
            </div>

            <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
              Razorpay&apos;s rate is from its published standard plan: no setup fee and no yearly
              fee. New merchants may get 0% fees for the first 90 days on up to ₹5 lakh, so check
              Razorpay for the current offer. Not included above: domain name, WordPress hosting and
              upkeep, shipping, WhatsApp message charges from Meta (see below) and your time.
            </p>
          </div>
        </section>

        {/* WhatsApp */}
        <section className="mt-12">
          <SectionHead
            title="WhatsApp: two ways to set it up"
            sub="Either way, a separate number runs the order-placing bot, so your main number stays free for support."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {WA_OPTIONS.map((w) => {
              const t = TONES[w.tone];
              const active = waId === w.id;
              return (
                <div
                  key={w.id}
                  className={`${cardBase} ${t.border} ${active ? `ring-2 ${t.ring}` : ""}`}
                >
                  <span
                    className={`self-start rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${t.tag}`}
                  >
                    {w.tag}
                  </span>
                  <h2 className="mt-3 text-xl font-bold">{w.title}</h2>
                  <p className="mb-3 mt-1 text-sm text-zinc-500 dark:text-zinc-400">{w.recipe}</p>
                  <p className="text-2xl font-extrabold">{w.price}</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{w.priceNote}</p>

                  <H3>What it does</H3>
                  <ul>
                    {w.does.map((d) => (
                      <Li key={d} kind="yes">
                        {d}
                      </Li>
                    ))}
                  </ul>

                  {w.notFor.length > 0 && (
                    <>
                      <H3>Not for</H3>
                      <ul>
                        {w.notFor.map((d) => (
                          <Li key={d} kind="no">
                            {d}
                          </Li>
                        ))}
                      </ul>
                    </>
                  )}

                  {w.extra.length > 0 && (
                    <>
                      <H3>Approx. Meta charge in India</H3>
                      <ul>
                        {w.extra.map((d) => (
                          <Li key={d} kind="plus">
                            {d}
                          </Li>
                        ))}
                      </ul>
                    </>
                  )}

                  <div className="mt-auto border-t border-dashed border-zinc-200 pt-4 text-sm dark:border-zinc-700">
                    <p className="mb-3">
                      <strong>Best for:</strong> {w.best}
                    </p>
                    <button
                      type="button"
                      onClick={() => setWaId(w.id)}
                      className={`w-full rounded-xl px-4 py-2.5 font-semibold transition ${t.btn}`}
                    >
                      {active ? "✓ Selected" : "Select this WhatsApp setup"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-xl bg-emerald-100 px-4 py-3.5 dark:bg-emerald-950">
            <strong>Simple path:</strong> start with Option A for free. When you want to send
            promotions, add a new number on Option B.
          </div>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            Meta&apos;s rates above are approximate India prices plus GST. Your WhatsApp provider
            may add its own fee, and rates change, so confirm before quoting.
          </p>
        </section>

        {/* Side by side */}
        <section className="mt-12">
          <SectionHead title="Side by side" />
          <div className={`${panelBase} overflow-x-auto`}>
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <th className="p-2.5" />
                  <th className="p-2.5">WhatsApp + GPay</th>
                  <th className="p-2.5">Website + Gateway</th>
                  <th className="p-2.5">WordPress</th>
                </tr>
              </thead>
              <tbody className="[&_td]:border-t [&_td]:border-zinc-200 [&_td]:p-2.5 [&_td]:align-top dark:[&_td]:border-zinc-800">
                <tr>
                  <td><strong>Cost</strong></td>
                  <td><strong>₹400 / month</strong></td>
                  <td><strong>₹800 / month</strong></td>
                  <td>₹25,000 one-time</td>
                </tr>
                <tr>
                  <td><strong>Fee on each sale</strong></td>
                  <td>None</td>
                  <td>2.36%</td>
                  <td>2.36%</td>
                </tr>
                <tr>
                  <td><strong>Year-1 cost at your sales</strong></td>
                  <td>{inr(calc.c1)}</td>
                  <td>{inr(calc.c2)}</td>
                  <td>{inr(calc.c3)}</td>
                </tr>
                <tr>
                  <td><strong>Checkout on website</strong></td>
                  <td>No, via WhatsApp</td>
                  <td>Yes</td>
                  <td>Yes</td>
                </tr>
                <tr>
                  <td><strong>Work for you</strong></td>
                  <td>High (manual)</td>
                  <td>Low (automatic)</td>
                  <td>Low to medium</td>
                </tr>
                <tr>
                  <td><strong>Reports</strong></td>
                  <td>No</td>
                  <td>Yes</td>
                  <td>Yes, plus add-ons</td>
                </tr>
                <tr>
                  <td><strong>Room to grow</strong></td>
                  <td>Small</td>
                  <td>Good</td>
                  <td>Very large</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Path */}
        <section className="mt-12">
          <SectionHead
            title="Not sure? A simple path"
            sub="You don't have to pick once and stay forever."
          />
          <div className="grid gap-2.5">
            {[
              ["1. Start with Option 1", " while you test what sells and get your first customers."],
              [
                "2. Move to Option 2",
                " when handling orders by hand starts eating your day. The same website carries over; the checkout is added.",
              ],
              [
                "3. Choose Option 3",
                " when you're running a very large catalogue or planning a marketplace.",
              ],
            ].map(([b, t]) => (
              <div key={b} className={`${panelBase} !p-4`}>
                <strong>{b}</strong>
                {t}
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-14 scroll-mt-24">
          <SectionHead
            title="Choose your setup and contact me"
            sub="Pick an option, add your details, and your message opens in WhatsApp (or email), ready to send."
          />
          <div className="grid gap-4 lg:grid-cols-5">
            <div className={`${panelBase} lg:col-span-3`}>
              <p className="mb-2 text-sm font-semibold">1. Your setup</p>
              <div className="grid gap-2">
                {PLANS.map((p) => (
                  <label
                    key={p.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                      planId === p.id
                        ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40"
                        : "border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="plan"
                      checked={planId === p.id}
                      onChange={() => setPlanId(p.id)}
                      className="mt-1 accent-emerald-600"
                    />
                    <span>
                      <strong>{p.title}</strong>
                      <span className="block text-zinc-500 dark:text-zinc-400">
                        {p.price} · {p.priceNote}
                      </span>
                    </span>
                  </label>
                ))}
                <label
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                    planId === ""
                      ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40"
                      : "border-zinc-200 dark:border-zinc-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="plan"
                    checked={planId === ""}
                    onChange={() => setPlanId("")}
                    className="mt-1 accent-emerald-600"
                  />
                  <span>
                    <strong>Not sure yet</strong>
                    <span className="block text-zinc-500 dark:text-zinc-400">
                      Help me choose
                    </span>
                  </span>
                </label>
              </div>

              {planId !== "opt3" && planId !== "" && (
                <>
                  <p className="mb-2 mt-5 text-sm font-semibold">2. WhatsApp setup</p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {WA_OPTIONS.map((w) => (
                      <label
                        key={w.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                          waId === w.id
                            ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40"
                            : "border-zinc-200 dark:border-zinc-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name="wa"
                          checked={waId === w.id}
                          onChange={() => setWaId(w.id)}
                          className="mt-1 accent-emerald-600"
                        />
                        <span>
                          <strong>{w.title}</strong>
                          <span className="block text-zinc-500 dark:text-zinc-400">
                            {w.price} · {w.priceNote}
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                </>
              )}

              <p className="mb-2 mt-5 text-sm font-semibold">
                {planId !== "opt3" && planId !== "" ? "3" : "2"}. About you
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="rounded-xl border border-zinc-300 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-emerald-600 dark:border-zinc-700"
                />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Your phone number"
                  inputMode="tel"
                  className="rounded-xl border border-zinc-300 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-emerald-600 dark:border-zinc-700"
                />
                <input
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Business / what you sell"
                  className="rounded-xl border border-zinc-300 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-emerald-600 dark:border-zinc-700 sm:col-span-2"
                />
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Anything else? (number of products, timeline, questions)"
                  rows={3}
                  className="rounded-xl border border-zinc-300 bg-transparent px-3 py-2.5 text-sm outline-none focus:border-emerald-600 dark:border-zinc-700 sm:col-span-2"
                />
              </div>
            </div>

            <aside className={`${panelBase} flex flex-col lg:col-span-2`}>
              <p className="text-sm font-semibold">Your enquiry</p>
              <pre className={`${softBox} mt-2 max-h-64 flex-1 overflow-auto whitespace-pre-wrap p-3 font-sans text-sm`}>
                {waText}
              </pre>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 rounded-xl bg-emerald-600 px-4 py-3 text-center font-semibold text-white hover:bg-emerald-700"
              >
                Send on WhatsApp
              </a>
              <a
                href={mailLink}
                className="mt-2 rounded-xl border border-zinc-300 px-4 py-3 text-center font-semibold hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                Send by email
              </a>
              <p className="mt-4 text-center text-sm text-zinc-500 dark:text-zinc-400">
                {CONTACT.phone ? `Or call ${CONTACT.phone} · ` : "Or email "}
                {CONTACT.email}
              </p>
            </aside>
          </div>
        </section>
      </div>

      {/* Mobile floating contact button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 left-4 z-30 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-emerald-700 sm:hidden"
      >
        WhatsApp me
      </a>
    </main>
  );
}