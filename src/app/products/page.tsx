import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Product | OptionXi',
  description:
    'Screen NSE stocks, practise trades with virtual money and review your results. OptionXi is a paper trading platform for learning the Indian stock market.',
  alternates: { canonical: '/products' },
}

const APP = 'https://app.optionxi.com'
const PLAY = 'https://play.google.com/store/apps/details?id=com.optionxi.app'

const primary =
  'rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600'
const secondary =
  'rounded-lg border border-border px-5 py-3 text-sm font-semibold hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600'

const sessions = [
  { time: '9:15 AM – 3:30 PM', name: 'Live market', note: 'Practise on the day’s prices', bar: 'bg-emerald-600' },
  { time: '4:00 PM – 10:15 PM', name: 'Extended session', note: 'Practise after work or class', bar: 'bg-amber-500' },
  { time: 'Weekends', name: 'Previous day’s data', note: 'Keep practising while NSE is shut', bar: 'bg-slate-400' },
]

const stages = [
  {
    title: 'Find a setup',
    body: 'Narrow the market down to the few stocks worth a closer look.',
    shot: 'Screener_Pro',
    alt: 'Screener Pro with a custom 52-week high filter and matching stocks',
    items: [
      ['Screeners', 'Combine price, volume and technical filters, then save the screen.'],
      ['Breakout and price alerts', 'See day high and day low breakouts as they happen.'],
      ['Heatmap and movers', 'Check top gainers, losers and volume leaders.'],
    ],
  },
  {
    title: 'Practise the trade',
    body: 'Place orders with virtual capital. No real money is ever at stake.',
    shot: 'Practice_Trading',
    alt: 'Practice trading watchlist of NIFTY 50 stocks',
    items: [
      ['Virtual trading', 'Trade NIFTY 50, BankNIFTY and NIFTY options.'],
      ['Option chain', 'Pick an index or stock and filter strikes by your budget per lot.'],
      ['Leaderboard', 'Compare your virtual returns with other learners.'],
    ],
  },
  {
    title: 'Review the result',
    body: 'Work out what is paying off and what keeps costing you.',
    shot: 'Journals',
    alt: 'Journal analytics showing cumulative profit and loss and win rate',
    items: [
      ['Trade journal', 'Track cumulative P&L, win rate, average win and average loss.'],
      ['Backtesting', 'Test a strategy on past data before you practise it.'],
      ['Strategy builder', 'Turn your entry rules into a repeatable setup.'],
    ],
  },
]

const plans = [
  ['Free', '₹0', 'Virtual trading, basic alerts, the standard screener and up to 3 saved backtests.'],
  ['Pro', '₹800 / month', 'Pro screener, real-time alerts, option chain analytics and unlimited backtests.'],
  ['Algo', '₹1500 / month', 'Everything in Pro, plus custom algo deployments.'],
]

function Phone({ shot, alt, className = '', priority = false }: { shot: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <Image
      src={`/assets/screenshots/${shot}.png`}
      alt={alt}
      width={1206}
      height={2622}
      sizes="(max-width: 768px) 60vw, 280px"
      priority={priority}
      className={`h-auto rounded-[2rem] border border-border shadow-xl ${className}`}
    />
  )
}

function Actions() {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={APP} className={primary}>Open web terminal</a>
      <a href={PLAY} target="_blank" rel="noopener noreferrer" className={secondary}>Get the Android app</a>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <div className="bg-background pt-12 text-foreground">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Learn the market before you pay it tuition.</h1>
          <p className="my-6 max-w-xl text-lg text-muted-foreground">
            OptionXi is a virtual trading platform for Indian stocks and options. Screen, practise and review in one place.
          </p>
          <Actions />
        </div>
        <div className="flex justify-center">
          <Phone shot="Home_Screen" alt="OptionXi home screen with indices and practice trading" priority className="w-1/2 max-w-[260px]" />
          <Phone shot="Stock_Alert" alt="Stock alerts listing day high and day low breakouts" priority className="-ml-6 mt-12 w-1/2 max-w-[260px]" />
        </div>
      </section>

      <section aria-label="When you can practise" className="mx-auto max-w-6xl px-5 pb-10">
        <ul className="grid gap-6 md:grid-cols-3 md:gap-2">
          {sessions.map((s) => (
            <li key={s.name}>
              <div className={`mb-3 h-1.5 rounded-full ${s.bar}`} />
              <p className="text-xl font-semibold tabular-nums">{s.time}</p>
              <p className="text-sm text-muted-foreground">{s.name}. {s.note}.</p>
            </li>
          ))}
        </ul>
      </section>

      {stages.map((stage, i) => (
        <section key={stage.title} className="border-t border-border">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-2">
            <div className={i % 2 ? 'md:order-2' : ''}>
              <h2 className="text-3xl font-bold tracking-tight">{stage.title}</h2>
              <p className="mt-3 text-muted-foreground">{stage.body}</p>
              <dl className="mt-8 divide-y divide-border">
                {stage.items.map(([term, text]) => (
                  <div key={term} className="py-4">
                    <dt className="font-semibold">{term}</dt>
                    <dd className="mt-1 text-sm text-muted-foreground">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Phone shot={stage.shot} alt={stage.alt} className="mx-auto w-full max-w-[280px]" />
          </div>
        </section>
      ))}

      <section className="border-t border-border bg-muted/50">
        <div className="mx-auto max-w-5xl px-5 py-16">
          <h2 className="text-3xl font-bold tracking-tight">Start free, upgrade if you need more</h2>
          <dl className="my-8 divide-y divide-border">
            {plans.map(([name, price, text]) => (
              <div key={name} className="grid gap-1 py-4 md:grid-cols-[6rem_10rem_1fr]">
                <dt className="font-semibold">{name}</dt>
                <dd className="tabular-nums">{price}</dd>
                <dd className="text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
          <Actions />
          <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
            OptionXi is for education only. All trading is virtual, nothing here is investment advice, and OptionXi is not affiliated with NSE or BSE. Read the <Link href="/terms-of-use" className="underline">terms of use</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}